export function sortProducts(products, sortBy) {
    if (sortBy === "date-desc") {
        return [...products].sort((a, b) => new Date(b.creationDate) - new Date(a.creationDate));
    }

    if (sortBy === "date-asc") {
        return [...products].sort((a, b) => new Date(a.creationDate) - new Date(b.creationDate));
    }

    if (sortBy === "name-asc") {
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === "name-desc") {
        return [...products].sort((a, b) => b.name.localeCompare(a.name));
    }

    return products;
}
