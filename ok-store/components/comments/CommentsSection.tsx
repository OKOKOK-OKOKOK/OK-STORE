'use client'

import { useState, useEffect } from 'react'
import { Comment } from '@/types/comment'
import { CommentForm } from './CommentForm'
import { CommentList } from './CommentList'

interface CommentsSectionProps {
  productId: string
}

export function CommentsSection({ productId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/comments?productId=${productId}`)
      if (response.ok) {
        const data = await response.json()
        setComments(data)
      }
    } catch (error) {
      console.error('Failed to fetch comments:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchComments()
  }, [productId])

  const handleCommentSuccess = () => {
    fetchComments()
  }

  return (
    <div className="space-y-8">
      {/* Comment Form */}
      <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-50">
          发表评论
        </h2>
        <CommentForm productId={productId} onSuccess={handleCommentSuccess} />
      </div>

      {/* Comments List */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-50">
          评论 ({comments.length})
        </h2>
        <CommentList comments={comments} isLoading={isLoading} />
      </div>
    </div>
  )
}
