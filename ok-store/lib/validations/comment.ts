import { z } from 'zod'

export const createCommentSchema = z.object({
  productId: z.string().cuid('Invalid product ID'),
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be at most 50 characters'),
  email: z.string().email('Invalid email address'),
  content: z.string().min(10, 'Content must be at least 10 characters').max(1000, 'Content must be at most 1000 characters'),
})

export type CreateCommentInput = z.infer<typeof createCommentSchema>
