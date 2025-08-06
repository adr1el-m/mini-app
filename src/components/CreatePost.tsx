import { useState } from 'react'
import { X, Send } from 'lucide-react'

interface CreatePostProps {
  onSubmit: (content: string) => void
  onCancel: () => void
}

export default function CreatePost({ onSubmit, onCancel }: CreatePostProps) {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    
    setIsSubmitting(true)
    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 1000))
      onSubmit(content.trim())
      setContent('')
    } catch (error) {
      console.error('Failed to create post:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="card mb-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Create New Post</h2>
        <button
          onClick={onCancel}
          className="text-white/60 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind? Share something amazing with the Base community! 🚀"
          className="w-full h-32 p-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          maxLength={500}
        />
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-white/60 text-sm">
            {content.length}/500 characters
          </span>
          
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={!content.trim() || isSubmitting}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Posting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Post to Base</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
} 