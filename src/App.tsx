import { useState, useMemo, useCallback } from 'react'
import { MiniKitProvider, useMiniKit } from './lib/minikit.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { base } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'
import { ErrorBoundary } from './components/ErrorBoundary'
import Header from './components/Header'
import StoreInventory from './components/StoreInventory'
import ShoppingCart from './components/ShoppingCart'
import LoyaltyDashboard from './components/LoyaltyDashboard'
import { ToastContainer, ToastProps, ToastInput } from './components/Toast'
import type { StoreItem, CartItem, TabType } from './types'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

const walletConnectProjectId = import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID as string | undefined

if (!walletConnectProjectId) {
  // eslint-disable-next-line no-console
  console.warn('VITE_WALLET_CONNECT_PROJECT_ID is not set. WalletConnect connector will be disabled.')
}

const config = createConfig({
  chains: [base],
  connectors: [
    injected(),
    ...(walletConnectProjectId ? [walletConnect({ projectId: walletConnectProjectId })] : []),
  ],
  transports: {
    [base.id]: http(),
  },
})

function AppContent() {
  const { isConnected, address, loyaltyPoints, purchaseHistory } = useMiniKit()
  const [cart, setCart] = useState<CartItem[]>([])
  const [activeTab, setActiveTab] = useState<TabType>('store')
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const addToast = useCallback((toast: ToastInput) => {
    const id = Date.now().toString()
    setToasts(prev => [...prev, { ...toast, id }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  // Sample store inventory with better data
  const inventory = useMemo<StoreItem[]>(() => [
    { 
      id: '1', 
      name: 'Coca-Cola 500ml', 
      price: 25, 
      category: 'drinks', 
      stock: 50,
      description: 'Refreshing carbonated soft drink',
      barcode: '4800012345678'
    },
    { 
      id: '2', 
      name: 'Pancit Canton', 
      price: 15, 
      category: 'food', 
      stock: 30,
      description: 'Instant stir-fried noodles',
      barcode: '4800012345679'
    },
    { 
      id: '3', 
      name: 'Chippy BBQ', 
      price: 12, 
      category: 'snacks', 
      stock: 40,
      description: 'Barbecue flavored corn chips',
      barcode: '4800012345680'
    },
    { 
      id: '4', 
      name: 'Safeguard Soap', 
      price: 35, 
      category: 'household', 
      stock: 20,
      description: 'Antibacterial body soap',
      barcode: '4800012345681'
    },
    { 
      id: '5', 
      name: 'Lucky Me Beef', 
      price: 18, 
      category: 'food', 
      stock: 25,
      description: 'Beef flavored instant noodles',
      barcode: '4800012345682'
    },
    { 
      id: '6', 
      name: 'Sprite 500ml', 
      price: 25, 
      category: 'drinks', 
      stock: 45,
      description: 'Lemon-lime flavored soft drink',
      barcode: '4800012345683'
    },
    { 
      id: '7', 
      name: 'Nova BBQ', 
      price: 10, 
      category: 'snacks', 
      stock: 35,
      description: 'Barbecue flavored crackers',
      barcode: '4800012345684'
    },
    { 
      id: '8', 
      name: 'Downy Fabric Softener', 
      price: 45, 
      category: 'household', 
      stock: 15,
      description: 'Fabric conditioner for soft clothes',
      barcode: '4800012345685'
    },
    { 
      id: '9', 
      name: 'Milo 3-in-1', 
      price: 8, 
      category: 'drinks', 
      stock: 60,
      description: 'Chocolate malt drink mix',
      barcode: '4800012345686'
    },
    { 
      id: '10', 
      name: 'Skyflakes Crackers', 
      price: 7, 
      category: 'snacks', 
      stock: 55,
      description: 'Light and crispy crackers',
      barcode: '4800012345687'
    },
  ], [])

  const addToCart = (item: StoreItem) => {
    setCart(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        const updatedCart = prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
        addToast({
          type: 'success',
          title: 'Item Updated',
          message: `${item.name} quantity increased to ${existingItem.quantity + 1}`
        })
        return updatedCart
      }
      addToast({
        type: 'success',
        title: 'Item Added',
        message: `${item.name} added to cart`
      })
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId: string) => {
    const item = cart.find(cartItem => cartItem.id === itemId)
    setCart(prev => prev.filter(cartItem => cartItem.id !== itemId))
    if (item) {
      addToast({
        type: 'info',
        title: 'Item Removed',
        message: `${item.name} removed from cart`
      })
    }
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }
    
    setCart(prev => prev.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    ))
  }

  const clearCart = () => {
    setCart([])
    addToast({
      type: 'warning',
      title: 'Cart Cleared',
      message: 'All items removed from cart'
    })
  }

  const cartTotal = useMemo(() => 
    cart.reduce((total, item) => total + (item.price * item.quantity), 0), 
    [cart]
  )

  const cartCount = useMemo(() => 
    cart.reduce((count, item) => count + item.quantity, 0), 
    [cart]
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-pink-500">
      <div className="container mx-auto px-4 py-8">
        <Header 
          isConnected={isConnected} 
          address={address}
          loyaltyPoints={loyaltyPoints}
          cartCount={cartCount}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <main className="mt-8">
          {activeTab === 'store' && (
            <StoreInventory 
              inventory={inventory}
              onAddToCart={addToCart}
              isConnected={isConnected}
            />
          )}
          
          {activeTab === 'cart' && (
            <ShoppingCart 
              cart={cart}
              onRemoveItem={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onClearCart={clearCart}
              loyaltyPoints={loyaltyPoints}
              cartTotal={cartTotal}
              isConnected={isConnected}
            />
          )}
          
          {activeTab === 'loyalty' && (
            <LoyaltyDashboard 
              loyaltyPoints={loyaltyPoints}
              purchaseHistory={purchaseHistory}
              isConnected={isConnected}
            />
          )}
        </main>

        {/* Toast Notifications */}
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </div>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <MiniKitProvider>
            <AppContent />
          </MiniKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </ErrorBoundary>
  )
}

export default App 