import { NextRequest, NextResponse } from 'next/server';
import { Restaurant } from '@/types';
import { isDemoMode, logDemoMessage } from '@/lib/demo-data/demo-helpers';
import { MOCK_RESTAURANTS } from '@/lib/demo-data/mock-data';

const GOOGLE_PLACES_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

/**
 * Calculate distance between two coordinates using Haversine formula
 */
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const radius = searchParams.get('radius') || '5000'; // Default 5km

    if (!lat || !lng) {
      return NextResponse.json(
        { error: 'Latitude and longitude are required' },
        { status: 400 }
      );
    }

    // Demo mode: return mock data
    if (isDemoMode()) {
      logDemoMessage();

      // Recalculate distances based on provided location
      const restaurants: Restaurant[] = MOCK_RESTAURANTS.map(restaurant => {
        const distance = calculateDistance(
          parseFloat(lat),
          parseFloat(lng),
          restaurant.geometry.location.lat,
          restaurant.geometry.location.lng
        );

        return {
          ...restaurant,
          distance: parseFloat(distance.toFixed(2))
        };
      }).sort((a, b) => b.rating - a.rating);

      return NextResponse.json({
        restaurants,
        total: restaurants.length,
        demo: true
      });
    }

    if (!GOOGLE_PLACES_API_KEY) {
      return NextResponse.json(
        { error: 'Google Places API key not configured' },
        { status: 500 }
      );
    }

    const location = `${lat},${lng}`;
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location}&radius=${radius}&type=restaurant&key=${GOOGLE_PLACES_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      console.error('Google Places API error:', data);
      return NextResponse.json(
        { error: `Google Places API error: ${data.status}` },
        { status: 500 }
      );
    }

    // Calculate distances and sort by rating
    const restaurants: Restaurant[] = data.results
      .map((place: any) => {
        const distance = calculateDistance(
          parseFloat(lat),
          parseFloat(lng),
          place.geometry.location.lat,
          place.geometry.location.lng
        );

        return {
          place_id: place.place_id,
          name: place.name,
          rating: place.rating || 0,
          user_ratings_total: place.user_ratings_total || 0,
          vicinity: place.vicinity,
          geometry: place.geometry,
          photos: place.photos || [],
          types: place.types || [],
          price_level: place.price_level,
          opening_hours: place.opening_hours,
          distance: parseFloat(distance.toFixed(2))
        };
      })
      .filter((r: Restaurant) => r.rating > 0) // Filter out restaurants without ratings
      .sort((a: Restaurant, b: Restaurant) => b.rating - a.rating); // Sort by rating descending

    return NextResponse.json({
      restaurants,
      total: restaurants.length
    });

  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    );
  }
}
