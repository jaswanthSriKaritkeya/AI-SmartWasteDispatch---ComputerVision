import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import './MapIconFix';

const MapBounds = ({ requests }) => {
  const map = useMap();
  const didAdjust = useRef(false);

  useEffect(() => {
    if (requests && requests.length > 0) {
      // Collect valid coordinates
      const validRequests = requests.filter(r => r.location && typeof r.location.latitude === 'number' && typeof r.location.longitude === 'number' && r.location.latitude >= -90 && r.location.latitude <= 90 && r.location.longitude >= -180 && r.location.longitude <= 180);
      
      if (validRequests.length > 0) {
        const bounds = L.latLngBounds(validRequests.map(r => [r.location.latitude, r.location.longitude]));
        map.fitBounds(bounds, { padding: [30, 30], maxZoom: 15 });
        didAdjust.current = true;
      }
    }
  }, [requests, map]);

  return null;
};

const RequestMap = ({ requests, onMarkerClick }) => {
  // Center defaults to 0,0 but will be auto-adjusted by MapBounds if requests exist
  const defaultCenter = [0, 0];

  const validRequests = (requests || []).filter(r => r.location && typeof r.location.latitude === 'number' && typeof r.location.longitude === 'number' && r.location.latitude >= -90 && r.location.latitude <= 90 && r.location.longitude >= -180 && r.location.longitude <= 180);

  if (requests && requests.length === 0) {
    return (
      <div className="w-full h-80 rounded flex items-center justify-center bg-gray-100 border border-gray-300 text-gray-500">
        No active collection requests
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] rounded overflow-hidden border border-gray-300 relative z-0">
      <MapContainer center={defaultCenter} zoom={2} className="w-full h-full" style={{ zIndex: 0 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validRequests.map((req) => (
          <Marker 
            key={req.report_id || req._id} 
            position={[req.location.latitude, req.location.longitude]}
            eventHandlers={{
              click: () => {
                if (onMarkerClick) onMarkerClick(req);
              }
            }}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-bold border-b pb-1 mb-1">Report #{req.report_id || req._id}</p>
                <p><strong>Waste:</strong> {req.waste_type || 'Unknown'}</p>
                <p><strong>Severity:</strong> {req.severity || 'Unknown'}</p>
                <p><strong>Status:</strong> {req.status || 'Pending'}</p>
                {/* Could add a button or link if needed, but requirements say "Use the existing report/request navigation." so maybe just showing info is enough or the popup could have a view request button */}
              </div>
            </Popup>
          </Marker>
        ))}
        <MapBounds requests={validRequests} />
      </MapContainer>
    </div>
  );
};

export default RequestMap;
