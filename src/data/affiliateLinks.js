// IMPORTANTE: Substitua os links abaixo pelos seus links de afiliado reais
// 
// Para Amazon:
// 1. Acesse https://associados.amazon.com.br/
// 2. Use o SiteStripe para gerar links de afiliado
// 3. Substitua os links abaixo
//
// Para Mercado Livre:
// 1. Acesse https://programa.mercadolivre.com.br/
// 2. Gere seus links de afiliado
// 3. Substitua os links abaixo
//
// Para Shopee:
// 1. Acesse https://affiliate.shopee.com.br/
// 2. Gere seus links de afiliado
// 3. Substitua os links abaixo

// Template de link - substitua SEU_ID_AQUI pelo seu ID de afiliado
export const affiliateLinkTemplates = {
  amazon: {
    // Formato: https://www.amazon.com.br/dp/ASIN?tag=SEU_ID_AQUI
    template: (asin) => `https://www.amazon.com.br/dp/${asin}?tag=SEU_ID_AMAZON_AQUI`,
    // Ou use links diretos gerados pelo SiteStripe
  },
  mercadolivre: {
    // Formato: https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=SEU_ID_AQUI
    template: (productId) => `https://produto.mercadolivre.com.br/MLB-${productId}?matt_tool=SEU_ID_ML_AQUI`,
  },
  shopee: {
    // Formato: https://shp.ee/SEU_ID_AQUI ou link direto
    template: (productId) => `https://shopee.com.br/product/${productId}?affiliate_id=SEU_ID_SHOPEE_AQUI`,
  }
}

// Função para gerar link de afiliado
export const generateAffiliateLink = (store, productId) => {
  const templates = affiliateLinkTemplates[store]
  if (!templates) return '#'
  
  // Se você tiver links diretos, pode criar um mapeamento aqui
  // Por enquanto, retorna o template
  return templates.template(productId)
}

// INSTRUÇÕES:
// 1. Substitua SEU_ID_AMAZON_AQUI pelo seu ID de afiliado da Amazon
// 2. Substitua SEU_ID_ML_AQUI pelo seu ID de afiliado do Mercado Livre  
// 3. Substitua SEU_ID_SHOPEE_AQUI pelo seu ID de afiliado da Shopee
// 4. Ou crie um objeto com links diretos para cada produto

