'use client';

import { useState } from 'react';
import LocationInput from '@/components/LocationInput';
import RestaurantCard from '@/components/RestaurantCard';
import RestaurantDetail from '@/components/RestaurantDetail';
import { Location, Restaurant } from '@/types';
import { Loader2, UtensilsCrossed, AlertCircle } from 'lucide-react';

export default function Home() {
  const [location, setLocation] = useState<Location | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  const handleLocationSelect = async (selectedLocation: Location) => {
    setLocation(selectedLocation);
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/restaurants?lat=${selectedLocation.lat}&lng=${selectedLocation.lng}&radius=5000`
      );

      const data = await response.json();

      if (data.error) {
        setError(data.error);
        setRestaurants([]);
        return;
      }

      setRestaurants(data.restaurants || []);

      if (data.restaurants.length === 0) {
        setError('No restaurants found in this area. Try a different location.');
      }
    } catch (err) {
      console.error('Error fetching restaurants:', err);
      setError('Failed to fetch restaurants. Please try again.');
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-lg">
              <UtensilsCrossed className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Restaurant Finder</h1>
              <p className="text-gray-600 mt-1">
                Discover top-rated restaurants with AI-powered review insights
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <LocationInput onLocationSelect={handleLocationSelect} isLoading={loading} />

          {location && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                Showing restaurants near:{' '}
                <span className="font-medium text-gray-900">
                  {location.address || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600 text-lg">Finding the best restaurants for you...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Error</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Results Grid */}
        {!loading && !error && restaurants.length > 0 && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Top Restaurants
                <span className="ml-3 text-lg font-normal text-gray-600">
                  ({restaurants.length} found)
                </span>
              </h2>
              <p className="text-gray-600 mt-1">Sorted by highest rating</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.place_id}
                  restaurant={restaurant}
                  onClick={() => setSelectedPlaceId(restaurant.place_id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && !location && (
          <div className="text-center py-20">
            <div className="bg-white rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
              <UtensilsCrossed className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Find Amazing Restaurants Near You
            </h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Enter a location above to discover top-rated restaurants with AI-powered insights
              into what dishes people love most.
            </p>
          </div>
        )}
      </main>

      {/* Restaurant Detail Modal */}
      {selectedPlaceId && (
        <RestaurantDetail
          placeId={selectedPlaceId}
          onClose={() => setSelectedPlaceId(null)}
        />
      )}
    </div>
  );
}
