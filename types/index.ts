export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface Restaurant {
  place_id: string;
  name: string;
  rating: number;
  user_ratings_total: number;
  vicinity: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  photos?: Array<{
    photo_reference: string;
    height: number;
    width: number;
  }>;
  types?: string[];
  price_level?: number;
  opening_hours?: {
    open_now: boolean;
  };
  distance?: number;
}

export interface Review {
  author_name: string;
  rating: number;
  text: string;
  time: number;
  relative_time_description: string;
  profile_photo_url?: string;
}

export interface RestaurantDetails extends Restaurant {
  formatted_address: string;
  formatted_phone_number?: string;
  website?: string;
  reviews?: Review[];
  opening_hours?: {
    open_now: boolean;
    weekday_text?: string[];
  };
}

export interface DishAnalysis {
  dish: string;
  mentions: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  sampleReviews: string[];
}

export interface ReviewAnalysis {
  topDishes: DishAnalysis[];
  overallSentiment: {
    positive: number;
    neutral: number;
    negative: number;
  };
  totalReviews: number;
}
