import styles from "./ButtonAction.module.css";

export default function ButtonAction({ type = "add", onClick, children }) {

    const classes = [styles.button];

    if (type === "add") classes.push(styles.add);
    if (type === "delete") classes.push(styles.delete);
    if (type === "save") classes.push(styles.save);

    return (
        <button className={classes.join(" ")} onClick={onClick}>
            {children}
        </button>
    );
}
