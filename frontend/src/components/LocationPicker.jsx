import React, { useState } from 'react';
import { MapPin, Loader2, Check } from 'lucide-react';
import LocationMap from './map/LocationMap';

const LocationPicker = ({ onLocationSelect }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);

  const handleLocationChange = (coords) => {
    setLocation(coords);
    onLocationSelect(coords);
  };

  const requestLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        handleLocationChange(coords);
        setLoading(false);
      },
      (err) => {
        setError("Location access was denied. Please select a location manually on the map.");
        setLoading(false);
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="space-y-4">
      <div className="mb-2">
        <LocationMap location={location} setLocation={handleLocationChange} />
      </div>

      <button 
        type="button" 
        onClick={requestLocation}
        disabled={loading}
        className="w-full flex items-center justify-center p-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 mr-2 animate-spin text-gray-500" />
        ) : location ? (
          <Check className="h-5 w-5 mr-2 text-green-600" />
        ) : (
          <MapPin className="h-5 w-5 mr-2 text-gray-500" />
        )}
        <span className="font-medium text-gray-700">
          {loading ? 'Detecting location...' : location ? 'Update My Current Location' : 'Use My Current Location'}
        </span>
      </button>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {location && (
        <div className="text-xs text-gray-500 flex justify-between px-1">
          <span>Latitude: {location.latitude.toFixed(5)}</span>
          <span>Longitude: {location.longitude.toFixed(5)}</span>
        </div>
      )}
    </div>
  );
};

export default LocationPicker;
