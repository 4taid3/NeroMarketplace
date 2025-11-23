# 📝 Instruções para Configurar Links de Afiliado

## ⚠️ IMPORTANTE
Os links atuais são **apenas exemplos** e não funcionam. Você precisa substituí-los pelos seus links de afiliado reais.

## 🔗 Como Obter Links de Afiliado

### Amazon
1. Acesse: https://associados.amazon.com.br/
2. Faça login na sua conta de associado
3. Navegue até a página do produto desejado
4. Use o **SiteStripe** (barra superior) para gerar o link de afiliado
5. Copie o link gerado

**Formato do link:**
```
https://www.amazon.com.br/dp/ASIN?tag=SEU_ID_AMAZON
```

### Mercado Livre
1. Acesse: https://programa.mercadolivre.com.br/
2. Faça login na sua conta
3. Gere links de afiliado para os produtos
4. Copie os links gerados

**Formato do link:**
```
https://produto.mercadolivre.com.br/MLB-XXXXX?matt_tool=SEU_ID_ML
```

### Shopee
1. Acesse: https://affiliate.shopee.com.br/
2. Faça login na sua conta
3. Gere links de afiliado para os produtos
4. Copie os links gerados

**Formato do link:**
```
https://shopee.com.br/product/XXXXX?affiliate_id=SEU_ID_SHOPEE
```

## 📂 Onde Adicionar os Links

### Opção 1: Editar o arquivo `src/data/productsByStore.js`

Substitua a linha que gera os links (linha ~180) pelos seus links reais:

```javascript
link: 'SEU_LINK_DE_AFILIADO_AQUI'
```

### Opção 2: Criar um arquivo de mapeamento

Crie um arquivo `src/data/productLinks.js` com um objeto mapeando IDs de produtos para links:

```javascript
export const productLinks = {
  1000: 'https://www.amazon.com.br/dp/B08C1W5N87?tag=seu_id',
  1001: 'https://www.amazon.com.br/dp/B08NQR1T9X?tag=seu_id',
  // ... adicione todos os produtos
}
```

Depois, importe e use no `productsByStore.js`:

```javascript
import { productLinks } from './productLinks'

// No generateProducts:
link: productLinks[baseId + i] || '#'
```

## 🎯 Recomendações

1. **Organize por categoria**: Crie links para produtos reais de cada categoria
2. **Use produtos populares**: Escolha produtos com boa avaliação e vendas
3. **Atualize regularmente**: Verifique se os links ainda estão funcionando
4. **Teste os links**: Clique em cada link para garantir que funciona

## ⚡ Dica Rápida

Se você tem muitos produtos, pode usar uma planilha (Excel/Google Sheets) para organizar:
- ID do produto
- Nome
- Link de afiliado
- Loja

Depois, converta para JSON e importe no projeto.

## 📞 Precisa de Ajuda?

Se tiver dúvidas sobre como gerar links de afiliado, consulte a documentação oficial de cada plataforma:
- Amazon: https://associados.amazon.com.br/help
- Mercado Livre: https://programa.mercadolivre.com.br/ajuda
- Shopee: https://affiliate.shopee.com.br/help

