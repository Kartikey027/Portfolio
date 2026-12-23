import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
const root = document.getElementById("root");
const app = <App path={location.pathname.replace(/\/$/, "") || "/"} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
