import React from 'react';
import { distance, point } from '@turf/turf';
import { Navigation } from 'lucide-react';
import data from '../data/kandadji2_app_data.json';

export default function InfoPanel({ isInside, userLocation }: { isInside: boolean, userLocation: [number, number] | null }) {
  const siteCenter = [data.summary.center.longitude, data.summary.center.latitude];
  
  let distKm = null;
  if (userLocation) {
    const from = point([userLocation[1], userLocation[0]]);
    const to = point(siteCenter);
    distKm = distance(from, to, { units: 'kilometers' });
  }

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${data.summary.center.latitude},${data.summary.center.longitude}`;

  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-white p-4 rounded shadow-md w-72">
      <h2 className="font-bold text-lg mb-2">Info Site: {data.summary.site_name}</h2>
      <p>Superficie: {data.summary.area_ha} ha</p>
      
      {userLocation && distKm !== null && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="font-semibold text-gray-700">Distance au centre :</p>
          <p className="text-lg font-bold text-blue-600">
            {distKm < 1 ? `${(distKm * 1000).toFixed(0)} mètres` : `${distKm.toFixed(2)} km`}
          </p>
          
          <a 
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition shadow-sm"
          >
            <Navigation size={18} />
            <span>Itinéraire Google Maps</span>
          </a>
        </div>
      )}

      <div className={`mt-3 p-2 rounded text-white text-center font-medium ${isInside ? 'bg-green-600' : 'bg-red-600'}`}>
        {isInside ? 'Vous êtes sur le site' : 'Vous êtes à l\'extérieur'}
      </div>
    </div>
  );
}
