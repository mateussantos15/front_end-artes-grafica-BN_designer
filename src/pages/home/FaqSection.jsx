import { useState } from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import FAQItem from '../../components/ui/FAQItem';
import Loading from '../../components/ui/Loading';
import EmptyState from '../../components/ui/EmptyState';
import useFetch from '../../hooks/useFetch';
import { contentService } from '../../services/contentService';

export default function FaqSection() {
  const { data, status, reload } = useFetch(contentService.getFaq);
  const [openId, setOpenId] = useState(null); // uma resposta aberta por vez
  const current = openId ?? data?.[0]?.id ?? null; // a 1ª começa aberta, como no protótipo

  return (
    <section className="section faq" aria-labelledby="faq-title">
      <SectionTitle id="faq-title" align="center" underline>Perguntas Frequentes</SectionTitle>
      {status === 'loading' && <Loading label="Carregando perguntas…" />}
      {status === 'error' && <EmptyState variant="error" title="Não foi possível carregar as perguntas." onAction={reload} />}
      {status === 'success' && data.length === 0 && <EmptyState title="Nenhuma pergunta cadastrada." />}
      {status === 'success' && data.length > 0 && (
        <div className="faq__list">
          {data.map((item) => (
            <FAQItem
              key={item.id}
              id={`faq-${item.id}`}
              question={item.question}
              answer={item.answer}
              open={current === item.id}
              onToggle={() => setOpenId(current === item.id ? 'none' : item.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
