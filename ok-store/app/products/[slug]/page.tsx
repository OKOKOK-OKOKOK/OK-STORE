import { prisma } from '@/lib/prisma'
import { CommentsSection } from '@/components/comments/CommentsSection'
import { notFound } from 'next/navigation'

interface PageProps {
  params: {
    slug: string
  }
}

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      comments: true,
    },
  })

  return product
}

export default async function ProductPage({ params }: PageProps) {
  const product = await getProduct(params.slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Link */}
        <a
          href="/"
          className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8 transition-colors"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          返回首页
        </a>

        {/* Product Header */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-8 mb-8">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            ¥{product.price.toFixed(2)}
          </p>
          {product.description && (
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              {product.description}
            </p>
          )}
          <div className="flex gap-2">
            <button className="px-6 py-3 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-100 transition-colors">
              立即购买
            </button>
            <button className="px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              加入购物车
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-8">
          <CommentsSection productId={product.id} />
        </div>
      </div>
    </div>
  )
}

// Generate static params for known products
export async function generateStaticParams() {
  const products = await prisma.product.findMany({
    select: { slug: true },
  })

  return products.map((product) => ({
    slug: product.slug,
  }))
}
