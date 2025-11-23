// Produtos organizados por loja e categoria
// Cada categoria deve ter pelo menos 20 produtos

// Importa produtos reais com links e imagens reais
import { realProductsData } from './realProducts.js'

// Função para obter produtos reais ou gerar fallback
const getRealProduct = (store, category, index) => {
  const storeData = realProductsData[store]
  if (storeData && storeData[category] && storeData[category][index]) {
    return storeData[category][index]
  }
  return null
}

// Função auxiliar para gerar produtos
const generateProducts = (store, category, count, baseId) => {
  const products = []
  const categoryData = {
    livros: {
      names: [
        'O Poder do Hábito', 'Hábitos Atômicos', 'A Sutil Arte de Ligar o F*da-se',
        'Mindset: A Nova Psicologia do Sucesso', 'O Homem Mais Rico da Babilônia',
        'Pai Rico, Pai Pobre', 'Os 7 Hábitos das Pessoas Altamente Eficazes',
        'Como Fazer Amigos e Influenciar Pessoas', 'O Milagre da Manhã',
        'A Arte da Guerra', 'O Príncipe', '1984', 'A Revolução dos Bichos',
        'O Pequeno Príncipe', 'Dom Quixote', 'Crime e Castigo', 'Orgulho e Preconceito',
        'O Senhor dos Anéis', 'Harry Potter e a Pedra Filosofal', 'A Culpa é das Estrelas',
        'Crepúsculo', 'Percy Jackson e o Ladrão de Raios', 'Jogos Vorazes',
        'A Menina que Roubava Livros', 'O Código Da Vinci', 'O Alquimista'
      ],
      prices: [29.90, 34.90, 39.90, 44.90, 49.90, 54.90, 59.90],
      descriptions: [
        'Um livro transformador que mudará sua perspectiva',
        'Leitura essencial para desenvolvimento pessoal',
        'Best-seller internacional com milhões de cópias vendidas',
        'Guia prático para alcançar seus objetivos',
        'História inspiradora e motivadora',
        'Conhecimento valioso em cada página',
        'Um clássico que todos deveriam ler'
      ]
    },
    eletrônicos: {
      names: [
        'Smartphone', 'Tablet', 'Notebook', 'Smartwatch', 'Fones de Ouvido',
        'Caixa de Som Bluetooth', 'Mouse Gamer', 'Teclado Mecânico',
        'Webcam HD', 'Microfone USB', 'Carregador Wireless', 'Power Bank',
        'Hub USB-C', 'Monitor LED', 'SSD Externo', 'Pen Drive',
        'Roteador Wi-Fi', 'Smart TV', 'Chromecast', 'Echo Dot',
        'Kindle', 'iPad', 'MacBook', 'AirPods', 'Galaxy Watch'
      ],
      prices: [199.99, 299.99, 399.99, 499.99, 599.99, 799.99, 999.99, 1299.99, 1599.99, 1999.99],
      descriptions: [
        'Tecnologia de ponta com design moderno',
        'Alta performance e qualidade premium',
        'Ideal para trabalho e entretenimento',
        'Inovação e praticidade em um só produto',
        'Melhor custo-benefício do mercado'
      ]
    },
    casa: {
      names: [
        'Panela de Pressão', 'Liquidificador', 'Batedeira', 'Aspirador de Pó',
        'Ventilador', 'Ar Condicionado', 'Fogão', 'Geladeira', 'Micro-ondas',
        'Cafeteira', 'Ferro de Passar', 'Aspirador Robô', 'Purificador de Ar',
        'Luminária LED', 'Cortina Blackout', 'Tapete', 'Almofada Decorativa',
        'Quadro Decorativo', 'Vaso de Planta', 'Organizador de Cozinha',
        'Jogo de Panelas', 'Jogo de Talheres', 'Conjunto de Toalhas', 'Edredom',
        'Travesseiro Ortopédico'
      ],
      prices: [49.99, 79.99, 99.99, 149.99, 199.99, 299.99, 399.99, 499.99, 599.99, 799.99],
      descriptions: [
        'Praticidade e qualidade para seu lar',
        'Torne sua casa mais confortável',
        'Design moderno e funcional',
        'Essencial para o dia a dia',
        'Organização e estilo'
      ]
    },
    beleza: {
      names: [
        'Kit de Maquiagem', 'Paleta de Sombras', 'Batom', 'Base Líquida',
        'Pincéis de Maquiagem', 'Máscara Facial', 'Sérum Anti-idade',
        'Protetor Solar', 'Creme Hidratante', 'Shampoo e Condicionador',
        'Secador de Cabelo', 'Chapinha', 'Babyliss', 'Esmalte',
        'Perfume', 'Desodorante', 'Sabonete Facial', 'Tônico Facial',
        'Máscara Capilar', 'Óleo Corporal', 'Sabonete Líquido', 'Loção Pós-Barba',
        'Creme para Mãos', 'Hidratante Labial', 'Água Micelar'
      ],
      prices: [29.99, 39.99, 49.99, 59.99, 79.99, 99.99, 129.99, 149.99],
      descriptions: [
        'Realce sua beleza natural',
        'Produtos de alta qualidade',
        'Cuidado profissional em casa',
        'Resultados visíveis',
        'Beleza e bem-estar'
      ]
    },
    esportes: {
      names: [
        'Halteres', 'Esteira', 'Bicicleta Ergométrica', 'Colchonete',
        'Corda de Pular', 'Pesos de Tornozelo', 'Faixa Elástica',
        'Bola de Pilates', 'Kettlebell', 'Barra de Tração',
        'Tênis de Corrida', 'Roupas Esportivas', 'Garrafa Térmica',
        'Monitor Cardíaco', 'Relógio Esportivo', 'Mochila Esportiva',
        'Protetor Solar Esportivo', 'Suplemento Proteico', 'Shaker',
        'Toalha Esportiva', 'Caneleira', 'Luva de Treino', 'Corda de Pular',
        'Step', 'Anilha de Academia'
      ],
      prices: [49.99, 79.99, 99.99, 149.99, 199.99, 299.99, 399.99, 499.99, 799.99],
      descriptions: [
        'Equipamento profissional para treinos',
        'Alta qualidade e durabilidade',
        'Ideal para iniciantes e avançados',
        'Melhore seu desempenho',
        'Saúde e bem-estar'
      ]
    },
    moda: {
      names: [
        'Camiseta Básica', 'Calça Jeans', 'Vestido', 'Tênis Casual',
        'Bolsa Feminina', 'Relógio', 'Óculos de Sol', 'Jaqueta',
        'Moletom', 'Shorts', 'Saia', 'Blusa', 'Sapato Social',
        'Sandália', 'Chinelo', 'Meia', 'Cueca', 'Sutiã',
        'Pijama', 'Robe', 'Cachecol', 'Luvas', 'Gorro',
        'Cinto', 'Pulseira'
      ],
      prices: [29.99, 49.99, 79.99, 99.99, 129.99, 149.99, 199.99, 299.99],
      descriptions: [
        'Estilo e conforto',
        'Tendência da moda',
        'Qualidade premium',
        'Versatilidade e elegância',
        'Moda para todos os estilos'
      ]
    },
    automotivo: {
      names: [
        'Kit de Ferramentas', 'Compressor de Ar', 'Limpador de Para-brisa',
        'Cera para Carro', 'Tapete Automotivo', 'Capa de Volante',
        'Suporte para Celular', 'Carregador de Bateria', 'Multímetro',
        'Lanterna de Emergência', 'Kit de Primeiros Socorros', 'Extintor',
        'Cabo para Bateria', 'Filtro de Ar', 'Óleo de Motor',
        'Aditivo de Combustível', 'Limpador de Injeção', 'Pneu',
        'Bateria Automotiva', 'Farol LED', 'Alarme', 'Rastreador GPS',
        'Câmera de Ré', 'Sensor de Estacionamento', 'DVR para Carro'
      ],
      prices: [49.99, 79.99, 99.99, 149.99, 199.99, 299.99, 399.99, 499.99],
      descriptions: [
        'Manutenção e cuidado do seu veículo',
        'Segurança e qualidade',
        'Acessórios essenciais',
        'Proteção e durabilidade',
        'Performance e eficiência'
      ]
    }
  }

  const data = categoryData[category] || categoryData.eletrônicos
  const usedNames = new Set()

  for (let i = 0; i < count; i++) {
    let name, attempts = 0
    do {
      name = data.names[Math.floor(Math.random() * data.names.length)]
      attempts++
      if (attempts > 100) {
        name = `${data.names[0]} ${i + 1}`
        break
      }
    } while (usedNames.has(name))
    usedNames.add(name)

    const price = data.prices[Math.floor(Math.random() * data.prices.length)]
    const originalPrice = price * (1 + (Math.random() * 0.3 + 0.1))
    const discount = Math.floor(((originalPrice - price) / originalPrice) * 100)
    const rating = 4 + Math.random() * 1
    const reviews = Math.floor(Math.random() * 10000) + 1000

    // Tenta pegar produto real primeiro
    const realProduct = getRealProduct(store, category, i)
    
    if (realProduct) {
      // Usa produto real com link e imagem reais
      products.push({
        id: baseId + i,
        name: realProduct.name,
        description: realProduct.description || data.descriptions[Math.floor(Math.random() * data.descriptions.length)],
        price: realProduct.price,
        originalPrice: realProduct.originalPrice || realProduct.price * 1.2,
        discount: realProduct.originalPrice ? Math.floor(((realProduct.originalPrice - realProduct.price) / realProduct.originalPrice) * 100) : 0,
        rating: realProduct.rating,
        reviews: realProduct.reviews,
        category: category,
        store: store,
        image: realProduct.image, // Imagem real do produto
        link: realProduct.link // Link real do produto (adicione seu ID de afiliado na URL)
      })
    } else {
      // Fallback: gera produto genérico
      products.push({
        id: baseId + i,
        name: `${name} - ${store === 'amazon' ? 'Amazon' : store === 'mercadolivre' ? 'Mercado Livre' : 'Shopee'}`,
        description: data.descriptions[Math.floor(Math.random() * data.descriptions.length)],
        price: parseFloat(price.toFixed(2)),
        originalPrice: parseFloat(originalPrice.toFixed(2)),
        discount: discount,
        rating: parseFloat(rating.toFixed(1)),
        reviews: reviews,
        category: category,
        store: store,
        image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name.substring(0, 15))}&size=400&background=6C757D&color=fff&bold=true`,
        link: store === 'amazon' 
          ? `https://www.amazon.com.br/s?k=${encodeURIComponent(name)}&tag=SEU_ID_AMAZON`
          : store === 'mercadolivre'
          ? `https://lista.mercadolivre.com.br/${encodeURIComponent(name)}?matt_tool=SEU_ID_ML`
          : `https://shopee.com.br/search?keyword=${encodeURIComponent(name)}&affiliate_id=SEU_ID_SHOPEE`
      })
    }
  }

  return products
}

// Gerar produtos para Amazon
export const amazonProducts = {
  livros: generateProducts('amazon', 'livros', 25, 1000),
  eletrônicos: generateProducts('amazon', 'eletrônicos', 25, 2000),
  casa: generateProducts('amazon', 'casa', 25, 3000),
  beleza: generateProducts('amazon', 'beleza', 25, 4000),
  esportes: generateProducts('amazon', 'esportes', 25, 5000)
}

// Gerar produtos para Mercado Livre
export const mercadolivreProducts = {
  eletrônicos: generateProducts('mercadolivre', 'eletrônicos', 25, 6000),
  casa: generateProducts('mercadolivre', 'casa', 25, 7000),
  moda: generateProducts('mercadolivre', 'moda', 25, 8000),
  esportes: generateProducts('mercadolivre', 'esportes', 25, 9000),
  automotivo: generateProducts('mercadolivre', 'automotivo', 25, 10000)
}

// Gerar produtos para Shopee
export const shopeeProducts = {
  eletrônicos: generateProducts('shopee', 'eletrônicos', 25, 11000),
  moda: generateProducts('shopee', 'moda', 25, 12000),
  beleza: generateProducts('shopee', 'beleza', 25, 13000),
  casa: generateProducts('shopee', 'casa', 25, 14000),
  esportes: generateProducts('shopee', 'esportes', 25, 15000)
}

// Função para obter produtos de uma loja e categoria
export const getProductsByStoreAndCategory = (store, category) => {
  if (store === 'amazon') {
    return amazonProducts[category] || []
  } else if (store === 'mercadolivre') {
    return mercadolivreProducts[category] || []
  } else if (store === 'shopee') {
    return shopeeProducts[category] || []
  }
  return []
}

// Função para obter todas as categorias de uma loja
export const getCategoriesByStore = (store) => {
  if (store === 'amazon') {
    return Object.keys(amazonProducts)
  } else if (store === 'mercadolivre') {
    return Object.keys(mercadolivreProducts)
  } else if (store === 'shopee') {
    return Object.keys(shopeeProducts)
  }
  return []
}

