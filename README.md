# Nero Marketplace

Marketplace moderno para anunciar produtos da Amazon com links de afiliado.

## 🚀 Características

- ✨ Interface moderna e responsiva
- 🔍 Busca de produtos em tempo real
- 🏷️ Filtros por categoria
- 💰 Exibição de preços e descontos
- ⭐ Sistema de avaliações com estrelas
- 📱 Totalmente responsivo (mobile-first)
- 🎨 Design moderno com Tailwind CSS

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## 🛠️ Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra seu navegador em `http://localhost:5173`

## 📦 Build para Produção

Para criar uma build otimizada para produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

Para visualizar a build:

```bash
npm run preview
```

## 🔧 Configuração

### Adicionar Seus Produtos

Edite o arquivo `src/data/products.js` e substitua os produtos de exemplo pelos seus produtos reais da Amazon.

**Importante:** Substitua os links `amazonLink` pelos seus links de afiliado da Amazon.

### Estrutura de um Produto

```javascript
{
  id: 1, // ID único
  name: 'Nome do Produto',
  description: 'Descrição do produto',
  price: 99.99, // Preço atual
  originalPrice: 129.99, // Preço original (opcional)
  discount: 23, // Percentual de desconto (opcional)
  rating: 4.5, // Avaliação de 0 a 5
  reviews: 1000, // Número de avaliações
  category: 'eletrônicos', // Categoria do produto
  image: 'URL da imagem', // URL da imagem do produto
  amazonLink: 'SEU_LINK_DE_AFILIADO_AQUI' // Link de afiliado da Amazon
}
```

### Categorias Disponíveis

- `eletrônicos`
- `casa`
- `beleza`
- `esportes`
- `livros`
- `todos` (para mostrar todos os produtos)

Você pode adicionar novas categorias editando o array `categories` no componente `App.jsx`.

## 🎨 Personalização

### Cores

As cores principais podem ser personalizadas no arquivo `tailwind.config.js`. A cor primária está configurada como vermelho (`primary`), mas você pode alterar para qualquer cor que desejar.

### Logo e Nome

Edite o componente `Header.jsx` para alterar o nome e logo do marketplace.

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🔗 Links de Afiliado

**Importante:** Certifique-se de usar seus links de afiliado da Amazon em todos os produtos. Os links de exemplo no arquivo `products.js` são apenas placeholders e devem ser substituídos.

## 📄 Licença

Este projeto é de uso pessoal.

## 🤝 Contribuindo

Sinta-se à vontade para fazer fork e personalizar conforme suas necessidades!

---

Desenvolvido com ❤️ usando React + Vite + Tailwind CSS

