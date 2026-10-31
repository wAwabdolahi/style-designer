import "./Listing.css";

function HeartIcon({ filled }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.7 1.1 5.6 3 1.9-1.9 3.6-3 5.6-3C21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z" />
        </svg>
    );
}

const fitClass = {
    cover: "object-cover object-top", 
    contain: "object-contain object-center", 
};


export function ProductCard({
    product,
    favorite,
    onToggleFavorite,
    fit = "cover",
    mediaClass = "",
}) {
    return (
        <article className="product-card">
            <div className={`product-media ${mediaClass}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className={`product-img ${fitClass[fit]}`}
                />
                <button
                    type="button"
                    aria-label={
                        favorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
                    }
                    aria-pressed={favorite}
                    onClick={() => onToggleFavorite(product.id)}
                    className={`heart-btn ${favorite ? "heart-btn-active" : ""}`}
                >
                    <HeartIcon filled={favorite} />
                </button>
            </div>

            <h2 className="product-title">{product.name}</h2>
            <p className="product-meta">{product.subtitle}</p>
        </article>
    );
}
