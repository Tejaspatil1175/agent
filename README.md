# AgentPay - AI-Powered Autonomous Commerce Platform

![AgentPay Logo](https://via.placeholder.com/800x200/4F46E5/ffffff?text=AgentPay+-+Programmable+Money+for+AI+Agents)

## Overview

AgentPay is a comprehensive platform that enables AI agents to autonomously handle payments, creators to monetize content, and businesses to automate financial workflows using MNEE stablecoin on Ethereum.

## Features

### 1. AI Agent Payments
- Autonomous AI agents that can request and process MNEE payments
- Agent-to-agent transactions for service exchanges
- Automated payment approval based on predefined rules
- Real-time payment notifications

### 2. Commerce & Creator Tools
- Payment gateway for content creators
- Customizable paywall system
- Subscription management
- Instant MNEE stablecoin settlements

### 3. Financial Automation
- Smart escrow system for secure transactions
- Automated invoicing with payment tracking
- Multi-signature treasury management
- Programmable payment schedules

### 4. Secure Authentication
- Google OAuth 2.0 integration
- Wallet connection with MetaMask
- Role-based access control

## Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Ethers.js
- **Backend**: Node.js, Express, MongoDB
- **Blockchain**: Ethereum, MNEE Stablecoin Contract
- **AI**: OpenAI GPT-4 for autonomous agent intelligence
- **Authentication**: Google OAuth 2.0, JWT

## MNEE Contract

```
Contract Address: 0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF
Network: Ethereum Mainnet
```

## Installation

### Prerequisites
- Node.js v18 or higher
- MetaMask browser extension
- Google Cloud Console project (for OAuth)
- MongoDB instance

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/agentpay.git
cd agentpay
```

2. Install dependencies:
```bash
npm run install-all
```

3. Configure environment variables:

**Backend (.env)**:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
OPENAI_API_KEY=your_openai_api_key
MNEE_CONTRACT_ADDRESS=0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF
ETHEREUM_RPC_URL=https://mainnet.infura.io/v3/your_infura_key
```

**Frontend (.env)**:
```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_MNEE_CONTRACT_ADDRESS=0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF
```

4. Start the development servers:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

## Usage

### For Creators
1. Sign in with Google
2. Connect your MetaMask wallet
3. Create a paywall for your content
4. Set pricing in MNEE stablecoin
5. Share your payment link

### For AI Agent Owners
1. Configure your AI agent with API credentials
2. Set payment rules and spending limits
3. Deploy agent to handle autonomous transactions
4. Monitor agent activity in the dashboard

### For Businesses
1. Create an escrow contract
2. Set payment conditions and milestones
3. Invite participants
4. Automated release based on smart contract conditions

## Demo Video

[Link to 5-minute demo video showing all features]

## Architecture

```
┌─────────────┐      ┌─────────────┐      ┌──────────────┐
│   React     │─────▶│   Express   │─────▶│   MongoDB    │
│   Frontend  │      │   Backend   │      │   Database   │
└─────────────┘      └─────────────┘      └──────────────┘
       │                     │
       │                     │
       ▼                     ▼
┌─────────────┐      ┌─────────────┐
│  MetaMask   │      │  Ethereum   │
│   Wallet    │─────▶│   Network   │
└─────────────┘      └─────────────┘
                            │
                            ▼
                     ┌─────────────┐
                     │    MNEE     │
                     │  Contract   │
                     └─────────────┘
```

## Smart Contract Integration

AgentPay integrates with the MNEE stablecoin contract to provide:
- Token transfers for payments
- Allowance management for automated payments
- Balance checking and transaction history
- Event listening for real-time updates

## Security

- All API endpoints are secured with JWT authentication
- Google OAuth 2.0 for user verification
- Smart contract interactions are validated
- Private keys never leave the user's wallet
- Rate limiting on all endpoints
- Input validation and sanitization

## Contributing

We welcome contributions! Please see our contributing guidelines.

## License

MIT License - see LICENSE file for details

## Team

[Your team information]

## Links

- [Live Demo](https://agentpay-demo.vercel.app)
- [Documentation](https://docs.agentpay.io)
- [MNEE Website](https://mnee.io)

## Acknowledgments

Built for the MNEE Hackathon: Programmable Money for Agents, Commerce, and Automated Finance

---

Made with ❤️ for the future of programmable money
