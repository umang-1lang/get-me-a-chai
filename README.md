# Get Me A Chai ☕

A platform where anyone can support their favourite creator for the price of a chai.

**Live demo:** https://get-me-a-chai-puce-gamma.vercel.app

## Features

- Support creators with payments through Razorpay
- Dashboard for creators to save their profile and Razorpay details
- “Learn about us” video section on the home page

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Database | MongoDB |
| Payments | Razorpay |
| Fonts | Geist via `next/font` |
| Hosting | Vercel |

## Architecture

```mermaid
flowchart LR
    U[User's browser] --> N[Next.js app on Vercel]
    N --> D[(MongoDB: chai)]
    N --> R[Razorpay API]
    U --> C[Razorpay Checkout]
    C --> R
```

## Creator Setup Flow

```mermaid
flowchart TD
    A[Creator opens dashboard] --> B[Fills in profile and Razorpay details]
    B --> C[Submits form]
    C --> E[(Saved in users collection)]
```

## Payment Flow

```mermaid
sequenceDiagram
    participant S as Supporter
    participant A as Next.js server
    participant D as MongoDB
    participant R as Razorpay
    S->>A: Enter amount and pay
    A->>D: Get creator's Razorpay keys
    A->>R: Create order
    R-->>A: Order ID
    A-->>S: Order ID
    S->>R: Pay in Checkout
    R-->>S: Payment ID and signature
    S->>A: Send for verification
    A->>A: Verify signature
    A-->>S: Success or failure
```

## Database

| Database | Collection | Stores |
|---|---|---|
| `chai` | `users` | Creator details, Razorpay ID and secret |

## Run Locally

```bash
git clone https://github.com/umang-1lang/get-me-a-chai.git
cd get-me-a-chai
npm install
npm run dev
```

Add your MongoDB connection string and other keys to `.env.local`, then open http://localhost:3000.

## Security

- Keep `.env.local` out of Git.
- Never send a creator's Razorpay secret to the browser.

## Author

[Umang Ranjan](https://github.com/umang-1lang)
