export interface Comment {
  id: string
  productId: string
  name: string
  email: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateCommentDto {
  productId: string
  name: string
  email: string
  content: string
}

export interface CommentWithProduct extends Comment {
  product?: {
    id: string
    name: string
    slug: string
  }
}
