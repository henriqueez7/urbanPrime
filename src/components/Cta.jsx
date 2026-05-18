import { MessageCircle } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection.jsx';
import styles from './Cta.module.css';
import shared from '../styles/shared.module.css';
import { cn } from '../utils/cn.js';

export function Cta() {
  return (
    <AnimatedSection id="contato" className={styles.section}>
      <div className={shared.sectionShell}>
        <div className={styles.panel}>
          <div className={styles.media} />
          <div className={styles.overlay} />
          <div className={styles.content}>
            <p className={shared.eyebrow}>Consultoria privada</p>
            <h2 className={styles.title}>
              Receba uma selecao sob medida para o seu proximo movimento.
            </h2>
            <p className={styles.text}>
              Converse com um consultor senior e descubra propriedades premium alinhadas ao seu
              perfil, estilo de vida e estrategia patrimonial.
            </p>
            <a
              href="https://wa.me/5511999999999?text=Ola,%20quero%20uma%20consultoria%20imobiliaria%20premium"
              className={cn(shared.premiumButton, styles.button)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
