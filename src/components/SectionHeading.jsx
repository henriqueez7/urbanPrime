import styles from './SectionHeading.module.css';
import shared from '../styles/shared.module.css';
import { cn } from '../utils/cn.js';

export function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={cn(styles.heading, align === 'center' && styles.center)}>
      <p className={shared.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      {text ? <p className={styles.text}>{text}</p> : null}
    </div>
  );
}
