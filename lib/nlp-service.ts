import { Review, DishAnalysis, ReviewAnalysis } from '@/types';

// Common food-related keywords and patterns
const FOOD_KEYWORDS = [
  'pizza', 'pasta', 'burger', 'steak', 'salad', 'sandwich', 'soup', 'sushi',
  'ramen', 'noodles', 'rice', 'chicken', 'beef', 'pork', 'fish', 'salmon',
  'tuna', 'lobster', 'shrimp', 'crab', 'tacos', 'burrito', 'quesadilla',
  'enchilada', 'fajitas', 'nachos', 'wings', 'ribs', 'brisket', 'pulled pork',
  'bbq', 'curry', 'tikka', 'biryani', 'tandoori', 'pad thai', 'pho',
  'spring rolls', 'dumplings', 'dim sum', 'tempura', 'teriyaki', 'udon',
  'gyoza', 'edamame', 'miso', 'tofu', 'falafel', 'hummus', 'kebab',
  'shawarma', 'lasagna', 'ravioli', 'gnocchi', 'risotto', 'carbonara',
  'alfredo', 'marinara', 'bolognese', 'pesto', 'bruschetta', 'tiramisu',
  'cheesecake', 'brownie', 'cake', 'pie', 'ice cream', 'gelato', 'sorbet',
  'pancakes', 'waffles', 'french toast', 'omelette', 'eggs benedict',
  'avocado toast', 'bagel', 'croissant', 'muffin', 'scone', 'donut',
  'coffee', 'latte', 'cappuccino', 'espresso', 'mocha', 'tea',
  'smoothie', 'shake', 'cocktail', 'beer', 'wine', 'margarita',
  'mojito', 'martini', 'whiskey', 'bourbon', 'appetizer', 'entree',
  'dessert', 'side dish', 'main course', 'special', 'platter',
  'combo', 'meal', 'breakfast', 'brunch', 'lunch', 'dinner'
];

// Positive sentiment words
const POSITIVE_WORDS = [
  'amazing', 'excellent', 'great', 'good', 'wonderful', 'fantastic',
  'delicious', 'tasty', 'perfect', 'best', 'love', 'loved', 'favorite',
  'recommended', 'highly', 'fresh', 'authentic', 'incredible', 'outstanding',
  'superb', 'exceptional', 'phenomenal', 'yummy', 'divine', 'heavenly',
  'brilliant', 'awesome', 'terrific', 'magnificent', 'beautiful'
];

// Negative sentiment words
const NEGATIVE_WORDS = [
  'bad', 'terrible', 'awful', 'horrible', 'disgusting', 'worst',
  'disappointing', 'poor', 'mediocre', 'bland', 'tasteless', 'overpriced',
  'cold', 'soggy', 'burnt', 'undercooked', 'overcooked', 'stale',
  'rude', 'slow', 'dirty', 'gross', 'nasty', 'waste', 'avoid'
];

/**
 * Extract potential dish names from review text
 */
function extractDishes(text: string): string[] {
  const lowerText = text.toLowerCase();
  const dishes: string[] = [];

  // Extract quoted items (often dish names)
  const quotedMatches = text.match(/"([^"]+)"|'([^']+)'/g);
  if (quotedMatches) {
    quotedMatches.forEach(match => {
      const clean = match.replace(/['"]/g, '').toLowerCase();
      if (clean.split(' ').length <= 5 && FOOD_KEYWORDS.some(kw => clean.includes(kw))) {
        dishes.push(clean);
      }
    });
  }

  // Look for food keywords
  FOOD_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      // Try to extract the full phrase around the keyword
      const regex = new RegExp(`\\b([a-z]+\\s)?${keyword}(\\s[a-z]+)?\\b`, 'gi');
      const matches = text.match(regex);
      if (matches) {
        matches.forEach(match => {
          const clean = match.toLowerCase().trim();
          if (!dishes.includes(clean)) {
            dishes.push(clean);
          }
        });
      }
    }
  });

  return dishes;
}

/**
 * Calculate sentiment score for a text
 */
function analyzeSentiment(text: string): { score: number; category: 'positive' | 'neutral' | 'negative' } {
  const lowerText = text.toLowerCase();
  let score = 0;

  // Count positive words
  POSITIVE_WORDS.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'g');
    const matches = lowerText.match(regex);
    if (matches) {
      score += matches.length;
    }
  });

  // Count negative words
  NEGATIVE_WORDS.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'g');
    const matches = lowerText.match(regex);
    if (matches) {
      score -= matches.length;
    }
  });

  // Normalize score
  let category: 'positive' | 'neutral' | 'negative';
  if (score > 0) {
    category = 'positive';
  } else if (score < 0) {
    category = 'negative';
  } else {
    category = 'neutral';
  }

  return { score, category };
}

/**
 * Analyze reviews to extract top dishes and sentiment
 */
export function analyzeReviews(reviews: Review[]): ReviewAnalysis {
  const dishMentions = new Map<string, {
    count: number;
    sentimentScores: number[];
    reviews: string[];
  }>();

  let totalPositive = 0;
  let totalNeutral = 0;
  let totalNegative = 0;

  // Process each review
  reviews.forEach(review => {
    const dishes = extractDishes(review.text);
    const sentiment = analyzeSentiment(review.text);

    // Track overall sentiment
    if (sentiment.category === 'positive') totalPositive++;
    else if (sentiment.category === 'negative') totalNegative++;
    else totalNeutral++;

    // Track dish mentions
    dishes.forEach(dish => {
      if (!dishMentions.has(dish)) {
        dishMentions.set(dish, {
          count: 0,
          sentimentScores: [],
          reviews: []
        });
      }

      const data = dishMentions.get(dish)!;
      data.count++;
      data.sentimentScores.push(sentiment.score);
      if (data.reviews.length < 3) {
        data.reviews.push(review.text.substring(0, 150) + '...');
      }
    });
  });

  // Convert to array and sort by mentions
  const topDishes: DishAnalysis[] = Array.from(dishMentions.entries())
    .map(([dish, data]) => {
      const avgSentiment = data.sentimentScores.reduce((a, b) => a + b, 0) / data.sentimentScores.length;
      let sentiment: 'positive' | 'neutral' | 'negative';

      if (avgSentiment > 0.5) sentiment = 'positive';
      else if (avgSentiment < -0.5) sentiment = 'negative';
      else sentiment = 'neutral';

      return {
        dish,
        mentions: data.count,
        sentiment,
        sentimentScore: avgSentiment,
        sampleReviews: data.reviews
      };
    })
    .sort((a, b) => b.mentions - a.mentions)
    .slice(0, 10); // Top 10 dishes

  return {
    topDishes,
    overallSentiment: {
      positive: totalPositive,
      neutral: totalNeutral,
      negative: totalNegative
    },
    totalReviews: reviews.length
  };
}

/**
 * Get a text summary of the analysis
 */
export function getSummaryText(analysis: ReviewAnalysis): string {
  if (analysis.topDishes.length === 0) {
    return 'No specific dishes mentioned in reviews.';
  }

  const topDish = analysis.topDishes[0];
  const dishList = analysis.topDishes
    .slice(0, 5)
    .map(d => `${d.dish} (${d.mentions} mentions)`)
    .join(', ');

  return `Most praised: ${topDish.dish}. Popular items: ${dishList}`;
}
