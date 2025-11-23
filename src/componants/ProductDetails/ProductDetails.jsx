import styles from "./Productdetails.module.css";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { updateProduct } from "../../store/slices/productSlice";
import ButtonAction from "../../componants/ButtonAction/ButtonAction";
import { validateProduct } from "../../utils/validations/productValidation";

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const products = useSelector((state) => state.product.products);

    const current = products.find((p) => p.id === id);

    const [product, setProduct] = useState(null);
    const [formErrors, setFormErrors] = useState({});

    useEffect(() => {
        if (current) setProduct({ ...current });
    }, [current]);

    if (!product) return <div>Loading...</div>;

    const handleSave = () => {
        const { isValid, errors } = validateProduct(product, false);
        if (!isValid) {
            setFormErrors(errors);
            return;
        }
        dispatch(updateProduct(product));
        navigate("/products");
    };

    return (
        <div className={styles.container}>
            <button
                className={styles.closeButton}
                onClick={() => navigate("/products")}
            >
                ✕
            </button>

            <h2>{product.name}</h2>

            <div className={styles.imageWrapper}>
                <img
                    src={product.image}
                    alt={product.name}
                    className={styles.image}
                />
            </div>

            <div className={styles.form}>

                <label>
                    Name:
                    <input
                        type="text"
                        value={product.name}
                        onChange={(e) =>
                            setProduct({ ...product, name: e.target.value })
                        }
                    />
                    {formErrors.name && (
                        <span className={styles.error}>{formErrors.name}</span>
                    )}
                </label>

                <label>
                    Description:
                    <textarea
                        value={product.description}
                        onChange={(e) =>
                            setProduct({ ...product, description: e.target.value })
                        }
                    />
                    {formErrors.description && (
                        <span className={styles.error}>{formErrors.description}</span>
                    )}
                </label>

                <label>
                    $ Price:
                    <input
                        type="number"
                        value={product.price}
                        onChange={(e) =>
                            setProduct({ ...product, price: Number(e.target.value) })
                        }
                    />
                    {formErrors.price && (
                        <span className={styles.error}>{formErrors.price}</span>
                    )}
                </label>

                <span className={styles.creationDate}>
                    Created on:{product.creationDate}
                </span>

                <ButtonAction type="save" onClick={handleSave}>
                    Save
                </ButtonAction>
            </div>
        </div>
    );
}
