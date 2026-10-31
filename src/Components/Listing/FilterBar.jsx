import { useState } from "react";
import { ArrowIcon } from "./ArrowIcon";
import { ClearFiltersButton } from "./ClearFiltersButton";
import { Collapse } from "./Collapse";
import { FilterDropdown } from "./FilterDropdown";
import "./Listing.css";

export function FilterBar({
    filters,
    values,
    onChange,
    onClear,
    closedDirection = "left",
    children,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openFilters, setOpenFilters] = useState([]);

    const toggleFilter = (name) =>
        setOpenFilters((current) =>
            current.includes(name)
                ? current.filter((item) => item !== name)
                : [...current, name]
        );

    const handleClear = () => {
        onClear();
        setOpenFilters([]);
    };

    return (
        <section className="listing-panel">
            {/* Mobile header */}
            <div className="flex items-center justify-between md:hidden">
                <button
                    type="button"
                    onClick={() => setMobileOpen((current) => !current)}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-filters"
                    className="mobile-toggle"
                >
                    <span aria-hidden="true">☷</span>
                    فیلتر ها
                    <ArrowIcon direction={mobileOpen ? "up" : "down"} />
                </button>
                <ClearFiltersButton onClick={handleClear} />
            </div>

            {/* Filters row: dropdowns on one side, actions pinned to the top */}
            <div className="md:flex md:items-start md:gap-6">
                <Collapse
                    open={mobileOpen}
                    id="mobile-filters"
                    className="smooth-collapse-md-open md:min-w-0 md:flex-1"
                >
                    <div className="filter-list">
                        {filters.map((filter) => (
                            <FilterDropdown
                                key={filter.name}
                                name={filter.name}
                                title={filter.title}
                                options={filter.options}
                                value={values[filter.name]}
                                open={openFilters.includes(filter.name)}
                                onToggle={() => toggleFilter(filter.name)}
                                onChange={(value) => onChange(filter.name, value)}
                                closedDirection={closedDirection}
                                className={filter.className}
                            />
                        ))}
                    </div>
                </Collapse>

                <div className="filter-actions">
                    <ClearFiltersButton onClick={handleClear} />
                    {children}
                </div>
            </div>
        </section>
    );
}
