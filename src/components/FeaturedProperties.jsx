import { ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { properties } from '../data/content.js';
import { AnimatedSection } from './AnimatedSection.jsx';
import { SectionHeading } from './SectionHeading.jsx';
import styles from './FeaturedProperties.module.css';
import shared from '../styles/shared.module.css';
import { cn } from '../utils/cn.js';

export function FeaturedProperties() {
  return (
    <AnimatedSection id="imoveis" className={styles.section}>
      <div className={shared.sectionShell}>
        <div className={styles.intro}>
          <SectionHeading
            eyebrow="Portfolio assinado"
            title="Imoveis escolhidos por raridade, arquitetura e valor patrimonial."
            text="Uma selecao enxuta, qualificada e constantemente atualizada para clientes que desejam comprar melhor."
          />
          <a href="#contato" className={cn(shared.ghostButton, styles.privateList)}>
            Solicitar lista privada
          </a>
        </div>

        <div className={styles.propertyGrid}>
          {properties.map((property, index) => (
            <motion.article
              key={property.title}
              className={styles.card}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <div className={styles.imageWrap}>
                <img
                  src={property.image}
                  alt={property.title}
                  className={styles.image}
                  loading="lazy"
                />
                <div className={styles.imageOverlay} />
                <button
                  type="button"
                  className={styles.detailsButton}
                  aria-label={`Ver detalhes de ${property.title}`}
                >
                  <ArrowUpRight size={19} />
                </button>
              </div>
              <div className={styles.body}>
                <div className={styles.location}>
                  <MapPin size={16} className={styles.locationIcon} />
                  {property.location}
                </div>
                <h3 className={styles.title}>{property.title}</h3>
                <p className={styles.specs}>{property.specs}</p>
                <p className={styles.price}>{property.price}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
