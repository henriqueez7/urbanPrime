import { Quote } from 'lucide-react';
import { testimonials } from '../data/content.js';
import { AnimatedSection } from './AnimatedSection.jsx';
import { SectionHeading } from './SectionHeading.jsx';
import styles from './Testimonials.module.css';
import shared from '../styles/shared.module.css';

export function Testimonials() {
  return (
    <AnimatedSection id="depoimentos" className={styles.section}>
      <div className={shared.sectionShell}>
        <SectionHeading
          eyebrow="Clientes"
          title="Confianca construida com discricao e resultados."
          align="center"
        />

        <div className={styles.testimonialGrid}>
          {testimonials.map((item) => (
            <article key={item.name} className={styles.card}>
              <Quote className={styles.icon} size={28} />
              <p className={styles.quote}>{item.quote}</p>
              <div className={styles.divider} />
              <p className={styles.name}>{item.name}</p>
              <p className={styles.role}>{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
