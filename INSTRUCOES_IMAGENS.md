# 📸 Instruções para Adicionar Imagens Reais dos Produtos

## 🔍 Situação Atual

Atualmente, as imagens estão usando um serviço de placeholder (Picsum Photos) que gera imagens aleatórias. Essas são apenas temporárias.

## ✅ Como Adicionar Imagens Reais

### Opção 1: URLs Diretas das Lojas (Recomendado)

Quando você gerar seus links de afiliado, copie também as URLs das imagens dos produtos:

1. **Amazon:**
   - Acesse a página do produto
   - Clique com botão direito na imagem principal
   - "Copiar endereço da imagem"
   - Formato: `https://m.media-amazon.com/images/I/XXXXX._AC_SL1000_.jpg`

2. **Mercado Livre:**
   - Acesse a página do produto
   - Clique com botão direito na imagem
   - "Copiar endereço da imagem"
   - Formato: `https://http2.mlstatic.com/D_XXXXX-O.jpg`

3. **Shopee:**
   - Acesse a página do produto
   - Clique com botão direito na imagem
   - "Copiar endereço da imagem"
   - Formato: `https://cf.shopee.com.br/file/XXXXX`

### Opção 2: Editar o Arquivo productsByStore.js

No arquivo `src/data/productsByStore.js`, na função `getProductImage`, você pode:

1. **Criar um mapeamento de imagens:**

```javascript
const productImages = {
  1000: 'https://m.media-amazon.com/images/I/714Rq4k05UL._AC_SL1000_.jpg',
  1001: 'https://m.media-amazon.com/images/I/61NGnpjoRDL._AC_SL1000_.jpg',
  // ... adicione todas as imagens
}

const getProductImage = (store, category, name, id) => {
  // Primeiro tenta pegar do mapeamento
  if (productImages[id]) {
    return productImages[id]
  }
  
  // Fallback para placeholder
  return `https://picsum.photos/seed/${id}/400/400`
}
```

2. **Ou substituir diretamente na geração:**

Na linha onde `image:` é definido, substitua por:

```javascript
image: 'URL_DA_IMAGEM_REAL_AQUI',
```

### Opção 3: Usar API das Lojas (Avançado)

Você pode criar uma função que busca imagens automaticamente usando as APIs das lojas, mas isso requer configuração adicional.

## 🎨 Dicas

1. **Tamanho ideal:** 400x400px ou maior (as imagens serão redimensionadas automaticamente)
2. **Formato:** JPG ou PNG
3. **Qualidade:** Use imagens de alta qualidade para melhor apresentação
4. **Organização:** Mantenha um arquivo separado com o mapeamento de imagens

## ⚠️ Importante

- As imagens das lojas podem ter restrições de uso
- Verifique os termos de uso de cada plataforma
- Considere hospedar as imagens em um CDN próprio para melhor performance
- Use lazy loading (já implementado) para melhorar a velocidade do site

## 🔧 Solução Rápida

Se quiser usar imagens placeholder mais realistas enquanto não tem as imagens reais, você pode usar:

- **Picsum Photos** (atual): `https://picsum.photos/400/400?random=ID`
- **Placeholder.com**: `https://via.placeholder.com/400x400`
- **DummyImage**: `https://dummyimage.com/400x400/COLOR/FFFFFF`

Mas o ideal é usar as imagens reais dos produtos para melhor conversão!

