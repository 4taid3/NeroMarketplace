import { Search, Sparkles, Moon, Sun, Zap, Store } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

function Header({ searchTerm, setSearchTerm, stores, selectedStore, setSelectedStore, categories, selectedCategory, setSelectedCategory }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="glass-effect sticky top-0 z-50 backdrop-blur-2xl border-b border-primary-100/30 dark:border-gray-700/30 shadow-lg dark:shadow-gray-900/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
          {/* Logo - Branding Intencional */}
          <div className="flex items-center gap-4 group cursor-pointer w-full lg:w-auto justify-center lg:justify-start">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse-slow"></div>
              {/* Icon container */}
              <div className="relative bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-600 dark:to-primary-800 p-2.5 rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <h1 className="brand-text text-2xl sm:text-3xl lg:text-4xl gradient-text">
                  NERO
                </h1>
                <span className="brand-text text-xl sm:text-2xl lg:text-3xl text-gray-400 dark:text-gray-500 font-light">
                  MARKETPLACE
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></div>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide uppercase">
                  Tecnologia • Confiança • Agilidade
                </p>
              </div>
            </div>
          </div>

          {/* Search Bar and Theme Toggle */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative w-full lg:w-96 xl:w-[28rem] group flex-1 lg:flex-none">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/30 via-primary-600/30 to-primary-700/30 dark:from-primary-500/20 dark:via-primary-600/20 dark:to-primary-700/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-500 dark:text-primary-400 w-5 h-5 group-hover:text-primary-600 dark:group-hover:text-primary-300 transition-colors z-10" />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-2 border-primary-100/50 dark:border-gray-700/50 rounded-3xl focus:outline-none focus:ring-2 focus:ring-primary-400/50 dark:focus:ring-primary-500/50 focus:border-primary-400 dark:focus:border-primary-500 transition-all duration-300 shadow-md hover:shadow-lg text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 font-medium text-sm sm:text-base"
                />
              </div>
            </div>
            
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toggleTheme()
              }}
              className="p-3 sm:p-3.5 rounded-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-2 border-primary-100/50 dark:border-gray-700/50 hover:border-primary-400 dark:hover:border-primary-500 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center group cursor-pointer z-10 relative hover:scale-105 active:scale-95"
              aria-label="Alternar tema"
              title={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500 dark:text-yellow-400 group-hover:rotate-180 transition-transform duration-500" />
              ) : (
                <Moon className="w-5 h-5 text-primary-600 dark:text-primary-400 group-hover:rotate-12 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Stores - Main Navigation */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-5 justify-center lg:justify-start">
          {Object.entries(stores).map(([storeKey, store], index) => (
            <button
              key={storeKey}
              onClick={() => setSelectedStore(storeKey)}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 ${
                selectedStore === storeKey
                  ? 'bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-500 dark:to-primary-600 text-white shadow-lg shadow-primary-500/40 dark:shadow-primary-500/30'
                  : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-700 dark:hover:text-primary-400 border border-gray-200/50 dark:border-gray-700/50 hover:border-primary-300 dark:hover:border-primary-600 shadow-sm hover:shadow-md'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Store className="w-4 h-4" />
              <span>{store.name}</span>
            </button>
          ))}
        </div>

        {/* Categories - Secondary Navigation */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-4 justify-center lg:justify-start">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500 text-white shadow-md shadow-primary-500/30 dark:shadow-primary-500/20'
                    : 'bg-white/60 dark:bg-gray-800/60 text-gray-600 dark:text-gray-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 border border-gray-200/30 dark:border-gray-700/30 hover:border-primary-200 dark:hover:border-primary-700 shadow-sm hover:shadow-md'
                }`}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

