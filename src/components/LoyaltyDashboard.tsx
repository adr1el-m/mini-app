import { Star, Trophy, Clock, Receipt, TrendingUp } from 'lucide-react'
import { Purchase } from '../types'
import { useMiniKit } from '../lib/minikit.tsx'

interface LoyaltyDashboardProps {
  loyaltyPoints: number
  purchaseHistory: Purchase[]
  isConnected: boolean
}

const tierInfo = {
  bronze: { name: 'Bronze', color: 'text-amber-600', bgColor: 'bg-amber-500', minPoints: 0 },
  silver: { name: 'Silver', color: 'text-gray-400', bgColor: 'bg-gray-400', minPoints: 200 },
  gold: { name: 'Gold', color: 'text-yellow-500', bgColor: 'bg-yellow-500', minPoints: 500 },
  platinum: { name: 'Platinum', color: 'text-purple-500', bgColor: 'bg-purple-500', minPoints: 1000 }
}

export default function LoyaltyDashboard({ 
  loyaltyPoints, 
  purchaseHistory, 
  isConnected 
}: LoyaltyDashboardProps) {
  const { getLoyaltyTier } = useMiniKit()
  const tier = getLoyaltyTier(loyaltyPoints) as keyof typeof tierInfo
  const formatTime = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const nextTier = (tier === 'platinum' ? null : 
    tier === 'bronze' ? 'silver' : 
    tier === 'silver' ? 'gold' : 'platinum') as keyof typeof tierInfo | null

  const pointsToNextTier = nextTier ? tierInfo[nextTier].minPoints - loyaltyPoints : 0
  const totalSpent = purchaseHistory.reduce((sum, purchase) => sum + purchase.total, 0)

  if (!isConnected) {
    return (
      <div className="card text-center py-12">
        <Star className="w-16 h-16 text-white/40 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Connect to View Loyalty</h3>
        <p className="text-white/70">Connect your wallet to see your loyalty status and history</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Loyalty Status Card */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Loyalty Status</h2>
          <div className={`w-12 h-12 ${tierInfo[tier].bgColor} rounded-full flex items-center justify-center`}>
            <Trophy className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Points */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Star className="w-6 h-6 text-yellow-400" />
              <span className="text-3xl font-bold text-white">{loyaltyPoints}</span>
            </div>
            <p className="text-white/70">Total Points</p>
          </div>

          {/* Tier */}
          <div className="text-center">
            <div className={`text-3xl font-bold ${tierInfo[tier].color} mb-2`}>
              {tierInfo[tier].name}
            </div>
            <p className="text-white/70">Current Tier</p>
          </div>

          {/* Total Spent */}
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">₱{totalSpent}</div>
            <p className="text-white/70">Total Spent</p>
          </div>
        </div>

        {/* Progress to Next Tier */}
        {nextTier && (
          <div className="mt-6">
            <div className="flex justify-between text-white/80 text-sm mb-2">
              <span>Progress to {tierInfo[nextTier].name}</span>
              <span>{pointsToNextTier} points needed</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className={`${tierInfo[nextTier].bgColor} h-2 rounded-full transition-all duration-300`}
                style={{ 
                  width: `${Math.min(100, ((loyaltyPoints - tierInfo[tier].minPoints) / (tierInfo[nextTier].minPoints - tierInfo[tier].minPoints)) * 100)}%` 
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-semibold text-white">Shopping Stats</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-white/80">
              <span>Total Purchases</span>
              <span className="font-medium text-white">{purchaseHistory.length}</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Average Order</span>
              <span className="font-medium text-white">
                ₱{purchaseHistory.length > 0 ? Math.round(totalSpent / purchaseHistory.length) : 0}
              </span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Points Earned Today</span>
              <span className="font-medium text-yellow-400">
                {purchaseHistory
                  .filter(p => new Date(p.timestamp).toDateString() === new Date().toDateString())
                  .reduce((sum, p) => sum + p.pointsEarned, 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Receipt className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-white/80">
              <span>Last Purchase</span>
              <span className="font-medium text-white">
                {purchaseHistory.length > 0 ? formatTime(purchaseHistory[0].timestamp) : 'Never'}
              </span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>This Month</span>
              <span className="font-medium text-white">
                {purchaseHistory.filter(p => {
                  const purchaseDate = new Date(p.timestamp)
                  const now = new Date()
                  return purchaseDate.getMonth() === now.getMonth() && 
                         purchaseDate.getFullYear() === now.getFullYear()
                }).length} purchases
              </span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Best Day</span>
              <span className="font-medium text-white">
                {(() => {
                  const dayCounts = purchaseHistory.reduce((acc, p) => {
                    const day = new Date(p.timestamp).toLocaleDateString()
                    acc[day] = (acc[day] || 0) + 1
                    return acc
                  }, {} as Record<string, number>)
                  
                  const bestDay = Object.entries(dayCounts).sort(([,a], [,b]) => b - a)[0]
                  return bestDay ? `${bestDay[1]} purchases` : 'No data'
                })()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase History */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <Clock className="w-6 h-6 text-white" />
          <h3 className="text-lg font-semibold text-white">Purchase History</h3>
        </div>

        {purchaseHistory.length === 0 ? (
          <div className="text-center py-8">
            <Receipt className="w-12 h-12 text-white/40 mx-auto mb-3" />
            <p className="text-white/70">No purchases yet. Start shopping to earn points!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {purchaseHistory.map((purchase) => (
              <div key={purchase.id} className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Receipt className="w-4 h-4 text-white/60" />
                    <span className="text-white font-medium">
                      Order #{purchase.id.slice(-6)}
                    </span>
                  </div>
                  <span className="text-white/60 text-sm">
                    {formatTime(purchase.timestamp)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-white/80 text-sm">
                    {purchase.items.length} items • ₱{purchase.total}
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-400">
                    <Star className="w-4 h-4" />
                    <span className="font-medium">+{purchase.pointsEarned}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 