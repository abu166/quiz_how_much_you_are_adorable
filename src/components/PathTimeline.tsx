import type { QuizStep } from '../types';
import styles from './PathTimeline.module.css';

const steps: Array<{ id: QuizStep; label: string; icon: string }> = [
  { id: 'start', label: 'Старт', icon: '✉' },
  { id: 'question', label: 'Вопросы', icon: '?' },
  { id: 'analysis', label: 'Анализ', icon: '✦' },
  { id: 'result', label: 'Результат', icon: '♥' },
];

type PathTimelineProps = {
  currentStep: QuizStep;
};

export function PathTimeline({ currentStep }: PathTimelineProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <section className={styles.timelineCard}>
      <h3 className={styles.title}>Путь теста</h3>
      <div className={styles.steps}>
        {steps.map((step, index) => {
          const isActive = index <= currentIndex;

          return (
            <div key={step.id} className={styles.stepGroup}>
              <div className={`${styles.iconWrap} ${isActive ? styles.iconActive : ''}`}>{step.icon}</div>
              <span className={styles.label}>{step.label}</span>
              {index < steps.length - 1 ? <span className={styles.arrow}>→</span> : null}
            </div>
          );
        })}
      </div>
      <p className={styles.note}>Всего 7 вопросов и море комплиментов ✨</p>
    </section>
  );
}
