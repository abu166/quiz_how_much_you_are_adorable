import { reasons } from '../data/quizContent';
import { FinalLetter } from './FinalLetter';
import { PathTimeline } from './PathTimeline';
import { ReasonsCarousel } from './ReasonsCarousel';
import styles from './ResultScreen.module.css';

type ResultScreenProps = {
  activeReasonIndex: number;
  expandedReasons: string[];
  onShuffleReason: () => void;
};

export function ResultScreen({
  activeReasonIndex,
  expandedReasons,
  onShuffleReason,
}: ResultScreenProps) {
  return (
    <section className={styles.layout}>
      <article className={styles.resultCard}>
        <div className={styles.resultGlow} aria-hidden="true" />
        <p className={styles.kicker}>Результат:</p>
        <h2 className={styles.score}>
          <span className={styles.scoreMain}>1000000</span>
          <span className={styles.scoreSuffix}>/10</span>
        </h2>
        <p className={styles.subtitle}>
          Официально самая милая, красивая и опасно очаровательная.
        </p>
      </article>

      <ReasonsCarousel
        reasons={reasons}
        activeIndex={activeReasonIndex}
        onShuffle={onShuffleReason}
      />

      {expandedReasons.length > 0 ? (
        <section className={styles.extraReasons}>
          {expandedReasons.map((reason) => {
            const index = reasons.indexOf(reason);

            return (
              <article key={`${index}-${reason}`} className={styles.extraReasonCard}>
                <span className={styles.extraReasonIndex}>{index + 1}</span>
                <p>{reason}</p>
              </article>
            );
          })}
        </section>
      ) : null}

      <FinalLetter />
      <PathTimeline currentStep="result" />
    </section>
  );
}
