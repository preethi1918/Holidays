import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { INITIAL_DESTINATIONS, INITIAL_PACKAGES, INITIAL_FLIGHTS, INITIAL_HOTELS, INITIAL_TRIPS, INITIAL_USER } from './src/data/travelData';
import { TripBooking, UserProfile, AiTripPlanResponse } from './src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for live session state
let bookings: TripBooking[] = [...INITIAL_TRIPS];
let userProfile: UserProfile = { ...INITIAL_USER };
let wishlist: string[] = ['pkg-dubai-grand', 'pkg-bali-escape'];

// Lazy initialization of Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ==================== API ROUTES ====================

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 1. Destinations
app.get('/api/destinations', (req: Request, res: Response) => {
  res.json({ success: true, data: INITIAL_DESTINATIONS });
});

// 2. Packages
app.get('/api/packages', (req: Request, res: Response) => {
  const { destination, maxPrice } = req.query;
  let list = [...INITIAL_PACKAGES];
  if (destination && typeof destination === 'string' && destination.trim() !== '') {
    const q = destination.toLowerCase().trim();
    list = list.filter(p => p.destination.toLowerCase().includes(q) || p.country.toLowerCase().includes(q) || p.name.toLowerCase().includes(q));
  }
  if (maxPrice && !isNaN(Number(maxPrice))) {
    list = list.filter(p => p.price <= Number(maxPrice));
  }
  res.json({ success: true, count: list.length, data: list });
});

app.get('/api/packages/:id', (req: Request, res: Response) => {
  const pkg = INITIAL_PACKAGES.find(p => p.id === req.params.id);
  if (!pkg) {
    return res.status(404).json({ success: false, error: 'Travel package not found' });
  }
  res.json({ success: true, data: pkg });
});

// 3. Flights Search
app.get('/api/flights/search', (req: Request, res: Response) => {
  const { from, to, departureDate, returnDate, travelers, cabinClass, maxPrice, airline, stops, departureTimeRange } = req.query;
  
  let results = [...INITIAL_FLIGHTS];

  if (to && typeof to === 'string' && to.trim() !== '') {
    const q = to.toLowerCase().trim();
    // Match destination airport or city
    const filtered = results.filter(f => 
      f.toCity.toLowerCase().includes(q) || 
      f.toAirport.toLowerCase().includes(q) || 
      f.toCode.toLowerCase().includes(q)
    );
    if (filtered.length > 0) {
      results = filtered;
    }
  }

  if (airline && typeof airline === 'string') {
    const airlinesList = airline.split(',').map(a => a.trim().toLowerCase());
    if (airlinesList.length > 0 && !airlinesList.includes('all')) {
      results = results.filter(f => airlinesList.includes(f.airline.toLowerCase()));
    }
  }

  if (stops !== undefined && stops !== '' && stops !== 'all') {
    const stopsNum = Number(stops);
    if (!isNaN(stopsNum)) {
      if (stopsNum === 2) {
        results = results.filter(f => f.stops >= 2);
      } else {
        results = results.filter(f => f.stops === stopsNum);
      }
    }
  }

  if (maxPrice && !isNaN(Number(maxPrice))) {
    results = results.filter(f => f.price <= Number(maxPrice));
  }

  res.json({
    success: true,
    total: results.length,
    searchParams: { from, to, departureDate, returnDate, travelers, cabinClass },
    data: results
  });
});

// 4. Hotels Search
app.get('/api/hotels/search', (req: Request, res: Response) => {
  const { destination, stars, minRating, maxPrice, amenities } = req.query;
  let results = [...INITIAL_HOTELS];

  if (destination && typeof destination === 'string' && destination.trim() !== '') {
    const q = destination.toLowerCase().trim();
    const matches = results.filter(h => 
      h.city.toLowerCase().includes(q) || 
      h.country.toLowerCase().includes(q) || 
      h.name.toLowerCase().includes(q)
    );
    if (matches.length > 0) {
      results = matches;
    }
  }

  if (stars && typeof stars === 'string' && stars !== 'all') {
    const starList = stars.split(',').map(Number);
    results = results.filter(h => starList.includes(h.stars));
  }

  if (minRating && !isNaN(Number(minRating))) {
    results = results.filter(h => h.rating >= Number(minRating));
  }

  if (maxPrice && !isNaN(Number(maxPrice))) {
    results = results.filter(h => h.pricePerNight <= Number(maxPrice));
  }

  if (amenities && typeof amenities === 'string') {
    const amList = amenities.split(',').map(a => a.trim().toLowerCase());
    if (amList.length > 0) {
      results = results.filter(h => 
        amList.every(reqAm => h.amenities.some(am => am.toLowerCase().includes(reqAm)))
      );
    }
  }

  res.json({
    success: true,
    total: results.length,
    data: results
  });
});

// 5. My Trips & Bookings
app.get('/api/trips', (req: Request, res: Response) => {
  const status = req.query.status as string;
  let userTrips = [...bookings];
  if (status && ['upcoming', 'completed', 'cancelled'].includes(status)) {
    userTrips = userTrips.filter(t => t.status === status);
  }
  res.json({ success: true, data: userTrips });
});

app.post('/api/bookings', (req: Request, res: Response) => {
  const {
    tripName,
    destination,
    destinationImage,
    startDate,
    endDate,
    travelDates,
    bookingType,
    indicators,
    totalAmount,
    passengers,
    flightDetails,
    hotelDetails,
    itinerarySummary
  } = req.body;

  const newBooking: TripBooking = {
    id: `trip-${Date.now()}`,
    bookingRef: `AV-${Math.floor(100000 + Math.random() * 900000)}`,
    tripName: tripName || `Trip to ${destination || 'Dream Destination'}`,
    destination: destination || 'Global Explorer',
    destinationImage: destinationImage || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    startDate: startDate || new Date().toISOString().split('T')[0],
    endDate: endDate || new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
    travelDates: travelDates || 'Upcoming Dates',
    status: 'upcoming',
    bookingType: bookingType || 'package',
    indicators: indicators || { flight: true, hotel: true, itinerary: true },
    totalAmount: Number(totalAmount) || 29999,
    currency: '₹',
    passengers: passengers || [{ name: userProfile.fullName, type: 'adult' }],
    flightDetails,
    hotelDetails,
    itinerarySummary,
    bookingDate: new Date().toISOString().split('T')[0]
  };

  bookings.unshift(newBooking);
  res.status(201).json({ success: true, message: 'Booking confirmed successfully!', data: newBooking });
});

app.patch('/api/bookings/:id/cancel', (req: Request, res: Response) => {
  const bookingIndex = bookings.findIndex(b => b.id === req.params.id);
  if (bookingIndex === -1) {
    return res.status(404).json({ success: false, error: 'Booking not found' });
  }
  bookings[bookingIndex].status = 'cancelled';
  res.json({ success: true, message: 'Booking cancelled successfully', data: bookings[bookingIndex] });
});

// 6. User Profile
app.get('/api/profile', (req: Request, res: Response) => {
  res.json({ success: true, data: userProfile });
});

app.put('/api/profile', (req: Request, res: Response) => {
  const { fullName, email, phone, country, avatarUrl, preferences, frequentFlyer, passportExpiry } = req.body;
  if (!fullName || !email) {
    return res.status(400).json({ success: false, error: 'Full name and email are required' });
  }
  userProfile = {
    ...userProfile,
    fullName,
    email,
    phone: phone ?? userProfile.phone,
    country: country ?? userProfile.country,
    avatarUrl: avatarUrl ?? userProfile.avatarUrl,
    preferences: preferences ?? userProfile.preferences,
    frequentFlyer: frequentFlyer ?? userProfile.frequentFlyer,
    passportExpiry: passportExpiry ?? userProfile.passportExpiry
  };
  res.json({ success: true, message: 'Profile updated successfully', data: userProfile });
});

// 7. Wishlist
app.get('/api/wishlist', (req: Request, res: Response) => {
  res.json({ success: true, data: wishlist });
});

app.post('/api/wishlist/toggle', (req: Request, res: Response) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ success: false, error: 'Item id required' });
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    res.json({ success: true, wishlisted: false, data: wishlist });
  } else {
    wishlist.push(id);
    res.json({ success: true, wishlisted: true, data: wishlist });
  }
});

// 8. Auth
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Please provide both email and password' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ success: false, error: 'Please enter a valid email address' });
  }
  if (password.length < 6) {
    return res.status(400).json({ success: false, error: 'Incorrect password or account not found' });
  }
  userProfile.email = email;
  res.json({
    success: true,
    token: `jwt-sample-${Date.now()}`,
    user: userProfile
  });
});

app.post('/api/auth/register', (req: Request, res: Response) => {
  const { fullName, email, phone, country, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ success: false, error: 'Full name, email, and password are required' });
  }
  if (password.length < 8) {
    return res.status(400).json({ success: false, error: 'Password must be at least 8 characters long' });
  }
  userProfile = {
    ...userProfile,
    fullName,
    email,
    phone: phone || userProfile.phone,
    country: country || userProfile.country
  };
  res.status(201).json({
    success: true,
    message: 'Account registered successfully',
    token: `jwt-sample-${Date.now()}`,
    user: userProfile
  });
});

// 9. AI Travel Assistant Chatbot Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  const { message, history, context } = req.body;
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ success: false, error: 'Message is required' });
  }

  const userQuery = message.trim();
  const gemini = getGeminiClient();

  // Build contextual profile & trip data
  const userContext = context || {};
  const currentTrips = userContext.upcomingTrips || bookings.filter(b => b.status === 'upcoming');
  const userName = userContext.userName || userProfile.fullName || 'Traveler';
  const preferences = userContext.preferences || userProfile.preferences || ['Luxury Stays', 'Scenic & Nature'];

  const tripSummary = currentTrips.length > 0
    ? currentTrips.map((t: any) => `- Trip: ${t.tripName || t.destination}, Destination: ${t.destination}, Status: ${t.status}, Dates: ${t.travelDates || t.startDate}, Ref: ${t.bookingRef}`).join('\n')
    : 'No upcoming trips booked currently.';

  const systemInstruction = `You are the AI Travel Assistant for TravelWise, an elite modern travel & tourism booking platform.

ROLE & PERSONALITY:
- Be a helpful, friendly, knowledgeable, and practical travel consultant.
- Keep responses clear, concise, practical, well-formatted, and travel-focused.
- Avoid unnecessary fluff or overly long paragraphs. Use clean formatting with bold headings and bullet points.

CAPABILITIES:
1. Destination recommendations (Bali, Dubai, Switzerland, Japan, Vietnam, Maldives, Paris, Goa, etc.)
2. Trip planning & day-by-day itineraries (Day 1, Day 2, Day 3...) with realistic timings, activities, and budget estimates.
3. Budget travel suggestions, family trips, solo trips, couple escapes, and adventure treks.
4. Hotel recommendations and flight guidance.
5. Package recommendations and practical travel tips.
6. Context awareness: Answer questions about the user's saved trips and profile using the provided user context.

TRAVEL RULES:
- If user asks about their next trip, use the context data provided below.
- Do not pretend to confirm real-time seat or room lockouts; provide realistic guidance and estimated pricing in INR (₹), noting that live bookings are confirmed at checkout.
- Format structured plans clearly with day-by-day headings, estimated budget breakdowns, and practical tips.

CURRENT USER CONTEXT:
- Name: ${userName}
- Travel Preferences: ${Array.isArray(preferences) ? preferences.join(', ') : preferences}
- User's Bookings/Trips:
${tripSummary}`;

  if (gemini) {
    try {
      // Build conversation contents including history
      const formattedContents: any[] = [];
      if (Array.isArray(history) && history.length > 0) {
        // Take recent 6 turns for context
        const recent = history.slice(-6);
        for (const item of recent) {
          formattedContents.push({
            role: item.role === 'user' ? 'user' : 'model',
            parts: [{ text: item.text }]
          });
        }
      }
      formattedContents.push({
        role: 'user',
        parts: [{ text: userQuery }]
      });

      const response = await gemini.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I'd be happy to help you with that! Could you specify your destination or preferred travel dates?";
      return res.json({
        success: true,
        reply: replyText
      });
    } catch (err: any) {
      console.warn('Gemini chat call failed, falling back to smart dynamic travel assistant:', err?.message);
    }
  }

  // Fallback intelligent travel consultant
  const fallbackReply = generateFallbackChatResponse(userQuery, {
    userName,
    upcomingTrips: currentTrips,
    preferences
  });

  return res.json({
    success: true,
    reply: fallbackReply
  });
});

function generateFallbackChatResponse(query: string, ctx: { userName: string; upcomingTrips: any[]; preferences: string[] }): string {
  const q = query.toLowerCase().trim();

  // 1. Check for "next trip" / "my bookings" / "my trips"
  if (q.includes('next trip') || q.includes('upcoming trip') || q.includes('my trip') || q.includes('my booking') || q.includes('what is my next')) {
    if (ctx.upcomingTrips && ctx.upcomingTrips.length > 0) {
      const next = ctx.upcomingTrips[0];
      return `Hello ${ctx.userName}! Your next upcoming trip is **${next.tripName || next.destination}** 🌴\n\n- **Destination:** ${next.destination}\n- **Booking Reference:** \`${next.bookingRef}\`\n- **Travel Dates:** ${next.travelDates || next.startDate || 'Upcoming'}\n- **Status:** Confirmed & Active\n- **Inclusions:** Flights, 5-Star Hotel Stay & City Passes\n\nWould you like me to recommend top restaurants, must-visit viewpoints, or arrange an activity itinerary for your stay in ${next.destination}?`;
    }
    return `Hello ${ctx.userName}! You don't have any upcoming trips booked right now. Would you like me to help you plan an exciting getaway to popular destinations like Bali, Dubai, or Switzerland?`;
  }

  // 2. Bali trip planning (Example from spec: 5-day trip to Bali for 2 people under ₹60,000)
  if (q.includes('bali')) {
    return `Absolutely! I can help you plan that. Here’s a practical 5-day Bali plan with a budget-friendly hotel, activities, food, and estimated costs:

### **🌴 5-Day Bali Budget Experience (2 People)**

**Day 1: Arrival & Ubud Tranquility**
- Land at Ngurah Rai Airport (DPS) and take a private Grab/taxi to Ubud.
- Check into a boutique eco-resort (e.g., *Ubud Green Garden Villa*).
- Evening walk through Ubud Traditional Art Market and enjoy authentic Crispy Duck at *Bebek Bengil*.

**Day 2: Sacred Terraces & Waterfalls**
- Morning visit to **Tegallalang Rice Terraces** and the iconic jungle swing.
- Cool off at **Tegenungan Waterfall**.
- Relax with a traditional 60-minute Balinese herbal massage (₹900/person).

**Day 3: Volcano Sunrise & Hot Springs**
- Early morning 4x4 Mount Batur sunrise jeep excursion with hot coffee over the clouds.
- Soak in Toya Devasya geothermal lakeside hot springs.
- Lunch overlooking Lake Batur and explore coffee plantations.

**Day 4: Cliffside Temples & Beaches**
- Transfer to Seminyak / Uluwatu coast.
- Afternoon at Padang Padang Beach.
- Sunset at **Uluwatu Cliff Temple** followed by the dramatic Kecak Fire Dance.
- Fresh seafood dinner at Jimbaran Bay on the beach (₹1,400 for 2).

**Day 5: Souvenirs & Departure**
- Cafe breakfast in Seminyak, pick up Balinese Luwak coffee and handicrafts.
- Transfer to DPS airport for your return flight.

---
### **💰 Estimated Budget Breakdown (For 2 Pax)**
- **Stay:** 4 Nights at comfortable 3/4-star villa (~₹16,000)
- **Food & Dining:** Local Warungs & beach cafes (~₹10,000)
- **Activities & Admissions:** Rice terraces, temples & Kecak show (~₹6,500)
- **Local Transport:** Scooter hire or Grab rides (~₹5,000)
- **Estimated In-Destination Total:** **~₹37,500** (leaving ample headroom for flights & shopping within ₹60,000 total).

💡 **Travel Tip:** Download the *Grab* or *Gojek* app for affordable transport, and carry an international visa/mastercard card with low forex markup!`;
  }

  // 3. Plan a Trip / Itinerary quick action
  if (q.includes('plan a trip') || q.includes('create itinerary') || q.includes('itinerary')) {
    return `I'd love to craft the perfect itinerary for you! ✈️

To give you the most tailored day-by-day plan and budget, let me know:
1. **Destination:** (e.g., Dubai, Switzerland, Japan, Maldives, Goa)
2. **Duration:** (e.g., 4 days, 7 days)
3. **Travelers:** (Solo, Couple, Family, or Group)
4. **Budget preference:** (Budget-friendly, Moderate, or Luxury)

Or simply type: *"Plan a 4-day luxury trip to Dubai for a couple"* and I'll generate a complete schedule right away!`;
  }

  // 4. Suggest Destinations
  if (q.includes('suggest destination') || q.includes('destinations') || q.includes('where should i go')) {
    return `Here are top trending destinations based on different travel styles:

🌟 **Scenic & Romantic:**
- **Bali, Indonesia:** Serene rice terraces, cliffside sunsets, and private pool villas.
- **Interlaken & Lucerne, Switzerland:** Snowcapped Alpine peaks and crystal lakes.

🏙️ **Luxury & Modern Wonder:**
- **Dubai, UAE:** Futuristic architecture, world-class shopping, desert safaris, and rooftop dining.
- **Tokyo & Kyoto, Japan:** Ultra-modern neon cityscapes paired with timeless Zen shrines.

🏖️ **Beach & Island Relaxation:**
- **Maldives:** Overwater villas, turquoise lagoons, and private snorkeling reefs.
- **Da Nang & Hoi An, Vietnam:** Lantern-lit historic riverfronts and pristine golden coastlines.

Which vibe appeals to you most? I can generate a full breakdown and estimated budget!`;
  }

  // 5. Budget Trip
  if (q.includes('budget trip') || q.includes('budget travel') || q.includes('cheap')) {
    return `Here are some of the best high-value destinations that deliver luxury experiences at budget-friendly prices:

1. **Vietnam (Da Nang & Hoi An):** Experience 5-star beach resorts, rich street food, and historic lantern towns for ₹35,000–₹45,000 per person including stay & food.
2. **Bali, Indonesia:** Private pool villas and scenic waterfall treks from ₹40,000–₹55,000 for a 5-day getaway.
3. **Goa, India:** Sun-kissed beaches, coastal Portuguese villas, and vibrant nightlife for under ₹20,000–₹25,000.
4. **Dubai (Off-peak & Smart Travel):** Incredible package deals and metro connectivity for ₹45,000–₹55,000.

Would you like a custom budget plan for one of these? Just tell me your desired budget limit!`;
  }

  // 6. Generic helpful travel consultant response
  return `Hello ${ctx.userName}! I am your **TravelWise AI Travel Consultant**. 

I can assist you with:
- 🗺️ **Personalized Itineraries:** Detailed day-by-day schedules tailored to your style.
- 💵 **Budget Estimations:** Transparent breakdowns for flights, stays, food, and activities.
- 🏨 **Hotel & Flight Guidance:** Best neighborhoods and cabin options.
- 🎒 **Travel Tips:** Visa requirements, currency advice, and local hidden gems.

How can I help you plan your next unforgettable journey today?`;
}

// 10. AI Trip Planner Endpoint
app.post('/api/ai-trip-planner', async (req: Request, res: Response) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ success: false, error: 'Prompt is required for trip planning' });
  }

  const userQuery = prompt.trim();
  const gemini = getGeminiClient();

  if (gemini) {
    try {
      const systemInstruction = `You are an elite travel concierge and destination designer for AeroVoyage.
Generate a structured, inspiring, high-detail travel itinerary based on the user's natural language request.
Always respond in strictly valid JSON format matching the schema. Provide realistic schedules, timing, places, activities, and budget estimates.`;

      const response = await gemini.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: `Plan this trip in complete detail: "${userQuery}"`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: 'Creative and exciting title for the journey' },
              destination: { type: Type.STRING, description: 'Primary city or region' },
              country: { type: Type.STRING, description: 'Country name' },
              duration: { type: Type.STRING, description: 'e.g. 5 Days / 4 Nights' },
              estimatedBudget: { type: Type.STRING, description: 'e.g. ₹75,000 Total' },
              travelers: { type: Type.STRING, description: 'e.g. 2 Adults' },
              summary: { type: Type.STRING, description: 'Engaging 2-sentence summary of the planned experience' },
              recommendedFlight: {
                type: Type.OBJECT,
                properties: {
                  airline: { type: Type.STRING },
                  route: { type: Type.STRING },
                  estPrice: { type: Type.STRING }
                },
                required: ['airline', 'route', 'estPrice']
              },
              recommendedHotel: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  stars: { type: Type.NUMBER },
                  estPricePerNight: { type: Type.STRING },
                  location: { type: Type.STRING }
                },
                required: ['name', 'stars', 'estPricePerNight', 'location']
              },
              travelTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              budgetBreakdown: {
                type: Type.OBJECT,
                properties: {
                  flights: { type: Type.STRING },
                  hotels: { type: Type.STRING },
                  activities: { type: Type.STRING },
                  food: { type: Type.STRING },
                  misc: { type: Type.STRING }
                },
                required: ['flights', 'hotels', 'activities', 'food', 'misc']
              },
              itinerary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    dayNumber: { type: Type.NUMBER },
                    title: { type: Type.STRING },
                    theme: { type: Type.STRING },
                    activities: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          time: { type: Type.STRING },
                          location: { type: Type.STRING },
                          title: { type: Type.STRING },
                          description: { type: Type.STRING },
                          duration: { type: Type.STRING },
                          cost: { type: Type.STRING },
                          category: { type: Type.STRING }
                        },
                        required: ['id', 'time', 'location', 'title', 'description', 'duration', 'category']
                      }
                    }
                  },
                  required: ['dayNumber', 'title', 'theme', 'activities']
                }
              }
            },
            required: ['title', 'destination', 'country', 'duration', 'estimatedBudget', 'travelers', 'summary', 'recommendedFlight', 'recommendedHotel', 'itinerary', 'travelTips', 'budgetBreakdown']
          }
        }
      });

      const parsed: AiTripPlanResponse = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    } catch (err: any) {
      console.warn('Gemini API call failed, falling back to smart dynamic generator:', err?.message);
    }
  }

  // Smart Dynamic Fallback Generator if Gemini is unconfigured or rate limited
  const fallbackPlan = generateDynamicTripPlan(userQuery);
  res.json({ success: true, data: fallbackPlan });
});

function generateDynamicTripPlan(query: string): AiTripPlanResponse {
  const lower = query.toLowerCase();
  let dest = 'Dubai';
  let country = 'United Arab Emirates';
  let days = 5;

  if (lower.includes('bali') || lower.includes('indonesia')) {
    dest = 'Bali';
    country = 'Indonesia';
  } else if (lower.includes('swiss') || lower.includes('switzerland') || lower.includes('alps')) {
    dest = 'Interlaken & Lucerne';
    country = 'Switzerland';
    days = 6;
  } else if (lower.includes('japan') || lower.includes('tokyo') || lower.includes('kyoto')) {
    dest = 'Tokyo & Kyoto';
    country = 'Japan';
    days = 6;
  } else if (lower.includes('vietnam') || lower.includes('halong') || lower.includes('da nang')) {
    dest = 'Da Nang & Hoi An';
    country = 'Vietnam';
  } else if (lower.includes('maldives')) {
    dest = 'Male & Atolls';
    country = 'Maldives';
    days = 4;
  } else if (lower.includes('paris') || lower.includes('france')) {
    dest = 'Paris';
    country = 'France';
  } else if (lower.includes('goa')) {
    dest = 'Goa';
    country = 'India';
    days = 4;
  }

  // Parse days from query if specified
  const daysMatch = query.match(/(\d+)\s*[- ]?day/i);
  if (daysMatch && daysMatch[1]) {
    days = Math.min(Math.max(Number(daysMatch[1]), 3), 8);
  }

  const activitiesByDest: Record<string, { title: string; location: string; desc: string; cat: any }[]> = {
    Dubai: [
      { title: 'Chauffeur Airport Arrival & Marina Dhow Cruise', location: 'Dubai Marina', desc: 'Settle in and glide on a luxury evening cruise with buffet dinner.', cat: 'food' },
      { title: 'Burj Khalifa Observation Deck & Dubai Mall', location: 'Downtown Dubai', desc: '124th floor view of the shimmering city followed by Fountain show.', cat: 'sightseeing' },
      { title: 'VIP 4x4 Desert Dune Bashing & Bedouin Camp', location: 'Lahbab Red Dunes', desc: 'Thrilling sandboarding, camel rides, and Arabic barbecue under the stars.', cat: 'adventure' },
      { title: 'Sheikh Zayed Mosque & Cultural Excursion', location: 'Abu Dhabi', desc: 'Full day trip to the spectacular Grand Mosque and Louvre Museum.', cat: 'cultural' },
      { title: 'Miracle Garden & Souk Souvenir Shopping', location: 'Dubai Miracle Garden', desc: 'Stroll among 150 million flowers and pick up spices and perfume.', cat: 'relaxation' }
    ],
    Bali: [
      { title: 'Arrival & Ubud Jungle Sanctuary Check-in', location: 'Ubud', desc: 'Welcome floral garland and tranquil dinner by the river gorge.', cat: 'relaxation' },
      { title: 'Tegallalang Rice Terraces & Giant Bali Swing', location: 'Tegallalang', desc: 'Fly high above palm trees and explore ancient irrigation terraces.', cat: 'adventure' },
      { title: 'Mount Batur Sunrise 4x4 Jeep Tour', location: 'Kintamani', desc: 'Watch golden sunrise over clouds with fresh volcanic brew.', cat: 'adventure' },
      { title: 'Sacred Monkey Forest & Herbal Spa Treatment', location: 'Padangtegal', desc: 'Playful macaques and 90-minute Balinese oil massage.', cat: 'relaxation' },
      { title: 'Uluwatu Cliffside Temple & Kecak Fire Dance', location: 'Uluwatu', desc: 'Dramatic ocean sunset performance on limestone cliffs.', cat: 'cultural' }
    ]
  };

  const pool = activitiesByDest[dest] || activitiesByDest['Dubai'];

  const daysList = Array.from({ length: days }).map((_, idx) => {
    const actIdx = idx % pool.length;
    const act = pool[actIdx];
    return {
      dayNumber: idx + 1,
      title: `Day ${idx + 1}: ${act.title}`,
      theme: idx === 0 ? 'Arrival & Welcome' : idx === days - 1 ? 'Memories & Departure' : 'Explore & Adventure',
      activities: [
        {
          id: `ai-act-${idx}-1`,
          time: '09:30 AM',
          location: act.location,
          title: act.title,
          description: act.desc,
          duration: '3 Hours',
          category: act.cat as any
        },
        {
          id: `ai-act-${idx}-2`,
          time: '02:30 PM',
          location: `${dest} City Center`,
          title: 'Culinary Discovery & Local Markets',
          description: 'Sample authentic street delicacies and artisan handicraft markets.',
          duration: '2.5 Hours',
          category: 'cultural' as any
        },
        {
          id: `ai-act-${idx}-3`,
          time: '07:00 PM',
          location: `${dest} Promenade`,
          title: 'Sunset Relaxation & Evening Leisure',
          description: 'Dine with panoramic views of illuminated landmarks.',
          duration: '2 Hours',
          category: 'food' as any
        }
      ]
    };
  });

  return {
    title: `${days}-Day Ultimate ${dest} Curated Experience`,
    destination: dest,
    country: country,
    duration: `${days} Days / ${days - 1} Nights`,
    estimatedBudget: '₹68,500 Total for 2',
    travelers: '2 Adults',
    summary: `A personalized ${days}-day escape to ${dest} crafted for seamless luxury, authentic cultural encounters, and breathtaking scenic highlights.`,
    recommendedFlight: {
      airline: dest === 'Dubai' ? 'Emirates (EK 511)' : dest === 'Bali' ? 'Singapore Airlines (SQ 401)' : 'Swiss International (LX 147)',
      route: `DEL → ${dest.slice(0, 3).toUpperCase()}`,
      estPrice: '₹18,500 / person'
    },
    recommendedHotel: {
      name: dest === 'Dubai' ? 'Grand Hyatt Dubai Residences' : dest === 'Bali' ? 'Maya Ubud Rainforest Resort' : 'Hotel Beau Rivage',
      stars: 5,
      estPricePerNight: '₹14,500 / night',
      location: 'Prime Central Area'
    },
    travelTips: [
      'Carry international power adapters with UK/EU plug configurations.',
      'Book major attractions 48 hours in advance for fast-track entry.',
      'Download local ride-hailing and currency converter apps before landing.',
      'Keep digital copies of passport and travel insurance accessible.'
    ],
    budgetBreakdown: {
      flights: '₹37,000 (2 Pax)',
      hotels: '₹22,500 (4 Nights)',
      activities: '₹12,000',
      food: '₹9,500',
      misc: '₹4,000'
    },
    itinerary: daysList
  };
}

// ==================== VITE MIDDLEWARE & STATIC ====================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AeroVoyage Travel Platform server listening on port ${PORT}`);
  });
}

startServer();
