# Demo Mode 🎭

The Restaurant Finder Dashboard includes a **demo mode** that allows you to explore all features without needing a Google Maps API key. This is perfect for trying out the application before setting up your own API credentials.

## How Demo Mode Works

Demo mode automatically activates when:
- No Google Maps API key is provided
- The API key is set to `DEMO_MODE`
- The API key is set to `your_api_key_here`

When in demo mode, the application uses pre-populated mock data for 6 restaurants in San Francisco, complete with:
- Realistic restaurant information (names, ratings, addresses)
- Multiple reviews per restaurant (4+ reviews each)
- High-quality placeholder images from Unsplash
- Full NLP analysis of dishes and sentiment

## Running the Demo

### Option 1: One-Click Demo Script (Easiest!)

**Linux/Mac:**
```bash
git clone <repository-url>
cd Compass
./demo.sh
```

**Windows:**
```cmd
git clone <repository-url>
cd Compass
demo.bat
```

The scripts will:
- ✓ Check for Node.js installation
- ✓ Install dependencies automatically
- ✓ Set up demo mode
- ✓ Start the development server
- ✓ Display helpful information

### Option 2: Quick Start (No Setup Required)

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Compass
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

That's it! The app will automatically run in demo mode.

### Option 3: Explicit Demo Mode

Create a `.env.local` file with:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=DEMO_MODE
```

Then run:
```bash
npm run dev
```

## Demo Features

In demo mode, you can:

### 1. Search for Restaurants
- Click "My Location" or type **"San Francisco, CA"** in the search box
- The app will display 6 demo restaurants sorted by rating

### 2. Browse Restaurant Cards
Each card shows:
- Restaurant name and cuisine type
- Star rating (4.4 to 4.8 stars)
- Number of reviews
- Distance from location
- Price level
- Open/Closed status
- High-quality food images

### 3. View Detailed Information
Click any restaurant to see:
- Full address and contact information
- Multiple restaurant photos
- Opening hours
- Website link (placeholder)
- Phone number

### 4. AI-Powered Dish Analysis
The detail panel includes:
- **Top Praised Dishes**: Automatically extracted from reviews
- **Mention Count**: How many times each dish was mentioned
- **Sentiment Analysis**: Positive/neutral/negative classification
- **Sample Reviews**: Excerpts mentioning specific dishes
- **Overall Sentiment**: Aggregated review sentiment

## Demo Restaurants

The demo includes 6 diverse restaurants:

1. **The Golden Dragon** ⭐ 4.8
   - Chinese Restaurant
   - Top dishes: Kung Pao Chicken, Dumplings, Peking Duck

2. **Mama's Italian Kitchen** ⭐ 4.7
   - Italian Restaurant
   - Top dishes: Margherita Pizza, Carbonara, Tiramisu

3. **Sushi Zen** ⭐ 4.6
   - Japanese/Sushi Restaurant
   - Top dishes: Omakase, Toro Sushi, Dragon Roll

4. **The Burger Joint** ⭐ 4.5
   - American Restaurant
   - Top dishes: Classic Cheeseburger, Sweet Potato Fries, Milkshake

5. **Tandoori Palace** ⭐ 4.5
   - Indian Restaurant
   - Top dishes: Chicken Tikka Masala, Butter Chicken, Biryani

6. **La Taqueria** ⭐ 4.4
   - Mexican Restaurant
   - Top dishes: Carne Asada Tacos, Carnitas, Super Burrito

## What's Included in Demo Data

Each demo restaurant has:
- ✅ Name, rating, and review count
- ✅ Complete address and location coordinates
- ✅ 4+ detailed reviews with realistic content
- ✅ Restaurant photos (via Unsplash)
- ✅ Opening hours and current status
- ✅ Price level indicators
- ✅ Cuisine type classification
- ✅ NLP-analyzed dish mentions
- ✅ Sentiment scoring

## Limitations of Demo Mode

- **Fixed Location**: Restaurants are always in San Francisco
- **Static Data**: Restaurant information doesn't update
- **Limited Set**: Only 6 restaurants available
- **No Real Location Services**: "My Location" button won't use your actual GPS coordinates
- **Mock Images**: Uses placeholder images instead of actual restaurant photos

## Switching to Real Data

To use real Google Places data:

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)

2. Enable these APIs:
   - Places API
   - Maps JavaScript API
   - Geocoding API

3. Create `.env.local`:
   ```env
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
   ```

4. Restart the development server:
   ```bash
   npm run dev
   ```

The app will automatically switch from demo mode to using real Google Places data!

## Demo Mode Indicators

When running in demo mode, you'll see:
- Console messages indicating "🎭 DEMO MODE ACTIVE"
- Instructions for switching to real data
- API responses include `"demo": true` flag

## Perfect For...

- 🎓 **Learning**: Understand how the app works before diving into setup
- 👀 **Evaluating**: See all features in action immediately
- 🎨 **Demos**: Show the application without API setup
- 🧪 **Testing**: Test UI changes without API rate limits
- 📚 **Documentation**: Create screenshots and tutorials

## Technical Details

Demo mode is implemented through:
- `lib/demo-data/mock-data.ts`: Mock restaurant and review data
- `lib/demo-data/demo-helpers.ts`: Helper functions for demo mode
- API routes check for demo mode and return mock data
- Components handle demo photo references
- Unsplash images for high-quality placeholders

## Need Help?

If you encounter issues with demo mode:
1. Ensure you've run `npm install`
2. Check that the development server is running
3. Try clearing your browser cache
4. Check the browser console for error messages

For questions or issues, please open an issue on GitHub.

---

**Ready to try it?** Just run `npm install && npm run dev` and start exploring! 🚀
