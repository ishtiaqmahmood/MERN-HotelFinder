# Hotel Booking Application

A full-stack hotel booking application built with the MERN stack (MongoDB, Express, React/Next.js, Node.js) and integrated with Stripe for payments.

## Features

- User Authentication (JWT)
- Hotel Management (Create, Read, Update, Delete)
- Search for Hotels by Location, Date, and Number of Beds
- Stripe Connect Integration for Payouts
- Responsive UI with Ant Design and Bootstrap

## Tech Stack

- **Frontend:** Next.js, Redux, Ant Design, Bootstrap, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Payment Processing:** Stripe
- **Search:** Algolia Places (for location suggestions)

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB instance (local or Atlas)
- Stripe Account (for API keys)
- Algolia Account (for API keys)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. Set up the Server:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory and add the following variables:
   ```
   DATABASE=<your-mongodb-uri>
   JWT_SECRET=<your-jwt-secret>
   STRIPE_SECRET=<your-stripe-secret>
   STRIPE_REDIRECT_URL=<your-stripe-redirect-url>
   PORT=8000
   ```

3. Set up the Client:
   ```bash
   cd ../client
   npm install --legacy-peer-deps
   ```
   Create a `.env` file in the `client` directory and add the following variables:
   ```
   REACT_APP_ALGOLIA_APP_ID=<your-algolia-app-id>
   REACT_APP_ALGOLIA_API_KEY=<your-algolia-api-key>
   ```

### Running the Application

1. Start the Server:
   ```bash
   cd server
   npm start
   ```

2. Start the Client:
   ```bash
   cd client
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## License

This project is licensed under the ISC License.
