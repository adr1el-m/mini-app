# Tindahan ni Aling Nena - Sari-Sari Store Loyalty Tracker

A modern, blockchain-powered loyalty tracking system for sari-sari stores built on Base network. This mini-app demonstrates how traditional Filipino corner stores can leverage Web3 technology to enhance customer loyalty programs.

## 🌟 Features

- **Store Inventory Management** - Track products, prices, and stock levels
- **Shopping Cart System** - Add items with quantity management
- **Loyalty Points System** - Earn points for every purchase
- **Wallet Integration** - Connect with popular Web3 wallets
- **Purchase History** - View transaction history and loyalty progress
- **Responsive Design** - Works seamlessly on mobile and desktop
- **Accessibility** - Built with ARIA labels and keyboard navigation

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Base Network (Ethereum L2)
- **Wallet Integration**: Wagmi + Viem
- **State Management**: React Query + Context API
- **Build Tool**: Vite
- **Testing**: Vitest + Testing Library
- **Linting**: ESLint + TypeScript ESLint

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mini-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation and wallet connection
│   ├── StoreInventory.tsx # Product catalog
│   ├── ShoppingCart.tsx   # Cart management
│   ├── LoyaltyDashboard.tsx # Loyalty points and history
│   └── ErrorBoundary.tsx   # Error handling
├── lib/
│   └── minikit.tsx     # MiniKit integration and context
├── types.ts            # TypeScript type definitions
├── test/
│   └── setup.ts        # Test configuration
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WALLET_CONNECT_PROJECT_ID=your-project-id
VITE_BASE_RPC_URL=https://mainnet.base.org
```

### WalletConnect Project ID

To use WalletConnect, you'll need to:

1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project
3. Copy your Project ID
4. Add it to your environment variables

## 🧪 Testing

The project includes comprehensive testing setup:

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 📱 Mobile App Integration

This project is designed to work as a mini-app within mobile applications. The responsive design ensures optimal experience across different screen sizes.

## 🔒 Security Features

- Input validation and sanitization
- Error boundaries for graceful error handling
- Type-safe development with TypeScript
- Secure wallet connection handling

## 🎨 Design System

The application uses a consistent design system with:

- **Colors**: Orange, red, and pink gradient theme
- **Typography**: System fonts with proper hierarchy
- **Components**: Reusable card and button components
- **Icons**: Lucide React icons for consistency

## 🌐 Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- High contrast color scheme
- Semantic HTML structure
- Focus management

## 📈 Performance

- Code splitting with dynamic imports
- Optimized bundle size
- Lazy loading of components
- Efficient state management
- Memoized calculations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Base Network for the L2 infrastructure
- MiniKit team for the development framework
- Filipino sari-sari store owners for inspiration
- Open source community for the amazing tools

## 📞 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Join our community discussions

---

**Built with ❤️ for the Filipino sari-sari store community** 