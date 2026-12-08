import { SectionIcon } from 'components/SectionIcon';
import styles from './SectionHeading.module.css';

/* The halftone mark plus the light serif title every home section opens with. */
export const SectionHeading = ({ icon, children }) => (
  <div className={styles.head}>
    <SectionIcon name={icon} className={styles.icon} data-reveal-icon />
    <h2 className={styles.title}>{children}</h2>
  </div>
);
