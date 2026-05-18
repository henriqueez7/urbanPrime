import { motion } from 'framer-motion';
import { differentials } from '../data/content.js';
import { AnimatedSection } from './AnimatedSection.jsx';
import { SectionHeading } from './SectionHeading.jsx';
import styles from './Differentials.module.css';
import shared from '../styles/shared.module.css';

export function Differentials() {
  return (
    <AnimatedSection id="diferenciais" className={styles.section}>
      <div className={shared.sectionShell}>
        <SectionHeading
          eyebrow="Metodo boutique"
          title="Cada decisao e conduzida com criterio, silencio e excelencia."
          text="Do primeiro contato a assinatura, a experiencia foi desenhada para compradores e vendedores de alto padrao."
          align="center"
        />

        <div className={styles.differentialGrid}>
          {differentials.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className={styles.card}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
              >
                <div className={styles.iconBox}>
                  <Icon size={22} />
                </div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
