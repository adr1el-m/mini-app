import { createContext, useContext, useState, ReactNode, useCallback } from 'react'
import type { StoreItem, Purchase, CartItem, WalletState, ApiResponse } from '../types'

/**
 * MiniKit context interface for the sari-sari store application
 */
export interface MiniKitContextType {
  isConnected: boolean
  address?: string
  connect: () => Promise<ApiResponse<WalletState>>
  disconnect: () => void
  loyaltyPoints: number
  purchaseHistory: Purchase[]
  addPurchase: (purchase: Purchase) => Promise<void>
  getLoyaltyTier: (points: number) => string
  calculatePoints: (total: number) => number
  walletState: WalletState
}

const MiniKitContext = createContext<MiniKitContextType | undefined>(undefined)

/**
 * Custom hook to use MiniKit context
 * @throws {Error} When used outside of MiniKitProvider
 */
export function useMiniKit(): MiniKitContextType {
  const context = useContext(MiniKitContext)
  if (!context) {
    throw new Error('useMiniKit must be used within a MiniKitProvider')
  }
  return context
}

interface MiniKitProviderProps {
  children: ReactNode
}

/**
 * MiniKit provider component that manages wallet connection and loyalty state
 */
export function MiniKitProvider({ children }: MiniKitProviderProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string>()
  const [loyaltyPoints, setLoyaltyPoints] = useState(0)
  const [purchaseHistory, setPurchaseHistory] = useState<Purchase[]>([])

  const walletState: WalletState = {
    isConnected,
    address,
    chainId: 8453, // Base mainnet
    balance: '0'
  }

  const connect = useCallback(async (): Promise<ApiResponse<WalletState>> => {
    try {
      // Simulate wallet connection with delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockAddress = '0x' + Math.random().toString(16).substr(2, 40)
      setIsConnected(true)
      setAddress(mockAddress)
      
      // Give some initial loyalty points
      setLoyaltyPoints(150)
      
      return {
        success: true,
        data: {
          isConnected: true,
          address: mockAddress,
          chainId: 8453,
          balance: '0'
        }
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to connect wallet'
      }
    }
  }, [])

  const disconnect = useCallback(() => {
    setIsConnected(false)
    setAddress(undefined)
  }, [])

  const addPurchase = useCallback(async (purchase: Purchase): Promise<void> => {
    try {
      setPurchaseHistory(prev => [purchase, ...prev])
      setLoyaltyPoints(prev => prev + purchase.pointsEarned)
    } catch (error) {
      console.error('Failed to add purchase:', error)
      throw error
    }
  }, [])

  const getLoyaltyTier = useCallback((points: number): string => {
    if (points >= 1000) return 'platinum'
    if (points >= 500) return 'gold'
    if (points >= 200) return 'silver'
    return 'bronze'
  }, [])

  const calculatePoints = useCallback((total: number): number => {
    // 1 point per peso spent
    return Math.floor(total)
  }, [])

  const value: MiniKitContextType = {
    isConnected,
    address,
    connect,
    disconnect,
    loyaltyPoints,
    purchaseHistory,
    addPurchase,
    getLoyaltyTier,
    calculatePoints,
    walletState
  }

  return (
    <MiniKitContext.Provider value={value}>
      {children}
    </MiniKitContext.Provider>
  )
}

/**
 * Connect button component with loading state and error handling
 */
export function ConnectButton() {
  const { isConnected, address, connect, disconnect } = useMiniKit()
  const [isLoading, setIsLoading] = useState(false)

  const handleConnect = async () => {
    setIsLoading(true)
    try {
      const result = await connect()
      if (!result.success) {
        console.error('Connection failed:', result.error)
      }
    } catch (error) {
      console.error('Connection error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isConnected) {
    return (
      <button
        onClick={disconnect}
        className="btn-secondary"
        aria-label="Disconnect wallet"
      >
        Disconnect
      </button>
    )
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isLoading}
      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label={isLoading ? "Connecting wallet..." : "Connect wallet"}
    >
      {isLoading ? 'Connecting...' : 'Connect Wallet'}
    </button>
  )
} 