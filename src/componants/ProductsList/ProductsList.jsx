import { Link } from "react-router-dom";
import styles from "./ProductsList.module.css";
import ButtonAction from "../ButtonAction/ButtonAction";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../../store/slices/productSlice";

export default function ProductsList({ products }) {

    const dispatch = useDispatch();

    const onDelete = (e, idToDelete) => {
        e.preventDefault();
        e.stopPropagation();
        dispatch(deleteProduct(idToDelete));

    }
    return (
        <div className={styles.list}>
            {products && products.map((p) => (
                <Link to={`/products/${p.id}`} className={styles.detailsBtn} key={p.id} >
                    <div className={styles.item}>
                        <img src={p.image} alt={p.name} className={styles.image} />

                        <div className={styles.info}>
                            <h3 className={styles.name}>{p.name}</h3>
                            <p className={styles.description}>{p.description}</p>
                            <p className={styles.price}>{p.price}$</p>
                        </div>

                        <ButtonAction type="delete" onClick={(e) => onDelete(e, p.id)}>
                            delete
                        </ButtonAction>


                    </div>
                </Link>
            ))}
        </div>
    );
}
