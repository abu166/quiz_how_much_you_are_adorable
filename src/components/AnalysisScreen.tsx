import { analysisSteps } from '../data/quizContent';
import styles from './AnalysisScreen.module.css';

type AnalysisScreenProps = {
  visibleCount: number;
  progress: number;
};

const icons = ['✦', '♥', '☾', '⚠'];

export function AnalysisScreen({ visibleCount, progress }: AnalysisScreenProps) {
  return (
    <section className={styles.analysisCard}>
      <span className={styles.sparkleTop}>✦</span>
      <span className={styles.sparkleSide}>✦</span>
      <h2 className={styles.title}>Анализирую ответы…</h2>
      <div className={styles.lines}>
        {analysisSteps.map((line, index) => (
          <div
            key={line}
            className={`${styles.line} ${index < visibleCount ? styles.lineVisible : ''}`}
          >
            <span className={styles.icon}>{icons[index]}</span>
            <span>{line}</span>
          </div>
        ))}
      </div>

      <div className={styles.bottle} aria-hidden="true">
        <div className={styles.cork} />
        <div className={styles.liquid}>
          <span className={styles.bubbleOne} />
          <span className={styles.bubbleTwo} />
        </div>
        <div className={styles.heart} />
      </div>

      <div className={styles.progressArea}>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
        <p className={styles.progressLabel}>{Math.max(98, Math.round(progress))}%</p>
      </div>
    </section>
  );
}
