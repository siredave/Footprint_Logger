# Footprint Logger Platform

## Running the Application

### 1. Prerequisites
- **Node.js** (v16+)
- **MongoDB** running locally on port `27017` (or change the `MONGODB_URI` in `server/.env` to an Atlas Cluster URI).

### 2. Start the Backend Server
```powershell
cd server
npm start
```
The server will run on `http://localhost:5000`. Ensure you see "Connected to MongoDB" in the console.

### 3. Start the Frontend Client
Open a new terminal window:
```powershell
cd client
npm run dev
```
The Vite React app will run on `http://localhost:5173/`. 

Navigate there to see the premium "Living Ledger" interface, create an account, log some activities, and view your personalized carbon insights dashboard!
