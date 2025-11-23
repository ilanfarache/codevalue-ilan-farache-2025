import styles from "./Pagination.module.css";

export default function Pagination({ currentPage, totalPages, onChange }) {

    if (totalPages <= 1) return null;

    return (
        <div className={styles.pagination}>
            <button
                disabled={currentPage === 1}
                onClick={() => onChange(currentPage - 1)}
            >
                Prev
            </button>

            <span className={styles.info}>
                {currentPage} of {totalPages}
            </span>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onChange(currentPage + 1)}
            >
                Next
            </button>
        </div>
    );
}
