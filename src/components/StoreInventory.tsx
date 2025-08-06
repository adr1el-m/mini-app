import { useState } from 'react'
import { Plus, Package, Coffee, Utensils, Home, MoreHorizontal } from 'lucide-react'
import { StoreItem } from '../types'

interface StoreInventoryProps {
  inventory: StoreItem[]
  onAddToCart: (item: StoreItem) => void
  isConnected: boolean
}

const categoryIcons = {
  food: Utensils,
  drinks: Coffee,
  snacks: Package,
  household: Home,
  others: MoreHorizontal
}

const categoryColors = {
  food: 'bg-green-500',
  drinks: 'bg-blue-500',
  snacks: 'bg-yellow-500',
  household: 'bg-purple-500',
  others: 'bg-gray-500'
}

export default function StoreInventory({ inventory, onAddToCart, isConnected }: StoreInventoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['all', ...Array.from(new Set(inventory.map(item => item.category)))]
  
  const filteredInventory = inventory.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAddToCart = (item: StoreItem) => {
    if (!isConnected) {
      alert('Please connect your wallet first!')
      return
    }
    onAddToCart(item)
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(category => {
              const Icon = category === 'all' ? Package : categoryIcons[category as keyof typeof categoryIcons]
              const color = category === 'all' ? 'bg-gray-500' : categoryColors[category as keyof typeof categoryColors]
              
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-white text-orange-600 font-medium'
                      : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="capitalize">{category}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Inventory Grid */}
      {filteredInventory.length === 0 ? (
        <div className="card text-center py-12">
          <Package className="w-16 h-16 text-white/40 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No items found</h3>
          <p className="text-white/70">Try adjusting your search or filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredInventory.map((item) => {
            const Icon = categoryIcons[item.category]
            const color = categoryColors[item.category]
            
            return (
              <div key={item.id} className="card hover:bg-white/15 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white/60 text-sm capitalize">{item.category}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2">{item.name}</h3>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-white">₱{item.price}</span>
                  <span className="text-white/60 text-sm">Stock: {item.stock}</span>
                </div>
                
                <button
                  onClick={() => handleAddToCart(item)}
                  disabled={!isConnected || item.stock === 0}
                  className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
                    !isConnected || item.stock === 0
                      ? 'bg-white/20 text-white/50 cursor-not-allowed'
                      : 'bg-orange-600 hover:bg-orange-700 text-white font-medium'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>{item.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
} 