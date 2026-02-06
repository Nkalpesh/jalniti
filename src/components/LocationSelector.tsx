import React, { useState, useEffect } from 'react';
import { locationApi, District, Taluka, Village, Survey, AreaType } from '../services/locationApi';
import './LocationSelector.css';

interface LocationSelectorProps {
  onSurveyDataLoaded?: (surveys: Survey[]) => void;
  onLocationChange?: (selection: LocationSelection) => void;
}

export interface LocationSelection {
  area: AreaType | null;
  districtCode: string | null;
  talukaCode: string | null;
  villageCode: string | null;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({ 
  onSurveyDataLoaded,
  onLocationChange 
}) => {
  const [areaType, setAreaType] = useState<AreaType | null>(null);
  const [districts, setDistricts] = useState<District[]>([]);
  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [surveys, setSurveys] = useState<Survey[]>([]);
  
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedTaluka, setSelectedTaluka] = useState<string | null>(null);
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset all selections when area type changes
  useEffect(() => {
    if (areaType) {
      loadDistricts();
    }
  }, [areaType]);

  const notifyLocationChange = (updates: Partial<LocationSelection> = {}) => {
    const selection: LocationSelection = {
      area: areaType,
      districtCode: selectedDistrict,
      talukaCode: selectedTaluka,
      villageCode: selectedVillage,
      ...updates
    };
    onLocationChange?.(selection);
  };

  const loadDistricts = async () => {
    if (!areaType) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await locationApi.getDistricts(areaType);
      setDistricts(data);
    } catch (err) {
      setError('Failed to load districts');
      console.error('Error loading districts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const area = e.target.value as AreaType | '';
    const newArea = area || null;
    
    setAreaType(newArea);
    setSelectedDistrict(null);
    setSelectedTaluka(null);
    setSelectedVillage(null);
    setDistricts([]);
    setTalukas([]);
    setVillages([]);
    setSurveys([]);
    
    notifyLocationChange({ 
      area: newArea, 
      districtCode: null, 
      talukaCode: null, 
      villageCode: null 
    });
  };

  const handleDistrictChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const districtCode = e.target.value || null;
    setSelectedDistrict(districtCode);
    setSelectedTaluka(null);
    setSelectedVillage(null);
    setTalukas([]);
    setVillages([]);
    setSurveys([]);

    notifyLocationChange({ districtCode, talukaCode: null, villageCode: null });

    if (districtCode && areaType) {
      try {
        setLoading(true);
        setError(null);
        const data = await locationApi.getTalukas(areaType, districtCode);
        setTalukas(data);
      } catch (err) {
        setError('Failed to load talukas');
        console.error('Error loading talukas:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleTalukaChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const talukaCode = e.target.value || null;
    setSelectedTaluka(talukaCode);
    setSelectedVillage(null);
    setVillages([]);
    setSurveys([]);

    notifyLocationChange({ talukaCode, villageCode: null });

    if (talukaCode && areaType && selectedDistrict) {
      try {
        setLoading(true);
        setError(null);
        const data = await locationApi.getVillages(areaType, selectedDistrict, talukaCode);
        setVillages(data);
      } catch (err) {
        setError('Failed to load villages');
        console.error('Error loading villages:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleVillageChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const villageCode = e.target.value || null;
    setSelectedVillage(villageCode);
    setSurveys([]);

    notifyLocationChange({ villageCode });

    if (villageCode && areaType && selectedDistrict && selectedTaluka) {
      try {
        setLoading(true);
        setError(null);
        const data = await locationApi.getSurveys(
          areaType,
          selectedDistrict,
          selectedTaluka,
          villageCode
        );
        setSurveys(data);
        onSurveyDataLoaded?.(data);
      } catch (err) {
        setError('Failed to load surveys');
        console.error('Error loading surveys:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="location-selector">
      <h3>Location Selection</h3>
      
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label htmlFor="area">Area Type *</label>
        <select
          id="area"
          value={areaType || ''}
          onChange={handleAreaChange}
          disabled={loading}
          required
        >
          <option value="">Select Area Type</option>
          <option value="R">Rural (R)</option>
          <option value="U">Urban (U)</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="district">District *</label>
        <select
          id="district"
          value={selectedDistrict || ''}
          onChange={handleDistrictChange}
          disabled={!areaType || loading}
          required
        >
          <option value="">Select District</option>
          {districts.map((district) => (
            <option key={district.code} value={district.code}>
              {district.name} ({district.code})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="taluka">Taluka *</label>
        <select
          id="taluka"
          value={selectedTaluka || ''}
          onChange={handleTalukaChange}
          disabled={!selectedDistrict || loading}
          required
        >
          <option value="">Select Taluka</option>
          {talukas.map((taluka) => (
            <option key={taluka.code} value={taluka.code}>
              {taluka.name} ({taluka.code})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="village">Village *</label>
        <select
          id="village"
          value={selectedVillage || ''}
          onChange={handleVillageChange}
          disabled={!selectedTaluka || loading}
          required
        >
          <option value="">Select Village</option>
          {villages.map((village) => (
            <option key={village.code} value={village.code}>
              {village.name} ({village.code})
            </option>
          ))}
        </select>
      </div>

      {loading && <div className="loading-indicator">Loading...</div>}

      {surveys.length > 0 && (
        <div className="survey-results">
          <h4>Survey Data ({surveys.length} records found)</h4>
          <div className="survey-list">
            {surveys.map((survey, index) => (
              <div key={index} className="survey-item">
                <p><strong>Survey Number:</strong> {survey.surveyNumber}</p>
                {survey.ownerName && <p><strong>Owner:</strong> {survey.ownerName}</p>}
                {survey.area && <p><strong>Area:</strong> {survey.area}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
