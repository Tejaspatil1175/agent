# Setup Guide - AgentPay

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas account)
- MetaMask browser extension
- Git

## Step 1: Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure OAuth consent screen if not done already
6. Select "Web application" as application type
7. Add authorized JavaScript origins:
   - `http://localhost:5173`
   - `http://localhost:5000`
8. Add authorized redirect URIs:
   - `http://localhost:5173`
9. Save and copy your Client ID and Client Secret

## Step 2: MongoDB Setup

### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   mongod
   ```
3. Your connection string will be: `mongodb://localhost:27017/agentpay`

### Option B: MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string

## Step 3: Ethereum & MNEE Setup

1. Install [MetaMask](https://metamask.io/) browser extension
2. Create or import a wallet
3. Get some ETH for gas fees (use testnet faucets for testing)
4. Add MNEE token to MetaMask:
   - Contract Address: `0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF`
   - Symbol: MNEE
   - Decimals: 18

### For Testing (Recommended):
Consider using Ethereum testnets like Goerli or Sepolia for development.

## Step 4: Get Infura API Key

1. Go to [Infura](https://infura.io/)
2. Sign up for a free account
3. Create a new project
4. Copy your project ID
5. Your RPC URL will be: `https://mainnet.infura.io/v3/YOUR_PROJECT_ID`

## Step 5: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd agentpay

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

## Step 6: Configure Environment Variables

### Backend Configuration
Create `backend/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key_min_32_chars
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
MNEE_CONTRACT_ADDRESS=0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF
ETHEREUM_RPC_URL=https://mainnet.infura.io/v3/your_infura_project_id
NODE_ENV=development
```

### Frontend Configuration
Create `frontend/.env` file:

```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_MNEE_CONTRACT_ADDRESS=0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF
VITE_ETHEREUM_NETWORK=mainnet
```

## Step 7: Start the Application

Open two terminal windows:

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

The backend should start on `http://localhost:5000`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

The frontend should start on `http://localhost:5173`

## Step 8: Test the Application

1. Open your browser and navigate to `http://localhost:5173`
2. Click "Sign in with Google"
3. Connect your MetaMask wallet
4. Start exploring the features!

## Common Issues

### Issue: "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access in MongoDB Atlas

### Issue: "Google OAuth not working"
- Verify Client ID is correct in both backend and frontend `.env` files
- Check authorized origins in Google Cloud Console
- Clear browser cache and cookies

### Issue: "MetaMask not detected"
- Install MetaMask extension
- Refresh the page after installation
- Check console for errors

### Issue: "Transaction failing"
- Ensure you have ETH for gas fees
- Verify you're on the correct network
- Check MNEE token balance

## Production Deployment

For production deployment:

1. Use environment-specific `.env` files
2. Set `NODE_ENV=production`
3. Use HTTPS for all endpoints
4. Update Google OAuth authorized origins with production URLs
5. Use a production-grade database
6. Implement proper security measures
7. Set up monitoring and logging

## Support

If you encounter issues:
1. Check the console logs (browser and terminal)
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Make sure MongoDB and backend are running

## Next Steps

1. Explore the dashboard
2. Create your first paywall
3. Deploy an AI agent
4. Set up an escrow contract
5. Generate invoices

Happy building! 🚀
