# Moving Communities - Product Requirements Document

## Overview

Moving Communities is a GrabHitch-style ride-matching web app for Marine Parade community members who need wheelchair and non-ambulant transportation. It connects family members (who request trips on behalf of mobility-impaired loved ones) with volunteer drivers.

**Scope**: Proof of Concept (PoC) -- demonstrate the core ride-matching flow only
**Tech**: React 15 frontend, mocked backend (no real API server), no authentication
**Platform**: Mobile-first responsive web app
**Goal**: Validate the UX of connecting family members who need wheelchair/non-ambulant transport with volunteer drivers

---

## User Roles

| Role | Description | Entry Point |
|------|-------------|-------------|
| **Family Member** | Requests trips for mobility-impaired family members | `/family` route |
| **Driver** | Browses and accepts available trip requests | `/driver` route |

No login or authentication. Users self-select their role by navigating to the appropriate route.

---

## Family Member Flow

1. **Create Trip Request** (single-page form)
   - Select mobility type: `Ambulant` | `Walking-Assisted` | `Wheelchair`
   - Enter pickup location (free text input)
   - Enter dropoff location (free text input)
   - Select date (date picker)
   - Select time (time picker)
   - See estimated cost (calculated on the fly from mocked distance)
   - Submit button -> adds trip to shared state, redirects to My Requests

2. **View My Requests** (list view, default landing after submit)
   - List of all submitted trip requests, newest first
   - Each card shows: mobility type, pickup, dropoff, date/time, estimated cost, status badge

---

## Driver Flow

1. **Browse Available Trips** (list view, default landing for drivers)
   - List of all trip requests with status `Pending`
   - Each card shows: mobility type, pickup, dropoff, date/time, estimated cost
   - "Accept" button on each card

2. **Accept a Trip**
   - Tap "Accept" -> trip status changes to `Accepted`, trip moves to My Trips
   - No confirmation dialog needed for PoC

3. **View My Accepted Trips** (list view)
   - List of trips the driver has accepted
   - Each card shows: mobility type, pickup, dropoff, date/time, estimated cost, status badge
   - "Mark Complete" button on accepted trips -> changes status to `Completed`

---

## Trip States

```
Pending  -->  Accepted  -->  Completed
```

| State | Meaning |
|-------|---------|
| `Pending` | Trip requested by family member, awaiting a driver |
| `Accepted` | Driver has accepted the trip |
| `Completed` | Trip has been fulfilled (driver marks complete) |

---

## Cost Calculation (Mocked)

Since this is a PoC with no real mapping API, distance is faked from the location strings.

```
mockedDistance = hash(pickup + dropoff) % 18 + 2   // deterministic 2-20 km
estimatedCost = 3.50 + (mockedDistance * 0.50)      // yields $4.50 - $13.50
```

The hash must be deterministic so the same pickup/dropoff pair always produces the same estimate.

---

## Data Model

### Trip Object

```json
{
  "id": "string (UUID)",
  "mobilityType": "ambulant | walking-assisted | wheelchair",
  "pickupLocation": "string",
  "dropoffLocation": "string",
  "date": "string (YYYY-MM-DD)",
  "time": "string (HH:mm)",
  "estimatedCost": "number",
  "distanceKm": "number",
  "status": "pending | accepted | completed",
  "driverId": "string | null",
  "createdAt": "string (ISO 8601)"
}
```

All data is stored in-memory using React context (shared across all routes in the same browser session). No persistence across page refreshes. Since there is no backend, a single browser session acts as both family member and driver -- the user switches roles by navigating between `/family` and `/driver`.

---

## Out of Scope

- Authentication / user accounts
- Real payment processing
- Real-time GPS tracking
- In-app chat or messaging
- Push notifications
- Admin panel
- Persistent backend or database
- Real distance/routing calculation (Google Maps API etc.)
- Driver ratings or reviews
- Trip cancellation flow
- Multi-language support

---

## Page Structure

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Role selector: two large buttons -- "I need a ride" -> `/family`, "I can drive" -> `/driver` |
| `/family` | Family Home | Tab or toggle between "New Request" form and "My Requests" list |
| `/driver` | Driver Home | Tab or toggle between "Available Trips" list and "My Trips" list |

All navigation uses React Router (or simple hash routing compatible with React 15). No nested routes needed.

---

## UI/UX Notes

- **Mobile-first**: Design for 375px viewport, scale up
- **Two entry points**: Landing page or direct routes (`/family`, `/driver`)
- **Clean and simple**: Large tap targets, clear typography, minimal UI chrome
- **Mobility type indicators**: Use distinct colors or icons for Ambulant / Walking-Assisted / Wheelchair
- **Status badges**: Visual indicators for Pending (yellow), Accepted (blue), Completed (green)
- **No modals for core flows**: Use full-page views for trip creation and details
- **Accessible**: Proper contrast ratios, semantic HTML, ARIA labels where needed
