/**
 * Store item interface representing products in the sari-sari store
 */
export interface StoreItem {
  id: string
  name: string
  price: number
  category: 'food' | 'drinks' | 'snacks' | 'household' | 'others'
  stock: number
  image?: string
  description?: string
  barcode?: string
}

/**
 * Purchase interface representing a completed transaction
 */
export interface Purchase {
  id: string
  items: StoreItem[]
  total: number
  timestamp: number
  pointsEarned: number
  customerAddress: string
  transactionHash?: string
  status: 'pending' | 'completed' | 'failed'
}

/**
 * Loyalty card interface representing customer loyalty information
 */
export interface LoyaltyCard {
  id: string
  customerAddress: string
  points: number
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'
  joinDate: number
  totalSpent: number
  lastPurchaseDate?: number
}

/**
 * Store statistics interface for analytics
 */
export interface StoreStats {
  totalSales: number
  totalCustomers: number
  topSellingItems: StoreItem[]
  dailyRevenue: number
  monthlyRevenue: number
  averageOrderValue: number
}

/**
 * Cart item interface with quantity tracking
 */
export interface CartItem extends StoreItem {
  quantity: number
}

/**
 * Tab types for navigation
 */
export type TabType = 'store' | 'cart' | 'loyalty'

/**
 * Loyalty tier configuration
 */
export interface LoyaltyTier {
  name: 'bronze' | 'silver' | 'gold' | 'platinum'
  minPoints: number
  discountPercentage: number
  color: string
  benefits: string[]
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

/**
 * Wallet connection state
 */
export interface WalletState {
  isConnected: boolean
  address?: string
  chainId?: number
  balance?: string
} 