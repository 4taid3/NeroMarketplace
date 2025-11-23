import { Star, ExternalLink, Sparkles } from 'lucide-react'

function ProductCard({ product }) {
  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-yellow-400 text-yellow-400" />)
    }
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-yellow-400 text-yellow-400 opacity-50" />)
    }
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-300 dark:text-gray-600" />)
    }
    return stars
  }

  return (
    <div className="card group">
      <div className="relative overflow-hidden rounded-t-3xl">
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-600/0 to-primary-600/0 group-hover:from-primary-600/10 dark:group-hover:from-primary-500/10 group-hover:to-transparent transition-all duration-500 z-10"></div>
        
        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 sm:h-44 object-cover group-hover:scale-110 transition-transform duration-700 ease-out bg-gray-100 dark:bg-gray-700"
          onError={(e) => {
            // Fallback para imagem placeholder caso a imagem não carregue
            const categoryColors = {
              livros: '4A90E2',
              eletrônicos: '7B68EE',
              casa: '50C878',
              beleza: 'FF69B4',
              esportes: 'FF6B35',
              moda: 'FFD700',
              automotivo: '2C3E50'
            }
            const color = categoryColors[product.category] || '6C757D'
            const name = product.name.substring(0, 15).replace(/\s+/g, '+')
            e.target.src = `https://ui-avatars.com/api/?name=${name}&size=400&background=${color}&color=fff&bold=true`
          }}
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-2 right-2 z-20">
            <div className="relative">
              <div className="absolute inset-0 bg-red-500 rounded-xl blur-md opacity-60 dark:opacity-50 animate-pulse"></div>
              <span className="relative bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white px-2 py-1 rounded-xl text-[10px] sm:text-xs font-bold shadow-lg flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                -{product.discount}%
              </span>
            </div>
          </div>
        )}
        
        {/* Top Badge */}
        {product.rating >= 4.5 && (
          <div className="absolute top-2 left-2 z-20">
            <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-lg">
              <Star className="w-2.5 h-2.5 fill-white" />
              TOP
            </div>
          </div>
        )}
      </div>
      
      <div className="p-3 sm:p-4">
        <h3 className="font-bold text-sm sm:text-base mb-1.5 sm:mb-2 line-clamp-2 min-h-[2.5rem] text-gray-900 dark:text-gray-100 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors leading-tight">
          {product.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-[11px] sm:text-xs mb-2 sm:mb-3 line-clamp-2 min-h-[2rem] leading-relaxed">
          {product.description}
        </p>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2 sm:mb-3">
          <div className="flex items-center gap-0.5">
            {renderStars(product.rating)}
          </div>
          <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 font-medium">
            ({product.reviews.toLocaleString('pt-BR')})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          {product.originalPrice && (
            <span className="text-gray-400 dark:text-gray-500 line-through text-xs sm:text-sm">
              R$ {product.originalPrice.toFixed(2).replace('.', ',')}
            </span>
          )}
          <span className="text-lg sm:text-xl font-bold gradient-text dark:from-primary-400 dark:to-primary-300 tracking-tight">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
        </div>

        {/* CTA Button */}
        <a
          href={product.link || product.amazonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full flex items-center justify-center gap-1.5 group/btn text-xs sm:text-sm py-2 sm:py-2.5 px-3 sm:px-4"
        >
          <span className="font-semibold">
            Ver na {product.store === 'amazon' ? 'Amazon' : product.store === 'mercadolivre' ? 'Mercado Livre' : 'Shopee'}
          </span>
          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
        </a>
      </div>
    </div>
  )
}

export default ProductCard

