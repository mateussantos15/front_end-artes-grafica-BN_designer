// Formato PROVISÓRIO. As artes foram recortadas do protótipo; com a API, imageUrl virá do backend.
import d1 from '../assets/images/products/destaque-1.jpg';
import d2 from '../assets/images/products/destaque-2.jpg';
import d3 from '../assets/images/products/destaque-3.jpg';
import d4 from '../assets/images/products/destaque-4.jpg';
import v1 from '../assets/images/products/vendido-1.jpg';
import v2 from '../assets/images/products/vendido-2.jpg';
import v3 from '../assets/images/products/vendido-3.jpg';
import v4 from '../assets/images/products/vendido-4.jpg';

const make = (id, name, imageUrl) => ({ id, name, price: 20, rating: 5, imageUrl });

export const featuredProducts = [
  make('f1', 'Arte Digital Camiseta São Francisco', d1),
  make('f2', 'Arte Digital Camiseta Esportiva Brasil', d2),
  make('f3', 'Arte Digital Camiseta Personalizada com Nome e Número', d3),
  make('f4', 'Arte Digital Material de Campanha Política', d4),
  make('f5', 'Arte Digital Camiseta Religiosa', d1),
  make('f6', 'Arte Digital Camiseta Esportiva Verde e Amarela', d2),
  make('f7', 'Arte Digital Camiseta Preta e Branca com Nome', d3),
  make('f8', 'Arte Digital Kit de Campanha Eleitoral', d4),
];

export const bestSellerProducts = [
  make('b1', 'Arte Digital Dia dos Pais', v1),
  make('b2', 'Arte Digital Uniforme Esportivo Personalizado', v2),
  make('b3', 'Arte Digital Kit Uniforme de Futebol', v3),
  make('b4', 'Arte Digital Camiseta de Natal em Família', v4),
];
