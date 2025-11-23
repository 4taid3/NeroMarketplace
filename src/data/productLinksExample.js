// EXEMPLO: Como adicionar seus links de afiliado reais
// 
// Copie este arquivo e renomeie para productLinks.js
// Depois, substitua os links de exemplo pelos seus links reais

export const productLinks = {
  // Amazon - Livros (IDs 1000-1024)
  1000: 'https://www.amazon.com.br/dp/B00A3D0W1A?tag=SEU_ID_AMAZON',
  1001: 'https://www.amazon.com.br/dp/B07D23CFGR?tag=SEU_ID_AMAZON',
  1002: 'https://www.amazon.com.br/dp/B01N5AX77W?tag=SEU_ID_AMAZON',
  // ... adicione mais links aqui
  
  // Amazon - Eletrônicos (IDs 2000-2024)
  2000: 'https://www.amazon.com.br/dp/B08C1W5N87?tag=SEU_ID_AMAZON',
  2001: 'https://www.amazon.com.br/dp/B08NQR1T9X?tag=SEU_ID_AMAZON',
  // ... adicione mais links aqui
  
  // Mercado Livre - Eletrônicos (IDs 6000-6024)
  6000: 'https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=SEU_ID_ML',
  6001: 'https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=SEU_ID_ML',
  // ... adicione mais links aqui
  
  // Shopee - Eletrônicos (IDs 11000-11024)
  11000: 'https://shopee.com.br/product/XXXXX?affiliate_id=SEU_ID_SHOPEE',
  11001: 'https://shopee.com.br/product/XXXXX?affiliate_id=SEU_ID_SHOPEE',
  // ... adicione mais links aqui
}

// Função auxiliar para obter link de um produto
export const getProductLink = (productId, store, productName) => {
  // Primeiro, tenta pegar do objeto productLinks
  if (productLinks[productId]) {
    return productLinks[productId]
  }
  
  // Se não encontrar, retorna um link padrão baseado na loja
  // IMPORTANTE: Substitua pelos seus IDs de afiliado reais!
  const affiliateIds = {
    amazon: 'SEU_ID_AMAZON_AQUI',
    mercadolivre: 'SEU_ID_ML_AQUI',
    shopee: 'SEU_ID_SHOPEE_AQUI'
  }
  
  // Gera um link básico (você pode melhorar isso)
  if (store === 'amazon') {
    return `https://www.amazon.com.br/s?k=${encodeURIComponent(productName)}&tag=${affiliateIds.amazon}`
  } else if (store === 'mercadolivre') {
    return `https://lista.mercadolivre.com.br/${encodeURIComponent(productName)}?matt_tool=${affiliateIds.mercadolivre}`
  } else {
    return `https://shopee.com.br/search?keyword=${encodeURIComponent(productName)}&affiliate_id=${affiliateIds.shopee}`
  }
}

