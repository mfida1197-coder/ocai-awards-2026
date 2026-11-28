import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <p className={styles.eyebrow}>Nominations are open</p>
        <h1 className={styles.title}>OCAI Awards 2026</h1>
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.intro}>
          Every year we celebrate the innovators, volunteers, artists and teachers who quietly make
          their communities better. Browse the categories below and nominate someone who deserves to
          be recognised — or put yourself forward.
        </p>
      </div>
    </section>
  );
}
