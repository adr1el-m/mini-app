# Tindahan ni Aling Nena - Sari-Sari Store Loyalty Tracker

> **Campus Mini App Challenge 2025 Submission**  
> A blockchain-powered loyalty tracking system for Filipino sari-sari stores built on Base network

[![Base Network](https://img.shields.io/badge/Base-Network-blue)](https://base.org)
[![MiniKit](https://img.shields.io/badge/MiniKit-Integration-orange)](https://docs.base.org/wallet-app/build-with-minikit/quickstart)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## 🎯 Challenge Overview

This project is submitted for the **Campus Mini App Challenge 2025**, organized by Base Philippines. The challenge aims to showcase Filipino students' and alumni's ability to build innovative Web3 applications on the Base network using MiniKit.

### 🏆 Challenge Details
- **Duration**: August 1 - August 25, 2025 (11:59 PM UTC+8)
- **Prize Pool**: P50,000 for Top 3 Campuses with most submissions
- **Requirements**: MiniKit integration IS A MUST
- **Judging**: Functionality, creativity, and usability

## 🌟 Project Concept

**"Tindahan ni Aling Nena"** reimagines the traditional Filipino sari-sari store experience through Web3 technology. Every barangay has a beloved sari-sari store — this project tokenizes the loyalty experience, bringing blockchain benefits to local Filipino businesses.

### 🏪 Why Sari-Sari Stores?
- **Cultural Relevance**: Authentic Filipino business model
- **Real-World Impact**: Practical application for local communities
- **Innovation**: Traditional business meets modern Web3 technology
- **Scalability**: Can be adopted by thousands of sari-sari stores nationwide

## ✨ Core Features

### 🛒 **Store Management**
- **Inventory Tracking**: Real-time product management with stock levels
- **Category Organization**: Food, drinks, snacks, household items
- **Search & Filter**: Easy product discovery
- **Price Management**: Dynamic pricing with peso display

### 🛍️ **Shopping Experience**
- **Smart Cart**: Quantity management with real-time calculations
- **Digital Receipts**: Onchain transaction records
- **Checkout Process**: Simulated blockchain transactions
- **Order History**: Complete purchase tracking

### ⭐ **Loyalty System**
- **Points Earning**: 1 point per peso spent (configurable)
- **Tier Progression**: Bronze → Silver → Gold → Platinum
- **Progress Tracking**: Visual progress bars to next tier
- **Rewards Analytics**: Shopping statistics and trends

### 💳 **Wallet Integration**
- **MiniKit Integration**: Seamless wallet connection
- **Multi-Wallet Support**: Compatible with popular Web3 wallets
- **Transaction Simulation**: Realistic blockchain interactions
- **Address Management**: Secure wallet address handling

## 🚀 Technical Implementation

### 🛠️ Tech Stack
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom Filipino theme
- **Blockchain**: Base Network (Ethereum L2)
- **Wallet Integration**: MiniKit + Wagmi + Viem
- **State Management**: React Context + React Query
- **Build Tool**: Vite
- **Testing**: Vitest + Testing Library
- **Linting**: ESLint + TypeScript ESLint

### 🏗️ Architecture
```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation and wallet connection
│   ├── StoreInventory.tsx # Product catalog with search/filter
│   ├── ShoppingCart.tsx   # Cart management with quantity controls
│   ├── LoyaltyDashboard.tsx # Loyalty points and analytics
│   └── ErrorBoundary.tsx   # Graceful error handling
├── lib/
│   └── minikit.tsx     # MiniKit integration and context
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## 📦 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Web3 wallet (MetaMask, WalletConnect, etc.)

### Installation
```bash
# Clone the repository
git clone https://github.com/adr1el-m/mini-app.git
cd mini-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Access the Application
Open your browser and navigate to `http://localhost:3000`

## 🎮 User Guide

### 1. **Connect Your Wallet**
- Click "Connect Wallet" button
- Approve the connection in your wallet
- View your wallet address and initial loyalty points

### 2. **Browse the Store**
- Navigate through product categories
- Use search functionality to find specific items
- View product details and stock levels
- Add items to your shopping cart

### 3. **Manage Your Cart**
- Adjust quantities using +/- buttons
- Remove items as needed
- View real-time total calculations
- See loyalty points to be earned

### 4. **Complete Purchase**
- Click "Checkout & Earn Points"
- Watch transaction simulation
- Receive confirmation with points earned
- View updated loyalty status

### 5. **Track Loyalty Progress**
- Monitor your tier progression
- View shopping statistics
- Browse purchase history
- Track points earned per transaction

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_WALLET_CONNECT_PROJECT_ID=your-project-id
VITE_BASE_RPC_URL=https://mainnet.base.org
```

### WalletConnect Setup
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project
3. Copy your Project ID
4. Add it to your environment variables

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # Run TypeScript type checking
npm run test         # Run tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Run tests with coverage
```

### Testing
The project includes comprehensive testing setup:
```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🎨 Design System

### Filipino-Inspired Theme
- **Colors**: Orange, red, and pink gradient theme
- **Typography**: System fonts with proper hierarchy
- **Components**: Reusable card and button components
- **Icons**: Lucide React icons for consistency

### Accessibility Features
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast color scheme
- Semantic HTML structure
- Focus management

## 📱 Mobile Experience

The application is designed as a mini-app for mobile integration:
- **Responsive Design**: Optimized for all screen sizes
- **Touch-Friendly**: Large buttons and touch targets
- **Fast Performance**: Efficient rendering and smooth animations
- **Offline-Ready**: Graceful handling of connection issues

## 🔒 Security & Performance

### Security Features
- Input validation and sanitization
- Error boundaries for graceful error handling
- Type-safe development with TypeScript
- Secure wallet connection handling

### Performance Optimizations
- Code splitting with dynamic imports
- Optimized bundle size
- Lazy loading of components
- Efficient state management
- Memoized calculations

## 🏆 Challenge Compliance

### ✅ Requirements Met
- **MiniKit Integration**: Complete implementation with error handling
- **Base Network**: Properly configured for Base (Ethereum L2)
- **Functionality**: Full sari-sari store with loyalty system
- **Usability**: Intuitive, responsive, and accessible design
- **Creativity**: Authentic Filipino concept with cultural relevance

### 🎯 Judging Criteria Alignment
- **Functionality**: Complete working application with all features
- **Creativity**: Unique sari-sari store concept with Filipino culture
- **Usability**: Beautiful, intuitive interface with excellent UX

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deployment Options
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: Enable in repository settings
- **IPFS**: Upload `dist/` folder to IPFS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Base Network** for the L2 infrastructure and MiniKit framework
- **Filipino sari-sari store owners** for inspiration and cultural context
- **Open source community** for the amazing development tools
- **Campus Mini App Challenge organizers** for this opportunity

## 📞 Support & Resources

### Challenge Resources
- [Base Documentation](https://docs.base.org/)
- [MiniKit Quick Start](https://docs.base.org/wallet-app/build-with-minikit/quickstart)
- [Workshop Scheduling](https://calendly.com/basepilipinas)
- [Base Demos](https://github.com/base/demos/tree/master/minikit)

### Project Support
- Create an issue in the repository
- Check the documentation
- Join community discussions

## 🎓 University Representation

**Student**: Adriel Magalona 
**University**: Polytechnic Univerity of the Philippines  
**Challenge**: Campus Mini App Challenge 2025  
**Submission Date**: August 8, 2025
**Repository**: https://github.com/adr1el-m/mini-app

---

**Built with ❤️ for the Filipino sari-sari store community and the Campus Mini App Challenge 2025**

*"Every barangay has a beloved sari-sari store — let's tokenize it!"* 