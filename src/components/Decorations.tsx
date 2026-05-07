import styles from './Decorations.module.css';

type DecorationsProps = {
  variant?: 'page' | 'card';
};

export function Decorations({ variant = 'page' }: DecorationsProps) {
  return (
    <div className={variant === 'page' ? styles.pageDecor : styles.cardDecor} aria-hidden="true">
      <span className={`${styles.sparkle} ${styles.sparkleOne}`}>✦</span>
      <span className={`${styles.sparkle} ${styles.sparkleTwo}`}>✦</span>
      <span className={`${styles.sparkle} ${styles.sparkleThree}`}>✦</span>
      <span className={styles.moon} />
      <span className={styles.blob} />
      <span className={styles.envelope}>
        <span className={styles.envelopeHeart} />
      </span>
    </div>
  );
}
