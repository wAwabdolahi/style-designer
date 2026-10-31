import arrowIcon from "../../assets/chevron-black.png";
import "./Listing.css";
const rotation = {
    down: "rotate-0",
    left: "rotate-90",
    up: "rotate-180",
    right: "-rotate-90",
};
export function ArrowIcon({ direction = "right", className = "" }) {
    return (
        <img
            src={arrowIcon}
            alt=""
            aria-hidden="true"
            className={`arrow ${rotation[direction]} ${className}`}
        />
    );
}
