import React from "react";
import { createRoot } from "react-dom/client";
import { IntroPlayer } from "./IntroPlayer";
import { initPage } from "./initPage";

initPage();

const mount = document.getElementById("intro-root");
if (mount) {
  createRoot(mount).render(
    <React.StrictMode>
      <IntroPlayer />
    </React.StrictMode>
  );
}
