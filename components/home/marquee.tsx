import { Pizza } from "lucide-react";
import { menuCategories } from "@/lib/types";

/** A decorative scrolling strip; the same list is linked properly further down. */
export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-[#b83227] py-4 text-white">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {[...menuCategories, ...menuCategories].map((category, index) => (
              <li key={`${category}-${index}`} className="flex items-center gap-8 pr-8 text-sm font-semibold tracking-wide whitespace-nowrap uppercase">
                {category}
                <Pizza className="size-4 text-amber-200" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
