import { ArrowRight, Star, Zap, Shield, TrendingUp, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 dark:from-primary-800 dark:via-primary-900 dark:to-primary-950 text-white py-16 sm:py-20 lg:py-24">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Animated Orbs */}
      <div className="absolute top-20 left-10 sm:left-20 w-64 sm:w-72 md:w-96 h-64 sm:h-72 md:h-96 bg-primary-400/30 dark:bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 sm:right-20 w-80 sm:w-96 md:w-[28rem] h-80 sm:h-96 md:h-[28rem] bg-primary-300/30 dark:bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 md:w-[32rem] h-96 md:h-[32rem] bg-primary-500/20 dark:bg-primary-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '0.75s' }}></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 dark:bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full mb-6 sm:mb-8 border border-white/30 dark:border-white/20 shadow-lg hover:scale-105 transition-transform duration-300">
            <Zap className="w-4 h-4 text-yellow-300 dark:text-yellow-400" fill="currentColor" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide">Marketplace Tecnológico</span>
            <Sparkles className="w-3 h-3 text-yellow-300 dark:text-yellow-400" />
          </div>
          
          {/* Main Heading */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-[1.1] tracking-tight">
            Os Melhores Produtos da
            <span className="block mt-2 sm:mt-3 bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-100 bg-clip-text text-transparent animate-pulse-slow">
              Amazon
            </span>
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 lg:mb-12 text-primary-50 dark:text-primary-100 max-w-3xl mx-auto leading-relaxed font-light">
            Descubra produtos selecionados com os melhores preços, avaliações e tecnologia de ponta. 
            <span className="block mt-2 font-medium">Experiência rápida, confiável e inovadora.</span>
          </p>
          
          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10">
            <div className="flex items-center gap-2 bg-white/15 dark:bg-white/10 backdrop-blur-xl px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border border-white/25 dark:border-white/15 shadow-lg hover:scale-105 transition-transform duration-300">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-xs sm:text-sm font-semibold">4+ Estrelas</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 dark:bg-white/10 backdrop-blur-xl px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border border-white/25 dark:border-white/15 shadow-lg hover:scale-105 transition-transform duration-300">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-300 dark:text-green-400" />
              <span className="text-xs sm:text-sm font-semibold">Garantia Total</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 dark:bg-white/10 backdrop-blur-xl px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border border-white/25 dark:border-white/15 shadow-lg hover:scale-105 transition-transform duration-300">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-300 dark:text-blue-400" />
              <span className="text-xs sm:text-sm font-semibold">Melhores Preços</span>
            </div>
          </div>
          
          {/* CTA */}
          <div className="flex items-center justify-center gap-2 text-primary-50 dark:text-primary-100 animate-slide-up">
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
            <span className="text-sm sm:text-base lg:text-lg font-medium">Explore nossa seleção premium</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

