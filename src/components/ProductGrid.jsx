import ProductCard from './ProductCard'
import { Package, SearchX } from 'lucide-react'

function ProductGrid({ products, storeName, categoryName }) {
  if (products.length === 0) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
            <SearchX className="w-10 h-10 text-primary-600 dark:text-primary-400" />
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-xl font-semibold mb-2">Nenhum produto encontrado</p>
          <p className="text-gray-500 dark:text-gray-400">Tente ajustar sua busca ou filtro para encontrar o que procura</p>
        </div>
      </section>
    )
  }

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 animate-fade-in">
      <div className="mb-8 sm:mb-10 lg:mb-12">
        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div className="w-1 sm:w-1.5 h-8 sm:h-10 bg-gradient-to-b from-primary-600 via-primary-500 to-primary-400 dark:from-primary-500 dark:via-primary-400 dark:to-primary-300 rounded-full"></div>
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text dark:from-primary-400 dark:to-primary-300 tracking-tight">
              {categoryName ? `${categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} - ${storeName}` : 'Produtos Disponíveis'}
            </h2>
            {storeName && (
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1">
                {storeName}
              </p>
            )}
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mt-2 sm:mt-3 ml-4 sm:ml-5 flex items-center gap-2 text-sm sm:text-base">
          <Package className="w-4 h-4 sm:w-5 sm:h-5 text-primary-500 dark:text-primary-400" />
          <span className="font-semibold">
            {products.length} {products.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
          </span>
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {products.map((product, index) => (
          <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductGrid

