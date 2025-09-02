import ComponenteTres from "./ComponenteTres";
import styles from "./ComponenteDos.module.css";

export default function ComponenteDos() {
    return (
        <section className={styles.wrapper}>
            <div className={styles.center}>
                <ComponenteTres titulo="h" />
                <ComponenteTres titulo="o" />
                <ComponenteTres titulo="l" />
                <ComponenteTres titulo="a" />
            </div>
            <div className={styles.footer}>COMPONENTE DOS</div>
        </section>
    );
}

