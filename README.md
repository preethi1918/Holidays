# ✈️ Holidays – AI-Powered Travel Booking Platform

**Plan Your Journey. Discover New Destinations. Travel Smarter.**

Holidays (AeroVoyage) is an AI-powered travel booking platform designed to simplify the travel planning experience. It allows users to explore destinations, search for flights, discover hotels, browse travel packages, and generate personalized travel itineraries using AI.

The platform brings multiple travel planning features together in one place, helping users organize their journeys through an intuitive and interactive interface.

---

## 🌍 Project Overview

Planning a trip often involves searching across multiple platforms for flights, hotels, destinations, and travel packages.

Holidays aims to simplify this process by providing a centralized travel management platform with AI-powered trip planning capabilities.

Users can explore travel destinations, compare available options, manage bookings, save favorite packages, and receive personalized travel recommendations.

## ✨ Key Features

### 1. Explore Destinations
- Discover popular domestic and international destinations.
- View destination information, images, ratings, and starting prices.
- Explore recommended travel experiences.
- Browse available travel packages.

### 2. Flight Booking
- Search flights based on departure and destination cities.
- View airline information and flight schedules.
- Explore ticket prices, flight duration, and available stops.
- Filter flight results based on preferences.
- Continue to the booking process.

### 3. Hotel Reservations
- Discover hotels across different destinations.
- View hotel ratings, amenities, and room information.
- Filter hotels based on price, ratings, and facilities.
- Explore accommodation options.

### 4. Travel Packages
- Browse curated travel packages.
- Explore package descriptions, highlights, and pricing.
- View day-by-day travel itineraries.
- Save packages to your wishlist.
- Book your preferred travel package.

### 5. AI-Powered Trip Planner
- Generate personalized travel itineraries using Google Gemini.
- Enter travel preferences using natural language.
- Receive destination recommendations.
- Generate estimated travel budgets.
- View recommended flights and hotels.
- Explore day-by-day activity schedules and travel tips.
- Reserve AI-generated travel plans.

### 6. AI Travel Assistant
- Interactive AI chatbot for travel-related assistance.
- Get destination suggestions and travel recommendations.
- Ask questions about travel budgets and itineraries.
- Receive helpful travel planning guidance.

### 7. Booking Management
- View upcoming and completed trips.
- Track booking information and references.
- View booking details.
- Cancel existing bookings.
- Manage travel reservations.

### 8. User Profile Management
- User registration and login interface.
- Manage personal information.
- Update travel preferences.
- Maintain traveler profile details.

### 9. Wishlist
- Save favorite travel packages.
- Add or remove destinations and packages from your wishlist.
- Access saved travel options through the wishlist drawer.

### 10. Booking Checkout
- Multi-step booking interface.
- Enter traveler information.
- Select optional travel add-ons.
- Choose a payment method in the checkout interface.
- View booking confirmation details.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Database / Authentication | Supabase |
| Animations | Motion |
| Icons | Lucide React |
| Local Storage | Browser Local Storage |
| Package Manager | npm / Bun |

---

## 🏗️ Project Architecture

The application follows a component-based architecture with separate frontend pages, reusable components, API services, data models, and backend logic.

```text
Holidays/
│
├── src/
│   ├── components/
│   │   ├── Navbar
│   │   ├── Footer
│   │   ├── AuthModal
│   │   ├── BookingModal
│   │   ├── AiChatbot
│   │   ├── WishlistDrawer
│   │   └── Toast
│   │
│   ├── pages/
│   │   ├── HomePage
│   │   ├── FlightSearchPage
│   │   ├── HotelSearchPage
│   │   ├── PackageDetailsPage
│   │   ├── ItineraryPage
│   │   ├── MyTripsPage
│   │   ├── ProfilePage
│   │   └── AiPlannerPage
│   │
│   ├── services/
│   │   ├── api.ts
│   │   └── supabase.ts
│   │
│   ├── data/
│   │   └── travelData.ts
│   │
│   ├── types/
│   │
│   └── App.tsx
│
├── server.ts
├── supabase_schema.sql
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- A code editor such as VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/preethi1918/Holidays.git
```

### Step 2: Navigate to the Project

```bash
cd Holidays
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory.

Use `.env.example` as the reference.

```env
GEMINI_API_KEY=your_gemini_api_key

APP_URL=http://localhost:3000

VITE_SUPABASE_URL=your_supabase_project_url

VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Environment Configuration:**

- `GEMINI_API_KEY` – Enables Google Gemini AI-powered trip planning and chatbot responses.
- `APP_URL` – Application hosting URL.
- `VITE_SUPABASE_URL` – Supabase project URL.
- `VITE_SUPABASE_ANON_KEY` – Supabase public anonymous key.

AI and Supabase integrations require valid credentials. The application also includes local fallback functionality for development.

### Step 5: Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🗄️ Database

The project includes a Supabase SQL schema designed to support travel management functionality.

The schema defines tables for:

- User profiles
- Destinations
- Travel packages
- Package itineraries
- Flights
- Hotels
- Hotel rooms
- Bookings
- Booking items
- Custom itineraries
- Itinerary activities
- Wishlists

The application supports Supabase authentication and profile integration when valid Supabase credentials are configured. Its current API also includes local and in-memory fallback data.

To configure the database, execute the SQL statements from `supabase_schema.sql` in your Supabase SQL Editor.

---

## 🤖 AI Integration

Google Gemini is integrated into the application to provide intelligent travel planning capabilities.

The AI trip planner accepts natural-language prompts and generates structured travel plans containing:

- Destination information
- Trip duration
- Estimated budget
- Recommended flight
- Recommended hotel
- Day-by-day itinerary
- Travel tips
- Budget breakdown

A fallback itinerary generator is also included when the Gemini API is unavailable or not configured.

---

## 🔐 Security and Configuration

- Keep API keys and private credentials outside the source code.
- Store environment variables in `.env`.
- Never commit your actual `.env` file to GitHub.
- Use the public Supabase anonymous key only with appropriate database Row Level Security policies.
- Configure production authentication and authorization before handling real user data.

**Important:** The current booking checkout provides a payment-method selection interface, but a live payment gateway integration is not included in the inspected implementation. Booking data also uses local or in-memory fallback storage unless the relevant persistent integrations are configured.

---

## 🚀 Future Enhancements

- Integration with real-time flight booking APIs.
- Live hotel availability and reservation services.
- Secure payment gateway integration.
- Real-time booking notifications.
- Interactive maps and destination navigation.
- Advanced travel recommendation algorithms.
- Multi-language support.
- Mobile application integration.

---

## 🎯 Project Objectives

- Simplify the travel planning and booking experience.
- Combine multiple travel services into one platform.
- Use generative AI to create personalized travel itineraries.
- Provide an intuitive interface for managing trips and reservations.
- Demonstrate full-stack web development and AI integration.

---

## 👩‍💻 Developer

**Preethi R**

B.Tech – Artificial Intelligence and Data Science

GitHub: [@preethi1918](https://github.com/preethi1918)

---

## 📄 License

This project is developed for educational and portfolio purposes.
