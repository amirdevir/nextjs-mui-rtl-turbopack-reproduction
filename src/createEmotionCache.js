import rtlPlugin from "@mui/stylis-plugin-rtl";
import { createEmotionCache } from "@mui/material-nextjs/v16-pagesRouter";

export function createRtlCache() {
    return createEmotionCache({
        key: "muirtl",
        enableCssLayer: true,
        stylisPlugins: [rtlPlugin],
    });
}