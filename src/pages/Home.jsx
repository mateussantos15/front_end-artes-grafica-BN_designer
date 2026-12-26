import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductsSection from './home/ProductsSection';
import AboutSection from './home/AboutSection';
import ReviewsSection from './home/ReviewsSection';
import FaqSection from './home/FaqSection';
import { productService } from '../services/productService';
import { ROUTES } from '../utils/constants';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      <ProductsSection id="destaques" title="Produtos em Destaque" fetcher={productService.getFeatured} moreTo={`${ROUTES.catalog}?secao=destaques`} />
      <AboutSection />
      <ProductsSection id="mais-vendidos" title="Mais Vendidos" fetcher={productService.getBestSellers} moreTo={`${ROUTES.catalog}?secao=mais-vendidos`} />
      <ReviewsSection />
      <FaqSection />
    </>
  );
}
