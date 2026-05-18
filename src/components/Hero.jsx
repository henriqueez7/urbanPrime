import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { heroStats } from '../data/content.js';
import styles from './Hero.module.css';
import shared from '../styles/shared.module.css';
import { cn } from '../utils/cn.js';

const heroImage =
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2200&q=90';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section className={styles.hero}>
      <motion.div className={styles.imageWrap} style={{ y }}>
        <img
          src={heroImage}
          alt="Mansao contemporanea iluminada ao entardecer"
          className={styles.image}
        />
      </motion.div>
      <div className={styles.overlaySide} />
      <div className={styles.overlayBottom} />
      <div className={styles.goldLine} />

      <div className={cn(shared.sectionShell, styles.content)}>
        <div className={styles.copy}>
          <motion.p
            className={shared.eyebrow}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Imoveis premium sob curadoria privada
          </motion.p>
          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
          >
            Propriedades raras para uma vida extraordinaria.
          </motion.h1>
          <motion.p
            className={styles.text}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24 }}
          >
            Uma imobiliaria boutique para compradores, investidores e proprietarios que exigem
            precisao, discricao e uma experiencia a altura do patrimonio.
          </motion.p>
          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36 }}
          >
            <a href="#imoveis" className={shared.premiumButton}>
              Ver portfolio <ArrowRight size={18} />
            </a>
            <a href="#contato" className={shared.ghostButton}>
              Agendar consultoria
            </a>
          </motion.div>
        </div>
      </div>

      <div className={cn(shared.sectionShell, styles.statsShell)}>
        <div className={styles.statsGrid}>
          {heroStats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className={styles.stat}>
                <Icon className={styles.statIcon} size={22} />
                <p className={styles.statValue}>{item.value}</p>
                <p className={styles.statLabel}>{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
