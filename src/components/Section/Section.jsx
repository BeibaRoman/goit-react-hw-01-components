import styles from "./Section.module.css";

function Section({ number, title, children }) {
  return (
    <section className={styles.section}>
      <div className={styles.label}>
        <span className={styles.number}>{number}</span>
        <span className={styles.title}>{title}</span>
      </div>
      {children}
    </section>
  );
}

export default Section;
