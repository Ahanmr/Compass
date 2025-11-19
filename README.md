# Restaurant Finder Dashboard 🍽️

A modern, full-stack web application that helps users discover top-rated restaurants near any location with AI-powered review insights. Built with Next.js, TypeScript, Tailwind CSS, and Google Places API.

## 🎭 Try the Demo!

**No API key needed!** Run the app immediately with pre-loaded demo data:

```bash
npm install && npm run dev
```

The app automatically runs in demo mode with 6 restaurants in San Francisco, complete with reviews and AI-powered dish analysis. See [DEMO.md](DEMO.md) for details.

## Features ✨

- **Location-Based Search**: Enter any address or use your current location to find nearby restaurants
- **Smart Sorting**: Restaurants automatically sorted by Google ratings
- **Comprehensive Details**: View ratings, review counts, distance, address, cuisine type, and photos
- **AI-Powered Review Analysis**: NLP-based extraction of most frequently praised dishes from reviews
- **Sentiment Analysis**: Understand overall sentiment and dish-specific feedback
- **Real-Time Updates**: Dashboard updates dynamically based on user input
- **Responsive Design**: Beautiful UI that works on desktop and mobile devices
- **Production-Ready**: Clean, maintainable code with TypeScript type safety

## Tech Stack 🛠️

### Frontend
- **Next.js 14** (App Router)
- **React 18** with Hooks
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Google Maps JavaScript API** for location autocomplete

### Backend
- **Next.js API Routes** (serverless functions)
- **Google Places API** for restaurant data and reviews
- **Custom NLP Service** for dish extraction and sentiment analysis

## Prerequisites 📋

### For Demo Mode (Recommended for First-Time Users)
- Node.js 18+ and npm only

### For Production Use with Real Data
- Node.js 18+ and npm
- Google Cloud Platform account
- Google Maps API Key with the following APIs enabled:
  - Maps JavaScript API
  - Places API
  - Geocoding API

## Getting Started 🚀

### Quick Start (Demo Mode)

Try the app instantly without any API setup:

```bash
git clone <repository-url>
cd Compass
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and explore the demo with 6 restaurants!

For more details, see [DEMO.md](DEMO.md).

### Production Setup (Real Google Places Data)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Compass
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create an API key:
   - Go to "Credentials"
   - Click "Create Credentials" → "API Key"
   - (Recommended) Restrict the API key to your domain and the required APIs

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Google Maps API key:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage 📱

1. **Search for a Location**:
   - Type an address in the search bar, or
   - Click "My Location" to use your current location

2. **Browse Restaurants**:
   - View restaurants sorted by rating
   - See key information: rating, reviews, distance, cuisine type
   - View restaurant photos

3. **View Details**:
   - Click any restaurant card to see detailed information
   - Explore AI-analyzed "Most Praised Dishes"
   - Read customer reviews
   - View sentiment analysis

## Project Structure 📁

```
Compass/
├── app/
│   ├── api/
│   │   ├── restaurants/      # API route for fetching nearby restaurants
│   │   └── reviews/          # API route for reviews and details
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main dashboard page
├── components/
│   ├── LocationInput.tsx     # Location search with autocomplete
│   ├── RestaurantCard.tsx    # Restaurant card component
│   └── RestaurantDetail.tsx  # Restaurant detail modal
├── lib/
│   └── nlp-service.ts        # NLP service for dish extraction
├── types/
│   └── index.ts              # TypeScript type definitions
└── public/                   # Static assets
```

## API Endpoints 🔌

### GET /api/restaurants

Fetch nearby restaurants based on location.

**Query Parameters**:
- `lat` (required): Latitude
- `lng` (required): Longitude
- `radius` (optional): Search radius in meters (default: 5000)

**Response**:
```json
{
  "restaurants": [...],
  "total": 25
}
```

### GET /api/reviews

Fetch restaurant details, reviews, and NLP analysis.

**Query Parameters**:
- `placeId` (required): Google Place ID

**Response**:
```json
{
  "details": {...},
  "reviews": [...],
  "analysis": {
    "topDishes": [...],
    "overallSentiment": {...}
  }
}
```

## NLP Features 🤖

The application includes a custom NLP service that:

1. **Extracts Dish Names**: Identifies food items mentioned in reviews using:
   - Pattern matching for quoted items
   - Keyword detection from a comprehensive food database
   - Context-aware phrase extraction

2. **Sentiment Analysis**: Analyzes review sentiment using:
   - Positive/negative word counting
   - Weighted scoring system
   - Dish-specific sentiment calculation

3. **Aggregation**: Combines insights across all reviews:
   - Ranks dishes by mention frequency
   - Calculates average sentiment per dish
   - Provides sample reviews for context

## Building for Production 🏗️

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## Environment Variables 🔐

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps API key | Yes |

## Browser Support 🌐

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting 🔧

### API Key Issues

If you see "Google Places API key not configured":
- Ensure `.env.local` exists with your API key
- Restart the development server after adding the API key

### No Restaurants Found

- Try increasing the search radius
- Ensure the location is valid
- Check that Places API is enabled in Google Cloud Console

### CORS Errors

- API routes are configured to run on the same domain
- If deploying, ensure environment variables are set in your hosting platform

## Performance Optimization 🚄

- Images are lazy-loaded using Next.js Image component
- API responses are cached where appropriate
- Component-level code splitting
- Optimized bundle size with tree shaking

## Security Best Practices 🔒

- API key restricted to specific APIs and domains (recommended)
- Environment variables kept secure
- No sensitive data exposed to client
- Input validation on API routes

## Future Enhancements 💡

- [ ] User authentication and favorites
- [ ] Advanced filtering (cuisine type, price range, open now)
- [ ] Map view integration
- [ ] Restaurant comparison feature
- [ ] More sophisticated NLP with machine learning models
- [ ] Multi-language support
- [ ] Dark mode

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

## License 📄

This project is open source and available under the MIT License.

## Support 💬

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Google Places API
