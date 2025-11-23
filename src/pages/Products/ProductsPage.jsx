import { useEffect, useState } from "react";
import ProductsList from "../../componants/ProductsList/ProductsList";
import ProductsListHeader from "../../componants/ProductsListHeader/ProductsListHeader";
import { useSelector } from "react-redux";
import { useDebounce } from "../../hooks/useDebouncedSearch";
import { sortProducts } from "../../utils/sortProducts";


export default function ProductsPage() {
    const products = useSelector((state) => state.product.products);

    const [filtered, setFiltered] = useState(products);

    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 300);


    useEffect(() => {
        setFiltered(products);
    }, [products]);

    useEffect(() => {
        handleSearch(debouncedSearch);
    }, [debouncedSearch]);

    const handleSearch = (text) => {
        const value = text.toLowerCase();

        const result = products.filter((p) =>
            p.name.toLowerCase().includes(value) ||
            p.description.toLowerCase().includes(value)
        );

        setFiltered(result);
    };

    const handleSort = (type) => {
        const sorted = sortProducts(filtered, type);

        setFiltered(sorted);
    };
    return (

        <div style={{ padding: "30px" }}>
            <ProductsListHeader
                onSearch={setSearch}
                onSort={handleSort}
            />

            <ProductsList products={filtered} />
        </div>

    );
}
