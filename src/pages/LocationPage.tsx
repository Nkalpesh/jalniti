import React from 'react';
import { LocationSelector, LocationSelection } from '../components/LocationSelector';
import { Survey } from '../services/locationApi';

export const LocationPage: React.FC = () => {
  const handleLocationChange = (selection: LocationSelection) => {
    console.log('Location changed:', selection);
    // You can use this data for other purposes
  };

  const handleSurveyDataLoaded = (surveys: Survey[]) => {
    console.log('Survey data loaded:', surveys);
    // Process or display survey data
  };

  return (
    <div className="location-page">
      <div className="container">
        <h1>Land Survey Location Selector</h1>
        <p className="subtitle">
          Select area type, district, taluka, and village to view survey data
        </p>
        
        <LocationSelector
          onLocationChange={handleLocationChange}
          onSurveyDataLoaded={handleSurveyDataLoaded}
        />
      </div>
    </div>
  );
};
