import { Link } from "react-router-dom";
import { CaretRight } from "@phosphor-icons/react";

// SEO-friendly breadcrumb trail. items: [{label, to?}]
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" data-testid="breadcrumbs">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
        <li>
          <Link to="/" className="hover:text-brand transition-colors">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <CaretRight size={12} className="text-slate-400" />
            {item.to ? (
              <Link to={item.to} className="hover:text-brand transition-colors">{item.label}</Link>
            ) : (
              <span className="text-brand">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
