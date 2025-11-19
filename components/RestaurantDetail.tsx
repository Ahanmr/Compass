'use client';

import { useEffect, useState } from 'react';
import { RestaurantDetails, Review, ReviewAnalysis } from '@/types';
import { X, Star, Phone, Globe, MapPin, Clock, Loader2, ThumbsUp, ThumbsDown, Minus, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { getDemoImageUrl } from '@/lib/demo-data/demo-helpers';

interface RestaurantDetailProps {
  placeId: string;
  onClose: () => void;
}

export default function RestaurantDetail({ placeId, onClose }: RestaurantDetailProps) {
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState<RestaurantDetails | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [analysis, setAnalysis] = useState<ReviewAnalysis | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/reviews?placeId=${placeId}`);
        const data = await response.json();

        if (data.error) {
          console.error('Error:', data.error);
          return;
        }

        setDetails(data.details);
        setReviews(data.reviews || []);
        setAnalysis(data.analysis);
      } catch (error) {
        console.error('Error fetching restaurant details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [placeId]);

  const getPhotoUrl = (photoReference: string, maxWidth: number = 800) => {
    // Check if it's a demo photo reference
    if (photoReference.startsWith('demo_')) {
      return getDemoImageUrl(photoReference);
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photo_reference=${photoReference}&key=${apiKey}`;
  };

  const getSentimentIcon = (sentiment: 'positive' | 'neutral' | 'negative') => {
    switch (sentiment) {
      case 'positive':
        return <ThumbsUp className="h-4 w-4 text-green-600" />;
      case 'negative':
        return <ThumbsDown className="h-4 w-4 text-red-600" />;
      default:
        return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: 'positive' | 'neutral' | 'negative') => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'negative':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b">
          <div className="flex-1">
            {loading ? (
              <div className="h-8 w-64 bg-gray-200 animate-pulse rounded" />
            ) : (
              <>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{details?.name}</h2>
                {details?.rating && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg font-semibold">{details.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-gray-600">({details.user_ratings_total} reviews)</span>
                  </div>
                )}
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
            </div>
          ) : (
            <div className="p-6 space-y-6">
              {/* Photos */}
              {details?.photos && details.photos.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {details.photos.slice(0, 2).map((photo, idx) => (
                    <div key={idx} className="relative h-48 rounded-lg overflow-hidden">
                      <Image
                        src={getPhotoUrl(photo.photo_reference)}
                        alt={`${details.name} photo ${idx + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Contact Info */}
              <div className="grid md:grid-cols-2 gap-4">
                {details?.formatted_address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-gray-600">Address</p>
                      <p className="text-gray-900">{details.formatted_address}</p>
                    </div>
                  </div>
                )}

                {details?.formatted_phone_number && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-gray-600">Phone</p>
                      <p className="text-gray-900">{details.formatted_phone_number}</p>
                    </div>
                  </div>
                )}

                {details?.website && (
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-gray-600">Website</p>
                      <a
                        href={details.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Visit Website
                      </a>
                    </div>
                  </div>
                )}

                {details?.opening_hours?.open_now !== undefined && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-gray-600">Status</p>
                      <p className={details.opening_hours.open_now ? 'text-green-600' : 'text-red-600'}>
                        {details.opening_hours.open_now ? 'Open Now' : 'Closed'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* NLP Analysis - Top Dishes */}
              {analysis && analysis.topDishes.length > 0 && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-bold text-gray-900">Most Praised Dishes</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    {analysis.topDishes.slice(0, 6).map((dish, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border ${getSentimentColor(dish.sentiment)}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold capitalize flex-1">{dish.dish}</h4>
                          <div className="flex items-center gap-2">
                            {getSentimentIcon(dish.sentiment)}
                            <span className="text-sm font-medium">{dish.mentions}x</span>
                          </div>
                        </div>
                        {dish.sampleReviews.length > 0 && (
                          <p className="text-xs mt-2 line-clamp-2 opacity-75">
                            "{dish.sampleReviews[0]}"
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Sentiment Overview */}
                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <h4 className="font-semibold mb-2 text-sm text-gray-700">Overall Sentiment</h4>
                    <div className="flex gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4 text-green-600" />
                        <span>Positive: {analysis.overallSentiment.positive}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Minus className="h-4 w-4 text-gray-600" />
                        <span>Neutral: {analysis.overallSentiment.neutral}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ThumbsDown className="h-4 w-4 text-red-600" />
                        <span>Negative: {analysis.overallSentiment.negative}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Reviews */}
              {reviews.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Reviews</h3>
                  <div className="space-y-4">
                    {reviews.slice(0, 5).map((review, idx) => (
                      <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
                        <div className="flex items-start gap-4">
                          {review.profile_photo_url && (
                            <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                              <Image
                                src={review.profile_photo_url}
                                alt={review.author_name}
                                fill
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-gray-900">{review.author_name}</h4>
                              <span className="text-sm text-gray-500">{review.relative_time_description}</span>
                            </div>
                            <div className="flex items-center gap-1 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-gray-700 text-sm">{review.text}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
