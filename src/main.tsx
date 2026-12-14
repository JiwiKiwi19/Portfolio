import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
