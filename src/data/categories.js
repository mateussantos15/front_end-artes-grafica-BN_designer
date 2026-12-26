// Artes dos cards em src/assets/images/categories (sem texto: o nome é renderizado pelo CategoryCard).
// Com a API, o backend envia imageUrl; basta manter este formato.
import cat1 from '../assets/images/categories/esportivos.jpg';
import cat2 from '../assets/images/categories/religiosas.jpg';
import cat3 from '../assets/images/categories/logos.jpg';
import cat4 from '../assets/images/categories/abadas.jpg';
import cat5 from '../assets/images/categories/nono-ano-terceirao.jpg';
import cat6 from '../assets/images/categories/flyers-eventos.jpg';
import cat7 from '../assets/images/categories/designer-produtos-servicos.jpg';
import cat8 from '../assets/images/categories/natal-ano-novo.jpg';
import cat9 from '../assets/images/categories/fachadas.jpg';
import cat10 from '../assets/images/categories/politica.jpg';
import cat11 from '../assets/images/categories/pesca-caca.jpg';
import cat12 from '../assets/images/categories/agro.jpg';
import cat13 from '../assets/images/categories/interclasse.jpg';
import cat14 from '../assets/images/categories/datas-especiais.jpg';
import cat15 from '../assets/images/categories/ilustracao.jpg';
import cat16 from '../assets/images/categories/artesanato.jpg';
import cat17 from '../assets/images/categories/publicidade.jpg';

export const categories = [
  { id: 'c1', slug: 'esportivos', name: 'Esportivos', imageUrl: cat1 },
  { id: 'c2', slug: 'religiosas', name: 'Religiosas', imageUrl: cat2 },
  { id: 'c3', slug: 'logos', name: 'Logos', imageUrl: cat3 },
  { id: 'c4', slug: 'abadas', name: 'Abadás', imageUrl: cat4 },
  { id: 'c5', slug: 'nono-ano-terceirao', name: '9º Ano/Terceirão', imageUrl: cat5 },
  { id: 'c6', slug: 'flyers-eventos', name: 'Flyers/Eventos', imageUrl: cat6 },
  { id: 'c7', slug: 'designer-produtos-servicos', name: 'Designer Produtos/Serviços', imageUrl: cat7 },
  { id: 'c8', slug: 'natal-ano-novo', name: 'Natal/Ano Novo', imageUrl: cat8 },
  { id: 'c9', slug: 'fachadas', name: 'Fachadas', imageUrl: cat9 },
  { id: 'c10', slug: 'politica', name: 'Política', imageUrl: cat10 },
  { id: 'c11', slug: 'pesca-caca', name: 'Pesca/Caça', imageUrl: cat11 },
  { id: 'c12', slug: 'agro', name: 'Agro', imageUrl: cat12 },
  { id: 'c13', slug: 'interclasse', name: 'Interclasse', imageUrl: cat13 },
  { id: 'c14', slug: 'datas-especiais', name: 'Datas Especiais', imageUrl: cat14 },
  { id: 'c15', slug: 'ilustracao', name: 'Ilustração', imageUrl: cat15 },
  { id: 'c16', slug: 'artesanato', name: 'Artesanato', imageUrl: cat16 },
  { id: 'c17', slug: 'publicidade', name: 'Publicidade', imageUrl: cat17 },
];
