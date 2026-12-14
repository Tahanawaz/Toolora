import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Locale-aware Link and router: they keep visitors inside their language folder. */
export const { Link, usePathname, useRouter } = createNavigation(routing);
