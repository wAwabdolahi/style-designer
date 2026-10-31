import { ArrowIcon } from "./ArrowIcon";
import { Collapse } from "./Collapse";
import { FilterChips } from "./FilterChips";
import "./Listing.css";

export function FilterDropdown({
    name,
    title,
    value,
    options,
    open,
    onToggle,
    onChange,
    closedDirection = "left",
    className = "",
}) {
    const panelId = `filter-options-${name}`;

    return (
        <div className={`filter-item ${className}`}>
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={panelId}
                className="filter-trigger"
            >
                {/* title first = right side in RTL, arrow second = left side */}
                <span>{title}</span>
                <ArrowIcon direction={open ? "down" : closedDirection} />
            </button>

            <Collapse open={open} id={panelId}>
                <FilterChips value={value} options={options} onChange={onChange} />
            </Collapse>
        </div>
    );
}
