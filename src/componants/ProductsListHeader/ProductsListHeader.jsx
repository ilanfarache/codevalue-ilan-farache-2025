import { useState } from "react";
import styles from "./ProductsListHeader.module.css";
import ButtonAction from "../ButtonAction/ButtonAction";
import { useNavigate } from "react-router-dom";

export default function ProductsListHeader({ onSearch, onSort }) {


    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        if (onSearch) onSearch(value);
    };

    const handleSort = (e) => {
        if (onSort) onSort(e.target.value);
    };

    return (
        <div className={styles.header}>

            <ButtonAction type="add" onClick={() => navigate("/products/new")}>
                Add +
            </ButtonAction>

            <input
                type="text"
                placeholder="search product by name or description..."
                value={search}
                onChange={handleSearch}
                className={styles.search}
            />

            <select className={styles.select} onChange={handleSort}>
                <option value="">Sort By</option>
                <option value="name-asc">Name : A → Z</option>
                <option value="name-desc">Name : Z → A</option>
                <option value="date-desc">Date: newest first</option>
                <option value="date-asc">Date: oldest first</option>
            </select>

        </div>
    );
}
