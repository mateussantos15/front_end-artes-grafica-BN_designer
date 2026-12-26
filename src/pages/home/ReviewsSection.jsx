import SectionTitle from '../../components/ui/SectionTitle';
import Carousel from '../../components/ui/Carousel';
import TestimonialCard from '../../components/ui/TestimonialCard';
import Loading from '../../components/ui/Loading';
import EmptyState from '../../components/ui/EmptyState';
import useFetch from '../../hooks/useFetch';
import { reviewService } from '../../services/reviewService';

export default function ReviewsSection() {
  const { data, status, error, reload } = useFetch(reviewService.getAll);

  return (
    <section className="section reviews" aria-labelledby="avaliacoes-title">
      <SectionTitle id="avaliacoes-title" align="center" underline>Avaliação dos Clientes</SectionTitle>
      {status === 'loading' && <Loading label="Carregando avaliações…" />}
      {status === 'error' && <EmptyState variant="error" title="Não foi possível carregar as avaliações." message={error?.userMessage} onAction={reload} />}
      {status === 'success' && data.length === 0 && <EmptyState title="Ainda não há avaliações." />}
      {status === 'success' && data.length > 0 && (
        <Carousel label="Avaliações dos clientes" autoPlay className="reviews__carousel">
          {data.map((r, i) => <TestimonialCard key={r.id} review={r} index={i} />)}
        </Carousel>
      )}
    </section>
  );
}
