import SectionTitle from '../../components/ui/SectionTitle';
import { aboutParagraphs } from '../../data/about';
import { renderBold } from '../../utils/richText';

export default function AboutSection({ paragraphs = aboutParagraphs }) {
  return (
    <section className="section about" aria-labelledby="sobre-title">
      <SectionTitle id="sobre-title" align="center">Sobre Nós</SectionTitle>
      <div className="about__text">
        {paragraphs.map((p, i) => <p key={i}>{renderBold(p)}</p>)}
      </div>
    </section>
  );
}
