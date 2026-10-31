import { FilterBar } from "../Components/Listing/FilterBar";
import { Pagination } from "../Components/Listing/Pagination";
import { ProductGrid } from "../Components/Listing/ProductGrid";
import { useListing } from "../Components/Listing/useListing";
import { products, styleFilters } from "../data/styleProducts";
import "../Components/Listing/Listing.css";

export function ProductListing() {
    const listing = useListing(products, styleFilters, 15);

    return (
        <main dir="rtl" className="listing-page">
            <FilterBar
                filters={styleFilters}
                values={listing.values}
                onChange={listing.setFilter}
                onClear={listing.clearFilters}
            />

            <ProductGrid
                products={listing.visible}
                favorites={listing.favorites}
                onToggleFavorite={listing.toggleFavorite}
            />

            <Pagination
                currentPage={listing.currentPage}
                totalPages={listing.totalPages}
                onGoTo={listing.goTo}
            />
        </main>
    );
}
