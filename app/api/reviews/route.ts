import { NextRequest, NextResponse } from 'next/server';
import { analyzeReviews } from '@/lib/nlp-service';
import { isDemoMode, logDemoMessage } from '@/lib/demo-data/demo-helpers';
import { MOCK_DETAILS, MOCK_REVIEWS } from '@/lib/demo-data/mock-data';

const GOOGLE_PLACES_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const placeId = searchParams.get('placeId');

    if (!placeId) {
      return NextResponse.json(
        { error: 'Place ID is required' },
        { status: 400 }
      );
    }

    // Demo mode: return mock data
    if (isDemoMode()) {
      logDemoMessage();

      const details = MOCK_DETAILS[placeId];
      const reviews = MOCK_REVIEWS[placeId] || [];

      if (!details) {
        return NextResponse.json(
          { error: 'Restaurant not found in demo data' },
          { status: 404 }
        );
      }

      // Analyze reviews using NLP
      let analysis = null;
      if (reviews.length > 0) {
        analysis = analyzeReviews(reviews);
      }

      return NextResponse.json({
        details: {
          name: details.name,
          rating: details.rating,
          user_ratings_total: details.user_ratings_total,
          formatted_address: details.formatted_address,
          formatted_phone_number: details.formatted_phone_number,
          website: details.website,
          opening_hours: details.opening_hours,
          photos: details.photos || [],
          types: details.types || [],
          price_level: details.price_level
        },
        reviews,
        analysis,
        demo: true
      });
    }

    if (!GOOGLE_PLACES_API_KEY) {
      return NextResponse.json(
        { error: 'Google Places API key not configured' },
        { status: 500 }
      );
    }

    // Fetch place details including reviews
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,formatted_address,formatted_phone_number,website,opening_hours,photos,reviews,user_ratings_total,price_level,types&key=${GOOGLE_PLACES_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK') {
      console.error('Google Places API error:', data);
      return NextResponse.json(
        { error: `Google Places API error: ${data.status}` },
        { status: 500 }
      );
    }

    const place = data.result;
    const reviews = place.reviews || [];

    // Analyze reviews using NLP
    let analysis = null;
    if (reviews.length > 0) {
      analysis = analyzeReviews(reviews);
    }

    return NextResponse.json({
      details: {
        name: place.name,
        rating: place.rating,
        user_ratings_total: place.user_ratings_total,
        formatted_address: place.formatted_address,
        formatted_phone_number: place.formatted_phone_number,
        website: place.website,
        opening_hours: place.opening_hours,
        photos: place.photos || [],
        types: place.types || [],
        price_level: place.price_level
      },
      reviews,
      analysis
    });

  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}
