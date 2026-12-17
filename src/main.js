import { initTheme } from "./components/theme.js";
import { initLightbox } from "./components/lightbox.js";
import { initGrid } from "./components/grid.js";
import { initEnvironmentBadge } from "./components/badge.js";

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLightbox();
    initGrid();
    if (import.meta.env.VITE_ENVIRONMENT !== "prod") initEnvironmentBadge();
});
