'use client';

import { useState, useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Location } from '@/types';
import { MapPin, Loader2 } from 'lucide-react';

interface LocationInputProps {
  onLocationSelect: (location: Location) => void;
  isLoading?: boolean;
}

export default function LocationInput({ onLocationSelect, isLoading }: LocationInputProps) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  useEffect(() => {
    const initAutocomplete = async () => {
      try {
        const loader = new Loader({
          apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
          version: 'weekly',
          libraries: ['places']
        });

        await loader.load();

        if (inputRef.current) {
          const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
            types: ['geocode', 'establishment'],
            fields: ['geometry', 'formatted_address', 'name']
          });

          autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace();

            if (place.geometry?.location) {
              const location: Location = {
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng(),
                address: place.formatted_address || place.name || ''
              };
              onLocationSelect(location);
            }
          });

          autocompleteRef.current = autocomplete;
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error);
      }
    };

    initAutocomplete();
  }, [onLocationSelect]);

  const handleUseCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const location: Location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };

          // Reverse geocode to get address
          try {
            const geocoder = new google.maps.Geocoder();
            const result = await geocoder.geocode({
              location: { lat: location.lat, lng: location.lng }
            });

            if (result.results[0]) {
              location.address = result.results[0].formatted_address;
              setInputValue(location.address || '');
            }
          } catch (error) {
            console.error('Geocoding error:', error);
          }

          onLocationSelect(location);
        },
        (error) => {
          console.error('Geolocation error:', error);
          alert('Unable to get your location. Please enter it manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <MapPin className="h-5 w-5 text-gray-400" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a location or address..."
          disabled={isLoading}
          className="block w-full pl-12 pr-32 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
        <button
          onClick={handleUseCurrentLocation}
          disabled={isLoading}
          className="absolute inset-y-0 right-0 px-6 m-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">My Location</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
