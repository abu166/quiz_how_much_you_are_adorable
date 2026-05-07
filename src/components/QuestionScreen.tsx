import type { Question } from '../types';
import styles from './QuestionScreen.module.css';

type QuestionScreenProps = {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswerId: string | null;
  onBack: () => void;
  onSelectAnswer: (answerId: string) => void;
};

export function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswerId,
  onBack,
  onSelectAnswer,
}: QuestionScreenProps) {
  const progress = ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <button type="button" className={styles.backButton} onClick={onBack} aria-label="Назад">
          ←
        </button>
        <div className={styles.progressMeta}>
          <p className={styles.progressText}>Вопрос {questionIndex + 1} из {totalQuestions}</p>
          <div className={styles.progressTrack} aria-hidden="true">
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
            <span className={styles.progressSparkle}>✦</span>
          </div>
        </div>
      </header>

      <article className={styles.questionCard}>
        <h2 className={styles.title}>{question.prompt}</h2>
        <div className={styles.answerList}>
          {question.answers.map((answer) => {
            const isSelected = answer.id === selectedAnswerId;

            return (
              <button
                key={answer.id}
                type="button"
                className={`${styles.answerButton} ${isSelected ? styles.answerSelected : ''}`}
                onClick={() => onSelectAnswer(answer.id)}
              >
                <span className={`${styles.badge} ${isSelected ? styles.badgeSelected : ''}`}>
                  {answer.id}
                </span>
                <span className={styles.answerLabel}>{answer.label}</span>
                <span className={`${styles.answerSparkle} ${isSelected ? styles.answerSparkleVisible : ''}`}>
                  ✦
                </span>
              </button>
            );
          })}
        </div>
      </article>
    </section>
  );
}
