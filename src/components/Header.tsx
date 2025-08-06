import { useMiniKit } from '../lib/minikit.tsx'
import { ConnectButton } from '../lib/minikit.tsx'
import { Store, ShoppingCart, Star, Wallet } from 'lucide-react'
import type { TabType } from '../types'

interface HeaderProps {
  isConnected: boolean
  address?: string
  loyaltyPoints: number
  cartCount: number
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

/**
 * Header component with navigation tabs and wallet connection
 */
export default function Header({ 
  isConnected, 
  address, 
  loyaltyPoints, 
  cartCount, 
  activeTab, 
  onTabChange 
}: HeaderProps) {
  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <header className="card mb-6" role="banner">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div 
            className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center"
            aria-label="Store logo"
          >
            <Store className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">
              Tindahan ni Aling Nena
            </h1>
            <p className="text-white/70 text-sm">
              Sari-Sari Store Loyalty Tracker
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {isConnected && (
            <div 
              className="flex items-center space-x-2 bg-white/10 px-3 py-2 rounded-lg"
              aria-label={`${loyaltyPoints} loyalty points`}
            >
              <Star className="w-4 h-4 text-yellow-400" aria-hidden="true" />
              <span className="text-white font-medium">{loyaltyPoints} pts</span>
            </div>
          )}
          
          <ConnectButton />
        </div>
      </div>
      
      {/* Navigation Tabs */}
      <nav role="navigation" aria-label="Main navigation">
        <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
          <button
            onClick={() => onTabChange('store')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === 'store' 
                ? 'bg-white text-orange-600 font-medium' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
            aria-current={activeTab === 'store' ? 'page' : undefined}
            aria-label="Store inventory"
          >
            <Store className="w-4 h-4" aria-hidden="true" />
            <span>Store</span>
          </button>
          
          <button
            onClick={() => onTabChange('cart')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors relative ${
              activeTab === 'cart' 
                ? 'bg-white text-orange-600 font-medium' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
            aria-current={activeTab === 'cart' ? 'page' : undefined}
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span 
                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                aria-label={`${cartCount} items in cart`}
              >
                {cartCount}
              </span>
            )}
          </button>
          
          <button
            onClick={() => onTabChange('loyalty')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === 'loyalty' 
                ? 'bg-white text-orange-600 font-medium' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
            aria-current={activeTab === 'loyalty' ? 'page' : undefined}
            aria-label="Loyalty dashboard"
          >
            <Star className="w-4 h-4" aria-hidden="true" />
            <span>Loyalty</span>
          </button>
        </div>
      </nav>
      
      {isConnected && address && (
        <div className="mt-4 p-3 bg-white/10 rounded-lg">
          <div className="flex items-center space-x-2">
            <Wallet className="w-4 h-4 text-white/60" aria-hidden="true" />
            <p className="text-white/80 text-sm">
              Connected: <span className="font-mono text-white">{formatAddress(address)}</span>
            </p>
          </div>
        </div>
      )}
    </header>
  )
} 