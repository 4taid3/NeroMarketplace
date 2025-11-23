import { Zap, Heart, Sparkles, Shield } from 'lucide-react'

function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900 dark:from-gray-950 dark:via-gray-900 dark:to-primary-950 text-white py-12 sm:py-16 mt-16 sm:mt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      {/* Animated Orbs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 mb-8 sm:mb-10">
          {/* Brand */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-500 rounded-2xl blur-lg opacity-50"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-primary-700 p-2.5 sm:p-3 rounded-2xl">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" />
              </div>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="brand-text text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-primary-100 to-white bg-clip-text text-transparent">
                  NERO
                </span>
                <span className="brand-text text-lg sm:text-xl text-gray-400 font-light">
                  MARKETPLACE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-1.5 mt-1">
                <Sparkles className="w-3 h-3 text-primary-400" />
                Tecnologia • Confiança • Agilidade
              </p>
            </div>
          </div>
          
          {/* Info */}
          <div className="text-center md:text-right">
            <p className="text-gray-300 dark:text-gray-400 text-sm sm:text-base mb-1.5 font-medium">
              © {new Date().getFullYear()} Nero Marketplace. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm flex items-center justify-center md:justify-end gap-1.5">
              <Shield className="w-3.5 h-3.5 text-primary-400" />
              Este site contém links de afiliados da Amazon
            </p>
          </div>
        </div>
        
        {/* Divider */}
        <div className="pt-6 sm:pt-8 border-t border-gray-700/50 dark:border-gray-800/50 text-center">
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base flex items-center justify-center gap-2">
            Feito com 
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400 fill-primary-400 animate-pulse" /> 
            para você
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

