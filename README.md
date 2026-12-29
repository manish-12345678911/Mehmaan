# Mehmaan

Mehmaan is a web app for browsing and managing vacation-stay listings. Visitors can view listing details and map locations, while registered users can create listings and leave reviews.

## Features

- Browse listings with photos, prices, descriptions, and location details
- Create, edit, and delete listings, with ownership checks
- Sign up, log in, and log out
- Add and delete reviews with 1–5 star ratings
- Upload listing images with Cloudinary
- View listing locations on a Leaflet map using OpenStreetMap
- Validate listing and review input and display flash messages

## Built with

Node.js, Express, MongoDB, Mongoose, EJS, Passport, and `express-session`.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with your MongoDB and Cloudinary credentials:

   ```env
   ATLAS_DB_URL=your-mongodb-connection-string
   SESSION_SECRET=your-long-random-secret
   CLOUD_NAME=your-cloudinary-cloud-name
   CLOUD_API_KEY=your-cloudinary-api-key
   CLOUD_API_SECRET=your-cloudinary-api-secret
   ```

3. Start the server:

   ```bash
   node server.js
   ```

4. Open [http://localhost:3000](http://localhost:3000).

Do not commit `.env`; it contains private credentials.
