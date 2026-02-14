import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create a sample product
  const product = await prisma.product.upsert({
    where: { slug: 'sample-product' },
    update: {},
    create: {
      name: '示例商品 - 高品质无线耳机',
      slug: 'sample-product',
      description: '这款无线耳机采用先进的降噪技术，带来沉浸式音频体验。长达30小时的电池续航，支持快速充电。舒适的人体工学设计，长时间佩戴也不会疲劳。兼容多种设备，包括手机、平板和电脑。',
      price: 299.99,
    },
  })

  console.log('Sample product created:', product)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
