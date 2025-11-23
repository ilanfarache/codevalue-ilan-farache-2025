import { Outlet, useParams } from "react-router-dom";
import ProductDetails from "../../componants/ProductDetails/ProductDetails";
import styles from "./ProductsLayout.module.css";
import NewProductForm from "../../componants/NewProductForm/NewProductForm";

export default function ProductsLayout() {

    const { id } = useParams();

    const isAdd = id === "new";
    const isOpen = Boolean(id);

    return (
        <div className={styles.layout}>


            <div className={styles.mainWrapper}>

                <header className={styles.header}>
                    My Store
                </header>

                <div className={styles.main}>
                    <Outlet context={{ zone: "list" }} />
                </div>

                {isOpen && (
                    <div className={styles.sidebar}>
                        <div className={styles.sidebarContent}>
                            {isAdd ? (
                                <NewProductForm />
                            ) : (
                                <ProductDetails />
                            )}
                        </div>
                    </div>
                )}



            </div>
        </div>
    );
}
