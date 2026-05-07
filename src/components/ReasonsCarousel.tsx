import styles from './ReasonsCarousel.module.css';

type ReasonsCarouselProps = {
  reasons: string[];
  activeIndex: number;
  onShuffle: () => void;
};

export function ReasonsCarousel({ reasons, activeIndex, onShuffle }: ReasonsCarouselProps) {
  const activeReason = reasons[activeIndex];
  const visibleDots = 6;
  const dotStart = Math.floor(activeIndex / visibleDots) * visibleDots;
  const dotItems = reasons.slice(dotStart, dotStart + visibleDots);

  return (
    <section className={styles.wrapper}>
      <h3 className={styles.title}>100 причин, почему ты прекрасна</h3>
      <article key={activeIndex} className={styles.reasonCard}>
        <div className={styles.reasonBadge}>{activeIndex + 1}</div>
        <p className={styles.reasonText}>{activeReason}</p>
      </article>

      <div className={styles.dots} aria-label="Навигация по комплиментам">
        {dotItems.map((_, index) => {
          const actualIndex = dotStart + index;
          const isActive = actualIndex === activeIndex;

          return <span key={actualIndex} className={`${styles.dot} ${isActive ? styles.dotActive : ''}`} />;
        })}
      </div>

      <button type="button" className={styles.button} onClick={onShuffle}>
        Получить ещё один комплимент ✨
      </button>
    </section>
  );
}
