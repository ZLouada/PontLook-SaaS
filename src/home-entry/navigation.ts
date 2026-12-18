// A static landing document navigates using browser history and native links.
export const usePathname = () => window.location.pathname;
const router = { push: (href: string) => window.location.assign(href) };
export const useRouter = () => router;
