import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { PromotoresListas } from "./PromotoresListas";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PromotoresListas />
  </StrictMode>,
);
