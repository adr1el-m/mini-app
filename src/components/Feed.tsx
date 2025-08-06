import { Heart, MessageCircle, Clock, User } from 'lucide-react'
import { Post } from '../types'

interface FeedProps {
  posts: Post[]
  onLike: (postId: string) => void
  isConnected: boolean
}

export default function Feed({ posts, onLike, isConnected }: FeedProps) {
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

  if (posts.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-white/60" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No posts yet</h3>
        <p className="text-white/70">
          {isConnected 
            ? 'Be the first to share something amazing!' 
            : 'Connect your wallet to start posting!'
          }
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <article key={post.id} className="card animate-slide-up">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <span className="font-medium text-white">{post.author}</span>
                <div className="flex items-center text-white/60 text-sm">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatTime(post.timestamp)}
                </div>
              </div>
              
              <p className="text-white/90 leading-relaxed mb-4">
                {post.content}
              </p>
              
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => onLike(post.id)}
                  disabled={!isConnected}
                  className={`flex items-center space-x-2 transition-colors duration-200 ${
                    post.liked 
                      ? 'text-red-400 hover:text-red-300' 
                      : 'text-white/60 hover:text-white/80'
                  } ${!isConnected ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Heart className={`w-4 h-4 ${post.liked ? 'fill-current' : ''}`} />
                  <span className="text-sm">{post.likes}</span>
                </button>
                
                <div className="flex items-center space-x-2 text-white/60">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
} 