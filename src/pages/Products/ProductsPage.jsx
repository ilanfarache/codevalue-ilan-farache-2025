import { useEffect, useState } from "react";
import ProductsList from "../../componants/ProductsList/ProductsList";
import ProductsListHeader from "../../componants/ProductsListHeader/ProductsListHeader";
import { useSelector } from "react-redux";
import { useDebounce } from "../../hooks/useDebouncedSearch";
import { sortProducts } from "../../utils/sortProducts";
import Pagination from "../../componants/Pagination/Pagination";


export default function ProductsPage() {
    const products = useSelector((state) => state.product.products);

    const [currentPage, setCurrentPage] = useState(1);
    const [filtered, setFiltered] = useState(products);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 300);

    const itemsPerPage = 5;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedProducts = filtered.slice(start, end);

    const totalPages = Math.ceil(filtered.length / itemsPerPage);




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

            <ProductsList products={paginatedProducts} />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={setCurrentPage}
            />
        </div>

    );
}
