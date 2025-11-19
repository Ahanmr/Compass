'use client';

import { Restaurant } from '@/types';
import { Star, MapPin, Users, DollarSign, Clock } from 'lucide-react';
import Image from 'next/image';
import { getDemoImageUrl } from '@/lib/demo-data/demo-helpers';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  const getPhotoUrl = (photoReference: string, maxWidth: number = 400) => {
    // Check if it's a demo photo reference
    if (photoReference.startsWith('demo_')) {
      return getDemoImageUrl(photoReference);
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photo_reference=${photoReference}&key=${apiKey}`;
  };

  const getCuisineType = () => {
    if (!restaurant.types) return 'Restaurant';

    const cuisineTypes = restaurant.types.filter(type =>
      !['restaurant', 'food', 'point_of_interest', 'establishment'].includes(type)
    );

    return cuisineTypes.length > 0
      ? cuisineTypes[0].replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
      : 'Restaurant';
  };

  const getPriceLevel = () => {
    if (!restaurant.price_level) return 'N/A';
    return '$'.repeat(restaurant.price_level);
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden border border-gray-200"
    >
      {/* Image Section */}
      <div className="relative h-48 bg-gray-200">
        {restaurant.photos && restaurant.photos.length > 0 ? (
          <Image
            src={getPhotoUrl(restaurant.photos[0].photo_reference)}
            alt={restaurant.name}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
            <MapPin className="h-16 w-16 text-gray-400" />
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-sm">{restaurant.rating.toFixed(1)}</span>
        </div>

        {/* Open Now Badge */}
        {restaurant.opening_hours?.open_now !== undefined && (
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full shadow-md text-xs font-medium ${
            restaurant.opening_hours.open_now
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}>
            {restaurant.opening_hours.open_now ? 'Open Now' : 'Closed'}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
          {restaurant.name}
        </h3>

        {/* Cuisine Type */}
        <p className="text-sm text-gray-600 mb-3">{getCuisineType()}</p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>{restaurant.user_ratings_total || 0} reviews</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign className="h-4 w-4" />
            <span>{getPriceLevel()}</span>
          </div>
          {restaurant.distance !== undefined && (
            <div className="flex items-center gap-2 text-sm text-gray-600 col-span-2">
              <MapPin className="h-4 w-4" />
              <span>{restaurant.distance.toFixed(1)} km away</span>
            </div>
          )}
        </div>

        {/* Address */}
        <p className="text-xs text-gray-500 line-clamp-2">
          {restaurant.vicinity}
        </p>
      </div>
    </div>
  );
}
