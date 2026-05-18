import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';
import shared from '../styles/shared.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={shared.sectionShell}>
        <div className={styles.footerGrid}>
          <div>
            <p className={styles.brand}>Aurora Prime Estates</p>
            <p className={styles.text}>
              Curadoria imobiliaria premium para residencias de arquitetura, coberturas e ativos
              raros em mercados selecionados.
            </p>
          </div>
          <div>
            <p className={styles.heading}>Contato</p>
            <div className={styles.contactList}>
              <p className={styles.contactItem}><Phone size={16} /> +55 11 99999-9999</p>
              <p className={styles.contactItem}><Mail size={16} /> concierge@auroraprime.com</p>
              <p className={styles.contactItem}><MapPin size={16} /> Sao Paulo, Brasil</p>
            </div>
          </div>
          <div>
            <p className={styles.heading}>Social</p>
            <div className={styles.socials}>
              {[Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className={styles.socialLink}
                  aria-label={index === 0 ? 'Instagram' : 'LinkedIn'}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 Aurora Prime Estates</p>
          <p>Privacidade | Termos | Compliance</p>
        </div>
      </div>
    </footer>
  );
}
