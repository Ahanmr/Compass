/**
 * Helper functions for demo mode
 */

export function isDemoMode(): boolean {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  return !apiKey || apiKey === 'DEMO_MODE' || apiKey === 'your_api_key_here';
}

export function getDemoImageUrl(photoReference: string): string {
  // Map demo photo references to placeholder images
  const imageMap: Record<string, string> = {
    'demo_photo_1': 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&h=600&fit=crop',
    'demo_photo_2': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop',
    'demo_photo_3': 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
    'demo_photo_4': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
    'demo_photo_5': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop',
    'demo_photo_6': 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop'
  };

  return imageMap[photoReference] || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop';
}

export function logDemoMessage() {
  console.log('='.repeat(60));
  console.log('🎭 DEMO MODE ACTIVE');
  console.log('='.repeat(60));
  console.log('You are using demo mode with mock data.');
  console.log('To use real Google Places data:');
  console.log('1. Get an API key from Google Cloud Console');
  console.log('2. Enable Places API and Maps JavaScript API');
  console.log('3. Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local');
  console.log('4. Restart the development server');
  console.log('='.repeat(60));
}
