import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { navItems } from '../data/content.js';
import styles from './Navbar.module.css';
import shared from '../styles/shared.module.css';
import { cn } from '../utils/cn.js';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(styles.header, scrolled ? styles.scrolled : 'bg-transparent')}
    >
      <nav className={cn(shared.sectionShell, styles.nav)}>
        <a href="#" className={styles.brand} aria-label="Aurora Prime Estates">
          <span className={styles.brandMark}>A</span>
          <span>
            <span className={styles.brandName}>Aurora Prime</span>
            <span className={styles.brandSuffix}>Estates</span>
          </span>
        </a>

        <div className={styles.desktopLinks}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contato" className={cn(shared.premiumButton, styles.desktopCta)}>
          Consultoria privada
        </a>

        <button
          type="button"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          className={styles.mobileToggle}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <motion.div
          className={styles.mobilePanel}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
        >
          <div className={cn(shared.sectionShell, styles.mobileInner)}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className={cn(shared.premiumButton, styles.mobileCta)}
              onClick={() => setIsOpen(false)}
            >
              Consultoria privada
            </a>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
