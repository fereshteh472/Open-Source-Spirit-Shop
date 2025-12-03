import { cn } from "@/lib/utils";
import { getFilterPillColor } from "@/utils";
import { MAGICAL_TYPES } from "@/utils/constants";
import Link from "next/link";

export function PotionFilters() {
    return <div className="flex flex-wrap gap-4">
        {MAGICAL_TYPES.map(({ id, icon, label }) => (
            <Link href={id === "all" ? "/" : `?type=${id}`} key={id} className={cn(
                `filter-pill flex items-center gap-2 rounded-full px-3 py-1 bg-linear-to-r to-transparent`, 
                getFilterPillColor(id)
                )}>
                {icon}
                {label}
            </Link>
        ))}
    </div>;
}
