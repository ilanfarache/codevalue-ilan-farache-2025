import styles from "./NewProductForm.module.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { addProduct } from "../../store/slices/productSlice";
import ButtonAction from "../../componants/ButtonAction/ButtonAction";
import { validateProduct } from "../../utils/validations/productValidation";
import DefaultImage from "../../assets/products/sneakers-1.png";
import { v4 as uuid } from "uuid";

export default function NewProductForm() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [product, setProduct] = useState({
        id: uuid(),
        name: "",
        description: "",
        price: "",
        creationDate: new Date().toISOString().split("T")[0],
        image: DefaultImage,
    });

    const [formErrors, setFormErrors] = useState({});

    const handleCreate = () => {
        const { isValid, errors } = validateProduct(product, false);

        if (!isValid) {
            setFormErrors(errors);
            return;
        }

        dispatch(addProduct(product));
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

            <h2>New Product</h2>

            <div className={styles.imageWrapper}>
                <img
                    src={DefaultImage}
                    alt="default product"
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
                            setProduct({
                                ...product,
                                price: Number(e.target.value),
                            })
                        }
                    />
                    {formErrors.price && (
                        <span className={styles.error}>{formErrors.price}</span>
                    )}
                </label>


                <ButtonAction type="save" onClick={handleCreate}>
                    Create
                </ButtonAction>

            </div>
        </div>
    );
}
