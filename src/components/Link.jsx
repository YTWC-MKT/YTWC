import { forwardRef } from "react";
import { Link as RouterLink } from "react-router-dom";
import { withSlash } from "../data/seo";

// The static host serves every route as `route/index.html`, so the canonical URL
// always ends in "/". Emitting the slash form in every internal href avoids a 301
// hop on each click/crawl and keeps ranking signals on one URL.
const toSlashForm = (to) => {
  if (typeof to !== "string" || !to.startsWith("/")) return to;
  const [, pathPart, rest] = to.match(/^([^?#]*)(.*)$/);
  return withSlash(pathPart) + rest;
};

const Link = forwardRef(function Link({ to, ...props }, ref) {
  return <RouterLink ref={ref} to={toSlashForm(to)} {...props} />;
});

export default Link;
