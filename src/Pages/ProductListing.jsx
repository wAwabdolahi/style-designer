import { useSearchParams } from "react-router";
import { FilterBar } from "../Components/Listing/FilterBar";
import { Pagination } from "../Components/Listing/Pagination";
import { ProductGrid } from "../Components/Listing/ProductGrid";
import { useListing } from "../Components/Listing/useListing";
import { ageOptions, products, styleFilters } from "../data/styleProducts";
import "../Components/Listing/Listing.css";

// /trends           -> everything
// /trends?age=کودک  -> opens with the age filter already set (used by the home page buttons)
export function ProductListing() {
    const [searchParams] = useSearchParams();
    const ageParam = searchParams.get("age");
    const initialAge = ageOptions.includes(ageParam) ? ageParam : "";

    // key: when the address changes, the page starts again with the new starting filter
    return <ListingContent key={initialAge} initialAge={initialAge} />;
}

function ListingContent({ initialAge }) {
    const listing = useListing(products, styleFilters, 15, initialAge ? { age: initialAge } : {});

    return (
        <main dir="rtl" className="listing-page">
            <FilterBar
                filters={styleFilters}
                values={listing.values}
                onChange={listing.setFilter}
                onClear={listing.clearFilters}
                // when a filter comes preselected, show it so the user sees what is applied
                defaultOpenFilters={initialAge ? ["age"] : []}
                defaultMobileOpen={Boolean(initialAge)}
            />

            <ProductGrid
                products={listing.visible}
                favorites={listing.favorites}
                onToggleFavorite={listing.toggleFavorite}
                getHref={() => "/outfit"}
            />

            <Pagination
                currentPage={listing.currentPage}
                totalPages={listing.totalPages}
                onGoTo={listing.goTo}
            />
        </main>
    );
}
