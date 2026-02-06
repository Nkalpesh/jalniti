'use client'

import { useState } from 'react'
import { Search, CheckCircle2, MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'

interface FarmerRecord {
  surveyNo: string
  totalArea: number
  potKharaba: number
  ownerName: string
  khataNo: string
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

  // Mock districts (in production, fetch from API based on category)
  const districts = [
    { id: '1', name: 'Aurangabad', nameMarathi: 'औरंगाबाद' },
    { id: '2', name: 'Pune', nameMarathi: 'पुणे' },
    { id: '3', name: 'Nashik', nameMarathi: 'नाशिक' },
  ]

  // Mock talukas (in production, fetch from API based on district)
  const talukas = [
    { id: '1', name: 'Soygaon', nameMarathi: 'सोयगाव' },
    { id: '2', name: 'Paithan', nameMarathi: 'पैठण' },
  ]

  // Mock villages (in production, fetch from API based on taluka)
  const villages = [
    { id: '1', name: 'Sonsawadi', nameMarathi: 'सोनसवाडी', code: '271900020234070000' },
    { id: '2', name: 'Village 2', nameMarathi: 'गाव २' },
  ]

  // Mock API call to search plot and get farmer records
  const handleSearchPlot = async () => {
    if (!formData.plotNo || !formData.village) {
      return
    }

    setSearching(true)
    
    // Simulate API call delay
    setTimeout(() => {
      // Mock farmer records (in production, fetch from your API)
      const mockRecords: FarmerRecord[] = [
        {
          surveyNo: formData.plotNo,
          totalArea: 1.2400,
          potKharaba: 0.0000,
          ownerName: 'लक्ष्मण केशव नाईक',
          khataNo: '133',
        },
        {
          surveyNo: formData.plotNo,
          totalArea: 0.8000,
          potKharaba: 0.0000,
          ownerName: 'लक्ष्मण उखा अस्वार',
          khataNo: '134',
        },
        {
          surveyNo: formData.plotNo,
          totalArea: 0.8000,
          potKharaba: 0.0000,
          ownerName: 'गणेश उखा अस्वार',
          khataNo: '29',
        },
        {
          surveyNo: formData.plotNo,
          totalArea: 1.2400,
          potKharaba: 0.0000,
          ownerName: 'प्रतिभा किसन नाईक ए, कु.क.',
          khataNo: '453',
        },
        {
          surveyNo: formData.plotNo,
          totalArea: 1.2400,
          potKharaba: 0.0000,
          ownerName: 'कौतिक लक्ष्मण नाईक',
          khataNo: '457',
        },
        {
          surveyNo: formData.plotNo,
          totalArea: 1.2600,
          potKharaba: 0.0700,
          ownerName: 'प्रकाश जमणादास भाटिया',
          khataNo: '80',
        },
      ]

      setFarmerRecords(mockRecords)
      setSearching(false)
    }, 1000)
  }

  const handleSelectFarmer = (index: number) => {
    setSelectedRecordIndex(index)
    setFormData({ ...formData, selectedFarmer: farmerRecords[index] })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.selectedFarmer && formData.village && formData.plotNo) {
      onSubmit(formData)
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
              >
                <option value="">Select District / जिल्हा निवडा</option>
                {districts.map((dist) => (
                  <option key={dist.id} value={dist.id}>
                    {dist.name} / {dist.nameMarathi}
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
                >
                  <option value="">Select Taluka / तालुका निवडा</option>
                  {talukas.map((tal) => (
                    <option key={tal.id} value={tal.id}>
                      {tal.name} / {tal.nameMarathi}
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
                >
                  <option value="">Select Village / गाव निवडा</option>
                  {villages.map((vil) => (
                    <option key={vil.id} value={vil.id}>
                      {vil.code} {vil.name} / {vil.nameMarathi}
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

            {/* Farmer Records List */}
            {farmerRecords.length > 0 && (
              <div className="mt-6">
                <div className="p-4 rounded-xl bg-agri-green/10 border-2 border-agri-green mb-4">
                  <h3 className="font-bold text-lg text-agri-green mb-1">Plot Info / प्लॉट माहिती</h3>
                  <p className="text-sm text-gray-300">Select your record from the list below</p>
                </div>

                <div className="space-y-0 border border-navy-dark rounded-xl overflow-hidden">
                  {farmerRecords.map((record, index) => (
                    <div key={index}>
                      <button
                        type="button"
                        onClick={() => handleSelectFarmer(index)}
                        className={`w-full p-4 text-left transition-all ${
                          selectedRecordIndex === index
                            ? 'bg-water-blue/20 border-l-4 border-water-blue'
                            : 'bg-navy-dark hover:bg-navy-dark/80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-400">Survey No.:</span>
                              <span className="font-semibold">{record.surveyNo}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="text-gray-400">Total Area:</span>
                                <span className="ml-2 font-semibold">{record.totalArea.toFixed(4)}</span>
                              </div>
                              <div>
                                <span className="text-gray-400">Pot kharaba:</span>
                                <span className="ml-2 font-semibold">{record.potKharaba.toFixed(4)}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-400 text-sm">Owner Name:</span>
                              <div className="font-semibold mt-1 text-lg">{record.ownerName}</div>
                            </div>
                            <div>
                              <span className="text-gray-400 text-sm">Khata No.:</span>
                              <span className="ml-2 font-semibold">{record.khataNo}</span>
                            </div>
                          </div>
                          {selectedRecordIndex === index && (
                            <CheckCircle2 className="w-6 h-6 text-agri-green flex-shrink-0" />
                          )}
                        </div>
                      </button>
                      {index < farmerRecords.length - 1 && (
                        <div className="border-t border-dashed border-navy-dark" />
                      )}
                    </div>
                  ))}
                </div>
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
