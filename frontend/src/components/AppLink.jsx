import { Link } from "react-router-dom";
import { withSlash } from "../data/seo";

// Wraps react-router's Link to always resolve to the canonical trailing-slash URL —
// the prerendered build serves every route as `route/index.html`, so a link to the
// non-slash form causes an extra 301 hop (Apache's DirectorySlash) on every click and crawl.
export default function AppLink({ to, ...props }) {
  return <Link to={withSlash(to)} {...props} />;
}
