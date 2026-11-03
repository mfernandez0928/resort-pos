# Lumina Resort POS

A point-of-sale system for resorts. Staff can take orders, charge them to a
guest's room, track inventory and review daily sales from a single dashboard.

**Live:** https://resort-pos.vercel.app

## Features

- Order interface for restaurant, bar and amenity items
- Unified guest billing: charge orders to a room or settle directly
- Guest profiles with stay details and running balance
- Real-time inventory levels
- Sales dashboard with charts and business insights

## Tech Stack

- React 19 + TypeScript
- Vite
- Recharts
- Lucide icons

## Getting Started

```bash
npm install
npm run dev
```

Create a `.env.local` file for the insights panel:

```
GEMINI_API_KEY=your_api_key
```

## Build

```bash
npm run build
npm run preview
```
