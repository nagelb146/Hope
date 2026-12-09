import { SectionHeading } from "./react-components.jsx";
import { renderReact } from "./render-react.js";

export function sectionHeading(eyebrow, title, copy = "", options = {}) {
  return renderReact(SectionHeading, { eyebrow, title, copy, ...options });
}
