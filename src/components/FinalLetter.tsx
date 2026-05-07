import { Decorations } from './Decorations';
import styles from './FinalLetter.module.css';

export function FinalLetter() {
  return (
    <section className={styles.letterCard}>
      <Decorations variant="card" />
      <div className={styles.content}>
        <h3 className={styles.title}>А если серьёзно, ты правда очень особенная для меня.</h3>
        <p className={styles.text}>
          Мне нравится не только то, как ты выглядишь, но ещё больше то, какая ты.
          Твой характер, твоя энергия, твоя улыбка, твои реакции и то, как рядом с
          тобой становится легче.
        </p>
      </div>
    </section>
  );
}
