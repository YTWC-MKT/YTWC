import { COMPANY, mapsPlaceLink } from "../data/site";
import { track } from "../lib/track";

// The studio address as a link that opens the exact pin in Google Maps.
export default function AddressLink({ children, className = "" }) {
  return (
    <a
      href={mapsPlaceLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("directions_click", { location: "address" })}
      className={`hover:text-gold hover:underline underline-offset-4 transition-colors ${className}`}
    >
      {children ?? COMPANY.address.full}
    </a>
  );
}
