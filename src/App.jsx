import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import { stores } from './data/stores'
import { getProductsByStoreAndCategory, getCategoriesByStore } from './data/productsByStore'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStore, setSelectedStore] = useState('amazon')
  const [selectedCategory, setSelectedCategory] = useState(null)

  // Quando a loja muda, seleciona a primeira categoria
  const handleStoreChange = (store) => {
    setSelectedStore(store)
    const categories = getCategoriesByStore(store)
    if (categories.length > 0) {
      setSelectedCategory(categories[0])
    } else {
      setSelectedCategory(null)
    }
  }

  // Inicializa a categoria quando o componente monta ou quando a loja muda
  useEffect(() => {
    const categories = getCategoriesByStore(selectedStore)
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0])
    }
  }, [selectedStore, selectedCategory])

  // Obtém produtos filtrados
  const getFilteredProducts = () => {
    if (!selectedCategory) return []
    
    let products = getProductsByStoreAndCategory(selectedStore, selectedCategory)
    
    if (searchTerm) {
      products = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    return products
  }

  const filteredProducts = getFilteredProducts()
  const availableCategories = getCategoriesByStore(selectedStore)

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        stores={stores}
        selectedStore={selectedStore}
        setSelectedStore={handleStoreChange}
        categories={availableCategories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <main className="flex-grow">
        <Hero />
        <ProductGrid 
          products={filteredProducts}
          storeName={stores[selectedStore]?.name || 'Loja'}
          categoryName={selectedCategory}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App

