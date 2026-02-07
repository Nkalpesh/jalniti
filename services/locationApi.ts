const BASE = 'https://jalniti-backend-farmer.onrender.com/';

async function fetchJson(url: string) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
	return res.json();
}

export type AreaType = 'R' | 'U';
export function areaFromCategory(category: 'rural' | 'urban'): AreaType {
	return category === 'rural' ? 'R' : 'U';
}

export function getDistricts(area: AreaType) {
	const url = `${BASE}/districts?${new URLSearchParams({ area })}`;
	return fetchJson(url);
}

export function getTalukas(area: AreaType, districtCode: string) {
	const url = `${BASE}/talukas?${new URLSearchParams({ area, districtCode })}`;
	return fetchJson(url);
}

export function getVillages(area: AreaType, districtCode: string, talukaCode: string) {
	const url = `${BASE}/villages?${new URLSearchParams({ area, districtCode, talukaCode })}`;
	return fetchJson(url);
}

export function getSurveys(area: AreaType, districtCode: string, talukaCode: string, villageCode: string) {
	const url = `${BASE}/surveys?${new URLSearchParams({ area, districtCode, talukaCode, villageCode })}`;
	return fetchJson(url);
}

// exact plot-info endpoint: villageGisCode + plotNo
export function getPlotInfo(
	area: AreaType,
	districtCode: string,
	talukaCode: string,
	villageGisCode: string,
	plotNo: string
) {
	const params = new URLSearchParams({ area, districtCode, talukaCode, villageGisCode, plotNo });
	const url = `${BASE}/plot-info?${params.toString()}`;
	return fetchJson(url);
}
