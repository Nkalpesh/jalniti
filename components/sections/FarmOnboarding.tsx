'use client'

import { useState, useEffect } from 'react'
import { Search, CheckCircle2, MapPin } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import { getDistricts, getTalukas, getVillages, getSurveys, getPlotInfo, areaFromCategory } from '../../services/locationApi' // updated

interface FarmerRecord {
  surveyNo: string
  totalArea: number
  potKharaba: number
  ownerName: string
  khataNo: string
  lat?: number | null
  lng?: number | null
  raw?: any
}

interface FarmData {
  state: string
  category: 'rural' | 'urban'
  district: string
  taluka: string
  village: string
  plotNo: string
  selectedFarmer: FarmerRecord | null
  language: 'hi' | 'en'
}

interface FarmOnboardingProps {
  onSubmit: (data: FarmData) => void
}

export default function FarmOnboarding({ onSubmit }: FarmOnboardingProps) {
  const router = useRouter() // added
  const [formData, setFormData] = useState<FarmData>({
    state: 'Maharashtra',
    category: 'rural',
    district: '',
    taluka: '',
    village: '',
    plotNo: '',
    selectedFarmer: null,
    language: 'hi',
  })

  const [searching, setSearching] = useState(false)
  const [farmerRecords, setFarmerRecords] = useState<FarmerRecord[]>([])
  const [selectedRecordIndex, setSelectedRecordIndex] = useState<number | null>(null)
  const [selectedOwnerIndex, setSelectedOwnerIndex] = useState<number | null>(null) // new: track owner selection

  // Replace mocks with state populated from API
  const [districts, setDistricts] = useState<any[]>([])      // API objects
  const [talukas, setTalukas] = useState<any[]>([])
  const [villages, setVillages] = useState<any[]>([])

  const [loadingLocations, setLoadingLocations] = useState(false)
  const [locError, setLocError] = useState<string | null>(null)
  const [lastRequestUrl, setLastRequestUrl] = useState<string | null>(null)
  const [lastSurveysRaw, setLastSurveysRaw] = useState<any>(null)

  // normalize helpers (ensure code is string)
  const normalizeDistrict = (d: any) => ({
    code: (d.code ?? d.DISTRICT_CODE ?? d.id ?? d.districtCode ?? d.DIST_CODE ?? '').toString(),
    name: (d.name ?? d.DISTRICT_NAME ?? d.nameEn ?? '').toString(),
    nameMarathi: (d.nameMarathi ?? d.name_marathi ?? '') as string,
  })
  const normalizeTaluka = (t: any) => ({
    code: (t.code ?? t.TALUKA_CODE ?? t.id ?? t.talukaCode ?? t.TAL_CODE ?? '').toString(),
    name: (t.name ?? t.TALUKA_NAME ?? '').toString(),
    nameMarathi: (t.nameMarathi ?? t.name_marathi ?? '') as string,
  })
  const normalizeVillage = (v: any) => ({
    code: (
      v.villageGisCode ??
      v.VILLAGE_GIS_CODE ??
      v.village_gis_code ??
      v.code ??
      v.VILLAGE_CODE ??
      v.id ??
      v.villageCode ??
      v.VILL_CODE ??
      ''
    ).toString(),
    name: (v.name ?? v.VILLAGE_NAME ?? '').toString(),
    nameMarathi: (v.nameMarathi ?? v.name_marathi ?? '') as string,
  })

  // Load districts when category changes
  useEffect(() => {
    const load = async () => {
      const area = areaFromCategory(formData.category)
      setLoadingLocations(true); setLocError(null)
      setDistricts([]); setTalukas([]); setVillages([])
      setFormData({ ...formData, district: '', taluka: '', village: '' })
      try {
        const d = await getDistricts(area)
        const list = Array.isArray(d) ? d : (d?.data ?? d?.results ?? [])
        setDistricts(list.map(normalizeDistrict))
      } catch (e: any) {
        setLocError(e?.message || 'Failed to load districts')
      } finally {
        setLoadingLocations(false)
      }
    }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.category])

  // Load talukas when district changes
  useEffect(() => {
    if (!formData.district) { setTalukas([]); setVillages([]); return }
    const load = async () => {
      const area = areaFromCategory(formData.category)
      setLoadingLocations(true); setLocError(null)
      try {
        const t = await getTalukas(area, formData.district)
        const list = Array.isArray(t) ? t : (t?.data ?? t?.results ?? [])
        setTalukas(list.map(normalizeTaluka))
      } catch (e: any) {
        setLocError(e?.message || 'Failed to load talukas')
      } finally { setLoadingLocations(false) }
    }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.district])

  // Load villages when taluka changes
  useEffect(() => {
    if (!formData.taluka) { setVillages([]); return }
    const load = async () => {
      const area = areaFromCategory(formData.category)
      setLoadingLocations(true); setLocError(null)
      try {
        const v = await getVillages(area, formData.district, formData.taluka)
        const list = Array.isArray(v) ? v : (v?.data ?? v?.results ?? [])
        setVillages(list.map(normalizeVillage))
      } catch (e: any) {
        setLocError(e?.message || 'Failed to load villages')
      } finally { setLoadingLocations(false) }
    }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.taluka])

  // Updated search to call plot-info endpoint first, log and surface response
  const handleSearchPlot = async () => {
    if (!formData.plotNo || !formData.village) return;

    setSearching(true);
    setFarmerRecords([]);
    setSelectedRecordIndex(null);
    setLocError(null);
    setLastSurveysRaw(null);
    setLastRequestUrl(null);

    try {
      const area = areaFromCategory(formData.category);
      const districtCode = formData.district;
      const talukaCode = formData.taluka;
      const villageGisCode = formData.village; // expected to be GIS code
      const plotNo = formData.plotNo;

      const params = new URLSearchParams({ area, districtCode, talukaCode, villageGisCode, plotNo });
      const debugUrl = `http://127.0.0.1:5000/api/levels/plot-info?${params.toString()}`;
      setLastRequestUrl(debugUrl);

      // Primary: call plot-info
      const plotRaw: any = await getPlotInfo(area, districtCode, talukaCode, villageGisCode, plotNo);
      console.debug('plot-info raw', plotRaw);
      setLastSurveysRaw(plotRaw);

      // normalize into array
      let plotRecords: any[] = []
      if (Array.isArray(plotRaw)) plotRecords = plotRaw
      else if (Array.isArray(plotRaw?.data)) plotRecords = plotRaw.data
      else if (Array.isArray(plotRaw?.results)) plotRecords = plotRaw.results
      else if (Array.isArray(plotRaw?.records)) plotRecords = plotRaw.records
      else if (plotRaw && typeof plotRaw === 'object') plotRecords = [plotRaw]

      // map and extract coords
      const mapped = (plotRecords || []).map((s: any) => {
        const { lat, lng } = extractLatLng(s)
        return {
          surveyNo: (s.surveyNumber ?? s.survey_no ?? s.surveyno ?? s.SURVEY_NO ?? s.survey ?? '').toString(),
          totalArea: Number(s.area ?? s.totalArea ?? s.total_area ?? s.SURVEY_AREA ?? 0) || 0,
          potKharaba: Number(s.potKharaba ?? s.pot_kharaba ?? s.POT_KHARABA ?? 0) || 0,
          ownerName: (s.ownerName ?? s.owner_name ?? s.owner ?? s.OWNER ?? '') as string,
          khataNo: (s.khataNo ?? s.khata_no ?? s.khatano ?? s.KHATA_NO ?? '') as string,
          lat, lng,
          raw: s
        } as FarmerRecord
      })

      if (mapped.length > 0) {
        setFarmerRecords(mapped)
      } else {
        // fallback to surveys endpoint (same mapping)
        const surveysRaw: any = await getSurveys(area, districtCode, talukaCode, villageGisCode)
        setLastSurveysRaw(surveysRaw)
        const surveysArr = Array.isArray(surveysRaw) ? surveysRaw : (surveysRaw?.data ?? surveysRaw?.results ?? surveysRaw?.surveys ?? [])
        const matching = (surveysArr || []).filter((s: any) => {
          const candidates = [s.surveyNumber, s.survey_no, s.surveyNo, s.survey, s.SURVEY_NO, s.survey_no_, s.SURVEYNO].map((v: any) => (v ?? '').toString())
          return candidates.some((c: string) => c.includes(plotNo))
        }).map((s: any) => {
          const { lat, lng } = extractLatLng(s)
          return {
            surveyNo: (s.surveyNumber ?? s.survey_no ?? s.surveyNo ?? s.survey ?? '').toString(),
            totalArea: Number(s.area ?? s.totalArea ?? s.total_area ?? 0) || 0,
            potKharaba: Number(s.potKharaba ?? s.pot_kharaba ?? 0) || 0,
            ownerName: (s.ownerName ?? s.owner_name ?? s.owner ?? '') as string,
            khataNo: (s.khataNo ?? s.khata_no ?? s.khatano ?? '') as string,
            lat, lng,
            raw: s
          } as FarmerRecord
        })
        setFarmerRecords(matching)
      }
    } catch (err: any) {
      console.error('Search error:', err)
      setFarmerRecords([])
      setLocError(err?.message || 'Failed to fetch plot info / surveys')
    } finally {
      setSearching(false)
    }
  }

  // select a matching record (no navigation)
  const handleSelectFarmer = (index: number) => {
    const record = farmerRecords[index]
    setSelectedRecordIndex(index)
    setSelectedOwnerIndex(null)
    setFormData({ ...formData, selectedFarmer: record })
  }

  // new: handle owner selection from raw plot-info response (parse coords numeric)
  const handleSelectOwnerFromRaw = (owner: any, idx?: number) => {
    const latNum = lastSurveysRaw ? Number(lastSurveysRaw?.latitude ?? lastSurveysRaw?.lat ?? null) : null
    const lngNum = lastSurveysRaw ? Number(lastSurveysRaw?.longitude ?? lastSurveysRaw?.lon ?? null) : null

    const selected = {
      surveyNo: formData.plotNo,
      totalArea: Number(owner?.totalArea ?? owner?.total_area ?? 0) || 0,
      potKharaba: 0,
      ownerName: owner?.ownerName ?? owner?.name ?? '',
      khataNo: owner?.khataNo ?? owner?.KHATA_NO ?? '',
      lat: isFinite(latNum) ? latNum : null,
      lng: isFinite(lngNum) ? lngNum : null,
      raw: owner
    } as FarmerRecord

    setSelectedOwnerIndex(typeof idx === 'number' ? idx : null)
    setSelectedRecordIndex(null)
    setFormData({ ...formData, selectedFarmer: selected })
  }

  const extractLatLng = (s: any) => {
    const get = (list: (string|undefined)[]) => {
      for (const k of list) {
        if (!k) continue
        const v = s[k as string]
        if (v !== undefined && v !== null && v !== '') return v
      }
      return undefined
    }
    const latKeys = ['latitude','lat','LATITUDE','gps_lat','y','center_lat','lat_dd','latitude_deg','y_coord']
    const lngKeys = ['longitude','lng','lon','long','LONGITUDE','gps_lon','x','center_lon','lng_dd','longitude_deg','x_coord']
    const latRaw = get(latKeys)
    const lngRaw = get(lngKeys)
    const lat = latRaw !== undefined && latRaw !== null ? Number(latRaw) : null
    const lng = lngRaw !== undefined && lngRaw !== null ? Number(lngRaw) : null
    return { lat, lng }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.selectedFarmer && formData.village && formData.plotNo) {
      // persist selected farm (ensure lat/lng are numbers or null)
      try {
        const sf = formData.selectedFarmer
        const payload = {
          surveyNo: sf.surveyNo,
          ownerName: sf.ownerName,
          totalArea: sf.totalArea,
          khataNo: sf.khataNo,
          lat: sf.lat ?? null,
          lng: sf.lng ?? null,
          districtCode: formData.district,
          talukaCode: formData.taluka,
          villageGisCode: formData.village,
          category: formData.category
        }
        localStorage.setItem('selectedFarm', JSON.stringify(payload))
      } catch (err) {
        console.warn('Unable to persist selected farm', err)
      }

      // call parent handler if present then navigate
      try { onSubmit(formData) } catch {}
      router.push('/farm/verify')
    }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-6">
        <Card glow="blue">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Add Your Farm
          </h2>
          <p className="text-gray-300 mb-6">
            Search your land record from BhuNaksha database
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* State - Fixed to Maharashtra */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                State / राज्य
              </label>
              <div className="input-field bg-navy-dark/50 cursor-not-allowed">
                Maharashtra / महाराष्ट्र
              </div>
            </div>

            {/* Category - Rural/Urban */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category / श्रेणी
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, category: 'rural', district: '', taluka: '', village: '' })}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                    formData.category === 'rural'
                      ? 'border-water-blue bg-water-blue/10 text-water-blue'
                      : 'border-navy-dark bg-navy-dark text-gray-400'
                  }`}
                >
                  Rural / ग्रामीण
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, category: 'urban', district: '', taluka: '', village: '' })}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                    formData.category === 'urban'
                      ? 'border-water-blue bg-water-blue/10 text-water-blue'
                      : 'border-navy-dark bg-navy-dark text-gray-400'
                  }`}
                >
                  Urban / शहरी
                </button>
              </div>
            </div>

            {/* Error / debug */}
            {locError && (
              <div className="text-sm text-red-400">
                {locError}
              </div>
            )}
            {lastRequestUrl && (
              <div className="text-xs text-gray-400">
                Request: <code>{lastRequestUrl}</code>
              </div>
            )}

            {/* District */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                District / जिल्हा
              </label>
              <select
                className="input-field"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value, taluka: '', village: '' })}
                required
                disabled={loadingLocations}
              >
                <option value="">Select District / जिल्हा निवडा</option>
                {districts.map((dist: any) => (
                  <option key={dist.code} value={dist.code}>
                    {`${dist.code} — ${dist.name}${dist.nameMarathi ? ` / ${dist.nameMarathi}` : ''}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Taluka */}
            {formData.district && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Taluka / तालुका
                </label>
                <select
                  className="input-field"
                  value={formData.taluka}
                  onChange={(e) => setFormData({ ...formData, taluka: e.target.value, village: '' })}
                  required
                  disabled={loadingLocations}
                >
                  <option value="">Select Taluka / तालुका निवडा</option>
                  {talukas.map((tal: any) => (
                    <option key={tal.code} value={tal.code}>
                      {`${tal.code} — ${tal.name}${tal.nameMarathi ? ` / ${tal.nameMarathi}` : ''}`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Village */}
            {formData.taluka && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Village / गाव
                </label>
                <select
                  className="input-field"
                  value={formData.village}
                  onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                  required
                  disabled={loadingLocations}
                >
                  <option value="">Select Village / गाव निवडा</option>
                  {villages.map((vil: any) => (
                    <option key={vil.code} value={vil.code}>
                      {`${vil.code} — ${vil.name}${vil.nameMarathi ? ` / ${vil.nameMarathi}` : ''}`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Plot/Gat Number Search */}
            {formData.village && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Search Plot No / गट क्रमांक शोधा
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., 93"
                    value={formData.plotNo}
                    onChange={(e) => setFormData({ ...formData, plotNo: e.target.value, selectedFarmer: null })}
                    className="flex-1"
                    required
                  />
                  <button
                    type="button"
                    onClick={handleSearchPlot}
                    disabled={searching || !formData.plotNo}
                    className="btn-primary px-6 min-w-[120px] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {searching ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin">⏳</span> Searching...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Search className="w-5 h-5" />
                        Search
                      </span>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* after Plot/Gat Number Search / before Farmer Records List */}
            {!searching && formData.plotNo && farmerRecords.length === 0 && !locError && (
              <div className="text-sm text-yellow-300">No plot records found for the entered plot number.</div>
            )}



            {/* Neat rendering for plot-info raw response (owners[]), show coords prominently */}
            {lastSurveysRaw && Array.isArray(lastSurveysRaw.owners) && (
              <div className="mt-6">
                <div className="p-4 rounded-xl bg-agri-green/10 border-2 border-agri-green mb-4">
                  <h3 className="font-bold text-lg text-agri-green mb-1">Plot Info (Owners)</h3>
                  <p className="text-sm text-gray-300">Select the owner record to proceed</p>
                </div>

                <div className="p-4 bg-navy-dark rounded-xl border border-navy-dark space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-gray-400">Coordinates</div>
                    <div className="font-semibold text-gray-100">
                      Lat: { (lastSurveysRaw.latitude ?? lastSurveysRaw.lat) !== undefined && lastSurveysRaw.latitude !== null
                        ? Number(lastSurveysRaw.latitude ?? lastSurveysRaw.lat).toFixed(6)
                        : '—' }
                      {'  '}
                      Lng: { (lastSurveysRaw.longitude ?? lastSurveysRaw.lon) !== undefined && lastSurveysRaw.longitude !== null
                        ? Number(lastSurveysRaw.longitude ?? lastSurveysRaw.lon).toFixed(6)
                        : '—' }
                    </div>
                  </div>

                  {lastSurveysRaw.owners.map((owner: any, idx: number) => {
                    const isOwnerSelected = selectedOwnerIndex === idx
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOwnerFromRaw(owner, idx)}
                        className={`w-full text-left p-3 rounded-lg transition flex items-center justify-between ${
                          isOwnerSelected
                            ? 'bg-water-blue/10 border-2 border-water-blue'
                            : 'bg-navy-dark/70 hover:bg-navy-dark/60'
                        }`}
                      >
                        <div>
                          <div className="text-sm text-gray-400">Owner</div>
                          <div className="font-semibold text-lg text-gray-100">{owner.ownerName ?? owner.name ?? '—'}</div>
                          <div className="text-xs text-gray-300 mt-1">Area: <span className="font-medium">{owner.totalArea ?? owner.total_area ?? '—'}</span></div>
                        </div>

                        <div className="flex items-center gap-3">
                          {isOwnerSelected && <CheckCircle2 className="w-5 h-5 text-agri-green" />}
                          <div className="text-xs text-gray-300">{isOwnerSelected ? 'Selected' : 'Select'}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* keep request URL for debugging */}
            {lastRequestUrl && (
              <div className="text-xs text-gray-400 mt-2">
                Request: <code>{lastRequestUrl}</code>
              </div>
            )}

            {/* Language Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Language / भाषा
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, language: 'hi' })}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                    formData.language === 'hi'
                      ? 'border-water-blue bg-water-blue/10 text-water-blue'
                      : 'border-navy-dark bg-navy-dark text-gray-400'
                  }`}
                >
                  हिंदी
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, language: 'en' })}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all ${
                    formData.language === 'en'
                      ? 'border-water-blue bg-water-blue/10 text-water-blue'
                      : 'border-navy-dark bg-navy-dark text-gray-400'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              fullWidth 
              size="lg"
              disabled={!formData.selectedFarmer}
            >
              {formData.selectedFarmer ? 'Verify Farm' : 'Select a Plot Record First'}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}
