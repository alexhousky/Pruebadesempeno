import styles from "./ComponenteTres.module.css";

export default function ComponenteTres({ titulo }) {
    return (
        <div className={styles.card}>
            <div className={styles.top}>COMPONENTE TRES</div>
            <div className={styles.bottom}>{titulo}</div>
        </div>
    );
}
