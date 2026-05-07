import { Decorations } from './Decorations';
import styles from './StartScreen.module.css';

type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <section className={styles.startCard}>
      <Decorations />
      <div className={styles.content}>
        <p className={styles.kicker}>Тест:</p>
        <h1 className={styles.title}>насколько ты прекрасна?</h1>
        <div className={styles.divider}>
          <span />
          <i>♥</i>
          <span />
        </div>
        <p className={styles.subtitle}>
          Я провёл серьёзное исследование. Результаты могут тебя удивить.
        </p>
        <button type="button" className={styles.button} onClick={onStart}>
          Начать тест
        </button>
        <p className={styles.note}>Внимание: тест максимально честный, почти научный.</p>
      </div>
    </section>
  );
}
