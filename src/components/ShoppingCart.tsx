import { useState } from 'react'
import { Trash2, ShoppingBag, Star, Receipt, X, Plus, Minus } from 'lucide-react'
import { CartItem } from '../types'
import { useMiniKit } from '../lib/minikit.tsx'

interface ShoppingCartProps {
  cart: CartItem[]
  onRemoveItem: (itemId: string) => void
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onClearCart: () => void
  loyaltyPoints: number
  cartTotal: number
  isConnected: boolean
}

export default function ShoppingCart({ 
  cart, 
  onRemoveItem, 
  onUpdateQuantity,
  onClearCart, 
  loyaltyPoints, 
  cartTotal,
  isConnected 
}: ShoppingCartProps) {
  const { addPurchase, calculatePoints } = useMiniKit()
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const pointsEarned = calculatePoints(cartTotal)

  const handleCheckout = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first!')
      return
    }

    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    setIsCheckingOut(true)
    
    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create purchase record
      const purchase = {
        id: Date.now().toString(),
        items: cart,
        total: cartTotal,
        timestamp: Date.now(),
        pointsEarned,
        customerAddress: '0x1234...5678', // Mock address
        status: 'completed' as const
      }
      
            addPurchase(purchase)
      onClearCart()
      
      // Show success message
      alert(`🎉 Purchase successful! You earned ${pointsEarned} loyalty points!`)
    } catch (error) {
      alert('Transaction failed. Please try again.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="card text-center py-12">
        <ShoppingBag className="w-16 h-16 text-white/40 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Your cart is empty</h3>
        <p className="text-white/70">Add some items from the store to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Cart Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="w-6 h-6 text-white" />
            <h2 className="text-xl font-semibold text-white">Shopping Cart</h2>
            <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-sm">
              {cart.length} items
            </span>
          </div>
          
          <button
            onClick={onClearCart}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Cart Items */}
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {item.name.charAt(0)}
                  </span>
                </div>
                
                <div>
                  <h3 className="text-white font-medium">{item.name}</h3>
                  <p className="text-white/60 text-sm capitalize">{item.category}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  
                  <span className="text-white font-medium min-w-[2rem] text-center">
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                
                <div className="text-right">
                  <div className="text-white font-bold">₱{item.price * item.quantity}</div>
                  <div className="text-white/60 text-sm">₱{item.price} each</div>
                </div>
                
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">Order Summary</h3>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-white/80">
            <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
            <span>₱{cartTotal}</span>
          </div>
          
          <div className="flex justify-between text-white/80">
            <span>Loyalty Points to Earn</span>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 font-medium">+{pointsEarned}</span>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-3">
            <div className="flex justify-between text-white font-bold text-lg">
              <span>Total</span>
              <span>₱{cartTotal}</span>
            </div>
          </div>
        </div>

        {/* Current Loyalty Points */}
        <div className="bg-white/10 rounded-lg p-3 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-white/80">Current Loyalty Points</span>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 font-bold">{loyaltyPoints}</span>
            </div>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          onClick={handleCheckout}
          disabled={!isConnected || isCheckingOut}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-lg font-medium transition-colors ${
            !isConnected || isCheckingOut
              ? 'bg-white/20 text-white/50 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          {isCheckingOut ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Receipt className="w-5 h-5" />
              <span>Checkout & Earn Points</span>
            </>
          )}
        </button>

        {!isConnected && (
          <p className="text-center text-white/60 text-sm mt-3">
            Connect your wallet to complete the purchase
          </p>
        )}
      </div>
    </div>
  )
} 