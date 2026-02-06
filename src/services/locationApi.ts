import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:5000/api';

export type AreaType = 'R' | 'U';

export interface District {
  code: string;
  name: string;
}

export interface Taluka {
  code: string;
  name: string;
}

export interface Village {
  code: string;
  name: string;
}

export interface Survey {
  surveyNumber: string;
  ownerName?: string;
  area?: number;
  // Add other survey fields as needed
}

export const locationApi = {
  getDistricts: async (area: AreaType): Promise<District[]> => {
    const response = await axios.get(`${API_BASE_URL}/levels/districts`, {
      params: { area }
    });
    return response.data;
  },

  getTalukas: async (area: AreaType, districtCode: string): Promise<Taluka[]> => {
    const response = await axios.get(`${API_BASE_URL}/levels/talukas`, {
      params: { area, districtCode }
    });
    return response.data;
  },

  getVillages: async (area: AreaType, districtCode: string, talukaCode: string): Promise<Village[]> => {
    const response = await axios.get(`${API_BASE_URL}/levels/villages`, {
      params: { area, districtCode, talukaCode }
    });
    return response.data;
  },

  getSurveys: async (
    area: AreaType,
    districtCode: string,
    talukaCode: string,
    villageCode: string
  ): Promise<Survey[]> => {
    const response = await axios.get(`${API_BASE_URL}/levels/surveys`, {
      params: { area, districtCode, talukaCode, villageCode }
    });
    return response.data;
  },
};
