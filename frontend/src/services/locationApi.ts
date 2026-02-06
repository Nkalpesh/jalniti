export type AreaType = 'R' | 'U';
const BASE = 'http://127.0.0.1:5000/api/levels';

async function getJson(url: string) {
	// simple helper: throws on non-OK
	const res = await fetch(url);
	if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
	return res.json();
}

export async function getDistricts(area: AreaType) {
	const url = `${BASE}/districts?${new URLSearchParams({ area })}`;
	return getJson(url);
}

export async function getTalukas(area: AreaType, districtCode: string) {
	const url = `${BASE}/talukas?${new URLSearchParams({ area, districtCode })}`;
	return getJson(url);
}

export async function getVillages(area: AreaType, districtCode: string, talukaCode: string) {
	const url = `${BASE}/villages?${new URLSearchParams({ area, districtCode, talukaCode })}`;
	return getJson(url);
}

export async function getSurveys(area: AreaType, districtCode: string, talukaCode: string, villageCode: string) {
	const url = `${BASE}/surveys?${new URLSearchParams({ area, districtCode, talukaCode, villageCode })}`;
	return getJson(url);
}
