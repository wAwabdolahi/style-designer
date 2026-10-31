import "./Listing.css";

export function FilterChips({ value, options, onChange, allLabel = "همه" }) {
    const items = [allLabel, ...options];

    return (
        <div className="filter-chips">
            {items.map((option) => {
                const isAll = option === allLabel;
                const selected = isAll ? value === "" : value === option;

                return (
                    <button
                        type="button"
                        key={option}
                        aria-pressed={selected}
                        onClick={() => onChange(isAll ? "" : option)}
                        className={`chip ${selected ? "chip-active" : "chip-idle"}`}
                    >
                        {option}
                    </button>
                );
            })}
        </div>
    );
}
