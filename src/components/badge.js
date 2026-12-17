/**
 * Shows which environment this is, next to the page title. Only called outside production, so neither this nor
 * its styles are in the production build.
 */
export function initEnvironmentBadge() {
    const badge = document.createElement("span");
    badge.textContent = import.meta.env.VITE_ENVIRONMENT;
    badge.style.cssText =
        "margin-left:10px;padding:3px 8px;border-radius:8px;font-size:.8rem;vertical-align:middle;color:#1a202c;background:#ecb22e";
    document.querySelector("h1")?.append(badge);
}
