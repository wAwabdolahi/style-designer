import { useState } from "react";

const emptyValues = (filters) =>
    Object.fromEntries(filters.map((filter) => [filter.name, ""]));

export function useListing(products, filters, pageSize = 15) {
    const [values, setValues] = useState(() => emptyValues(filters));
    const [favorites, setFavorites] = useState([]);
    const [page, setPage] = useState(1);

    const setFilter = (name, value) => {
        setValues((current) => ({ ...current, [name]: value }));
        setPage(1);
    };

    const clearFilters = () => {
        setValues(emptyValues(filters));
        setPage(1);
    };

    const toggleFavorite = (id) => {
        setFavorites((current) =>
            current.includes(id)
                ? current.filter((favoriteId) => favoriteId !== id)
                : [...current, id]
        );
    };

    const filtered = products.filter((product) =>
        filters.every(
            (filter) => !values[filter.name] || product[filter.field] === values[filter.name]
        )
    );

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const goTo = (nextPage) => {
        setPage(Math.max(1, Math.min(totalPages, nextPage)));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return {
        values,
        setFilter,
        clearFilters,
        favorites,
        toggleFavorite,
        visible,
        currentPage,
        totalPages,
        goTo,
    };
}
