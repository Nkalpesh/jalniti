import React, { useEffect, useState } from 'react';
import { AreaType, getDistricts, getTalukas, getVillages, getSurveys } from '../services/locationApi';

type District = { code: string; name: string };
type Taluka = { code: string; name: string };
type Village = { code: string; name: string };
type Survey = Record<string, any>;

export const LocationSelector: React.FC = () => {
	const [area, setArea] = useState<AreaType | ''>('');
	const [districts, setDistricts] = useState<District[]>([]);
	const [talukas, setTalukas] = useState<Taluka[]>([]);
	const [villages, setVillages] = useState<Village[]>([]);
	const [surveys, setSurveys] = useState<Survey[]>([]);

	const [districtCode, setDistrictCode] = useState('');
	const [talukaCode, setTalukaCode] = useState('');
	const [villageCode, setVillageCode] = useState('');

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		// load districts when area changes
		if (!area) {
			setDistricts([]); setTalukas([]); setVillages([]); setSurveys([]);
			setDistrictCode(''); setTalukaCode(''); setVillageCode('');
			return;
		}
		(async () => {
			try {
				setLoading(true); setError(null);
				const d = await getDistricts(area as AreaType);
				setDistricts(d || []);
			} catch (e: any) {
				setError(e.message || 'Failed to load districts');
			} finally { setLoading(false); }
		})();
	}, [area]);

	useEffect(() => {
		// load talukas when district chosen
		if (!area || !districtCode) { setTalukas([]); setVillages([]); setSurveys([]); setTalukaCode(''); setVillageCode(''); return; }
		(async () => {
			try {
				setLoading(true); setError(null);
				const t = await getTalukas(area as AreaType, districtCode);
				setTalukas(t || []);
			} catch (e: any) {
				setError(e.message || 'Failed to load talukas');
			} finally { setLoading(false); }
		})();
	}, [area, districtCode]);

	useEffect(() => {
		// load villages when taluka chosen
		if (!area || !districtCode || !talukaCode) { setVillages([]); setSurveys([]); setVillageCode(''); return; }
		(async () => {
			try {
				setLoading(true); setError(null);
				const v = await getVillages(area as AreaType, districtCode, talukaCode);
				setVillages(v || []);
			} catch (e: any) {
				setError(e.message || 'Failed to load villages');
			} finally { setLoading(false); }
		})();
	}, [area, districtCode, talukaCode]);

	useEffect(() => {
		// load surveys when village chosen
		if (!area || !districtCode || !talukaCode || !villageCode) { setSurveys([]); return; }
		(async () => {
			try {
				setLoading(true); setError(null);
				const s = await getSurveys(area as AreaType, districtCode, talukaCode, villageCode);
				setSurveys(s || []);
			} catch (e: any) {
				setError(e.message || 'Failed to load surveys');
			} finally { setLoading(false); }
		})();
	}, [area, districtCode, talukaCode, villageCode]);

	return (
		<div style={{ maxWidth: 720, margin: '0 auto', padding: 16 }}>
			<h3>Location selector</h3>

			{error && <div style={{ color: 'crimson', marginBottom: 8 }}>{error}</div>}

			<label>Area</label>
			<select value={area} onChange={e => setArea(e.target.value as AreaType | '')} disabled={loading}>
				<option value="">-- select --</option>
				<option value="R">Rural (R)</option>
				<option value="U">Urban (U)</option>
			</select>

			<br /><br />
			<label>District</label>
			<select value={districtCode} onChange={e => setDistrictCode(e.target.value)} disabled={!area || loading}>
				<option value="">-- select district --</option>
				{districts.map(d => <option key={d.code} value={d.code}>{d.name} ({d.code})</option>)}
			</select>

			<br /><br />
			<label>Taluka</label>
			<select value={talukaCode} onChange={e => setTalukaCode(e.target.value)} disabled={!districtCode || loading}>
				<option value="">-- select taluka --</option>
				{talukas.map(t => <option key={t.code} value={t.code}>{t.name} ({t.code})</option>)}
			</select>

			<br /><br />
			<label>Village</label>
			<select value={villageCode} onChange={e => setVillageCode(e.target.value)} disabled={!talukaCode || loading}>
				<option value="">-- select village --</option>
				{villages.map(v => <option key={v.code} value={v.code}>{v.name} ({v.code})</option>)}
			</select>

			{loading && <div style={{ marginTop: 12 }}>Loading...</div>}

			{surveys.length > 0 && (
				<div style={{ marginTop: 16 }}>
					<h4>Surveys ({surveys.length})</h4>
					{surveys.map((s, i) => (
						<div key={i} style={{ padding: 8, border: '1px solid #eee', marginBottom: 8 }}>
							<pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{JSON.stringify(s, null, 2)}</pre>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default LocationSelector;
