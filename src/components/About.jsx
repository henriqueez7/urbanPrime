import { CheckCircle2 } from 'lucide-react';
import { metrics } from '../data/content.js';
import { AnimatedSection } from './AnimatedSection.jsx';
import { SectionHeading } from './SectionHeading.jsx';
import styles from './About.module.css';
import shared from '../styles/shared.module.css';
import { cn } from '../utils/cn.js';

const aboutImage =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85';

export function About() {
  return (
    <AnimatedSection id="sobre" className={styles.section}>
      <div className={cn(shared.sectionShell, styles.aboutGrid)}>
        <div className={styles.imageColumn}>
          <img
            src={aboutImage}
            alt="Interior sofisticado de uma residencia de luxo"
            className={styles.image}
            loading="lazy"
          />
          <div className={styles.badge}>
            <p className={styles.badgeValue}>14</p>
            <p className={styles.badgeLabel}>anos de curadoria</p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Aurora Prime Estates"
            title="Uma imobiliaria de luxo com pensamento de consultoria patrimonial."
            text="Atuamos onde estetica, localizacao e inteligencia financeira se encontram. Nossa rede acessa oportunidades publicas e off-market com uma leitura criteriosa sobre estilo de vida, preservacao de capital e potencial de valorizacao."
          />

          <div className={styles.checks}>
            {['Atendimento direto com especialistas senior', 'Materiais de venda cinematograficos', 'Due diligence documental e comercial'].map(
              (item) => (
                <div key={item} className={styles.check}>
                  <CheckCircle2 size={19} className={styles.checkIcon} />
                  {item}
                </div>
              ),
            )}
          </div>

          <div className={styles.metrics}>
            {metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <p className={styles.metricValue}>{metric.value}</p>
                <p className={styles.metricLabel}>{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
