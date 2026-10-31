import { ProductCard } from "./ProductCard";
import "./Listing.css";

export function ProductGrid({
    products,
    favorites,
    onToggleFavorite,
    fit,
    mediaClass,
    emptyText = "محصولی با این فیلترها پیدا نشد.",
}) {
    if (products.length === 0) {
        return <p className="listing-empty">{emptyText}</p>;
    }

    return (
        <section className="listing-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    favorite={favorites.includes(product.id)}
                    onToggleFavorite={onToggleFavorite}
                    fit={fit}
                    mediaClass={mediaClass}
                />
            ))}
        </section>
    );
}
