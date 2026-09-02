import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import './MapIconFix';

const LocationMarker = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng
      });
    }
  });

  return position ? (
    <Marker position={[position.latitude, position.longitude]}></Marker>
  ) : null;
};

const MapRecenter = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView([position.latitude, position.longitude], map.getZoom());
    }
  }, [position, map]);
  return null;
};

const LocationMap = ({ location, setLocation }) => {
  const defaultCenter = [0, 0];
  const center = location ? [location.latitude, location.longitude] : defaultCenter;

  return (
    <div className="w-full h-80 rounded overflow-hidden border border-gray-300 relative z-0">
      <MapContainer center={center} zoom={location ? 15 : 2} className="w-full h-full" style={{ zIndex: 0 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker position={location} setPosition={setLocation} />
        {location && <MapRecenter position={location} />}
      </MapContainer>
    </div>
  );
};

export default LocationMap;
