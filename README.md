# 🌮 Taco Truck Locator

A real-time, map-based mobile app for discovering nearby taco food trucks. Customers see which trucks are online right now and navigate straight to them; vendors broadcast their live location and manage their truck's profile from their phone.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat&logo=socketdotio&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=flat)

---

## Overview

Food trucks don't operate from a fixed address — they move, and customers usually have no way to know whether a truck is nearby or currently open. **Taco Truck Locator** solves this with a live map: taco truck vendors toggle themselves online and share their GPS position in real time, and customers browse a live map of nearby trucks, view each truck's details, and get directions straight to it.

The project is a two-app monorepo:

| Folder | What it is |
|---|---|
| [`client/`](./client) | Cross-platform mobile app (iOS/Android/Web) built with **React Native + Expo** |
| [`server/`](./server) | REST + real-time API built with **Express, Prisma/PostgreSQL, and Socket.IO** |

## Key Features

**For customers**
- Live map of nearby taco trucks that are currently online, built with `react-native-maps` and the device's GPS (`expo-location`)
- Truck detail view — name, description, specialty, status, menu, photos, operating hours, and active offers
- One-tap navigation handoff to the device's maps app
- Save favorite trucks and leave ratings/reviews
- Email/password and Google OAuth sign-in via Clerk

**For vendors**
- Online/offline toggle that starts and stops broadcasting the truck's live GPS location
- Truck profile setup (name, specialty, contact info, photos)
- Menu management by category (tacos, burritos, quesadillas, sides, drinks, desserts, specials)
- Weekly operating-hours editor
- Photo gallery management (uploads via Cloudinary)
- Special offers / promotions with optional promo codes
- Dedicated vendor sign-up/login flow, separate from the customer flow

## Tech Stack

**Client** (`client/`)
- React Native 0.81 on Expo SDK 54, TypeScript
- React Navigation (native-stack) for screen routing, driven from `App.tsx`
- [Clerk](https://clerk.com) (`@clerk/clerk-expo`) for authentication, with `expo-secure-store` as the token cache
- `react-native-maps` (Google Maps provider) + `expo-location` for live location and map rendering
- `socket.io-client` for real-time truck-location updates
- `expo-image-picker` for photo uploads, `lottie-react-native` / `react-native-reanimated` / `react-native-animatable` for UI/animation
- EAS (`eas.json`) for native builds

**Server** (`server/`)
- Node.js (>=18) + TypeScript, run with `tsx` in development
- Express 4 for the REST API, `helmet` + `cors` + `morgan` for security headers, CORS, and request logging
- Prisma ORM against **PostgreSQL**
- Socket.IO for pushing real-time location/status updates to connected clients
- Clerk webhooks (verified with `svix`) to keep the database in sync with Clerk users
- Cloudinary for storing truck and menu photos
- Zod for request validation
- Deployed via Railway (`railway.json`, Nixpacks build)

## Project Structure

```
Tacos-Truck-Locator/
├── client/                      # Expo / React Native mobile app
│   ├── App.tsx                  # App root — NavigationContainer, ClerkProvider, route tree
│   ├── app/                     # Expo Router file-based route scaffold ((tabs), modal)
│   ├── src/
│   │   ├── screens/             # HomeScreen, CustomerScreen, VendorScreen, TruckDetailsScreen, ...
│   │   │   └── auth/             # Role-specific login/signup screens (customer & vendor)
│   │   ├── navigation/           # Navigator setup
│   │   ├── components/           # Shared UI components
│   │   ├── context/               # AuthContext, etc.
│   │   ├── services/              # api.ts, authService.ts, socketService.ts, truckService.ts
│   │   ├── hooks/, theme/, types/, utils/
│   ├── assets/, constants/
│   ├── app.json                  # Expo app config (permissions, Maps keys, bundle IDs)
│   └── eas.json                  # EAS Build/submit config
│
└── server/                      # Express + Socket.IO API
    ├── src/
    │   ├── index.ts               # App entry — Express app, Socket.IO server, route mounting
    │   ├── modules/
    │   │   ├── auth/               # auth.routes.ts
    │   │   ├── users/              # user.routes.ts
    │   │   ├── trucks/             # truck.routes.ts
    │   │   └── locations/          # location.routes.ts
    │   ├── socket/                 # Socket.IO connection/event handling
    │   ├── middleware/             # auth, error handling, 404
    │   ├── config/                 # database.ts (Prisma client), cloudinary.ts
    │   └── utils/
    ├── prisma/
    │   └── schema.prisma           # Data model (see below)
    └── railway.json                # Railway deployment config
```

## Data Model

Defined in [`server/prisma/schema.prisma`](./server/prisma/schema.prisma) (PostgreSQL via Prisma):

| Model | Purpose |
|---|---|
| `User` | Core account, linked to a Clerk user (`clerkId`); has a `Role` of `CUSTOMER`, `VENDOR`, or `ADMIN` |
| `Customer` | Customer profile; has favorite trucks and reviews |
| `Vendor` | Vendor profile; owns exactly one `Truck` |
| `Truck` | A food truck's profile — name, specialty, online/verified status, rating, view/navigation analytics |
| `Location` | The truck's current latitude/longitude (updated in real time) |
| `MenuItem` | Menu entries, categorized (tacos, burritos, quesadillas, sides, drinks, desserts, specials) |
| `OperatingHours` | Per-day open/close times |
| `Photo` | Truck photo gallery |
| `Offer` | Promotions/discounts, with optional promo code and expiry |
| `Review` | 1–5 star customer reviews, one per customer per truck |

## Getting Started

### Prerequisites

- Node.js >= 18 and npm
- A PostgreSQL database (local or hosted)
- Expo Go app (or an iOS/Android simulator) to run the client
- A [Clerk](https://clerk.com) application (for authentication)
- A [Cloudinary](https://cloudinary.com) account (for photo uploads)
- A Google Maps API key for iOS and Android (configured in `client/app.json`)

### 1. Clone the repository

```bash
git clone https://github.com/Hussnain-Butt/Tacos-Truck-Locator.git
cd Tacos-Truck-Locator
```

### 2. Set up the server

```bash
cd server
npm install
cp .env.example .env   # then fill in the values (see table below)

npm run db:generate    # generate the Prisma client
npm run db:push        # push the schema to your database
npm run dev            # start the API on http://localhost:3000
```

### 3. Set up the client

```bash
cd client
npm install

# create a .env file with your Clerk key:
# EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here

npx expo start
```

Then open the app in Expo Go, or press `a` / `i` / `w` to launch on Android, iOS, or web.

## Environment Variables

**`server/.env`** (see [`server/.env.example`](./server/.env.example)):

| Variable | Description |
|---|---|
| `PORT` | Port the API listens on (default `3000`) |
| `NODE_ENV` | `development` / `production` |
| `DATABASE_URL` | PostgreSQL connection string |
| `CLERK_WEBHOOK_SECRET` | Secret used to verify incoming Clerk webhooks |
| `CLIENT_URL` | Allowed origin for CORS |
| `SOCKET_CORS_ORIGIN` | Allowed origin for Socket.IO connections |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

**`client/.env`** (see [`client/CLERK_SETUP.md`](./client/CLERK_SETUP.md)):

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key for the mobile app |

## API Overview

All routes are mounted from [`server/src/index.ts`](./server/src/index.ts):

| Base path | Module | Purpose |
|---|---|---|
| `GET /health` | — | Health check (status, uptime) |
| `/api/auth` | `modules/auth` | Authentication / Clerk webhook handling |
| `/api/users` | `modules/users` | User profile endpoints |
| `/api/trucks` | `modules/trucks` | Truck profiles and related data |
| `/api/locations` | `modules/locations` | Truck location reads/updates |
| Socket.IO (`ws://<host>`) | `src/socket` | Real-time truck location & online-status broadcasts |

## Available Scripts

**Server** (`server/package.json`)

| Script | Description |
|---|---|
| `npm run dev` | Run the API in watch mode (`tsx watch src/index.ts`) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:push` | Push the Prisma schema to the database |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Run the database seed script |
| `npm run lint` | Lint the `src` folder |
| `npm test` | Run tests with Jest |

**Client** (`client/package.json`)

| Script | Description |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Build and run on Android |
| `npm run ios` | Build and run on iOS |
| `npm run web` | Run in a web browser |

## Deployment

- **Server**: configured for [Railway](https://railway.app) — see [`server/railway.json`](./server/railway.json) (Nixpacks build, `db:push` + `start` on deploy, health check on `/health`).
- **Client**: configured for [EAS Build](https://docs.expo.dev/build/introduction/) — see [`client/eas.json`](./client/eas.json).

## Contributing

Issues and pull requests are welcome. Please open an issue to discuss significant changes before submitting a PR.
