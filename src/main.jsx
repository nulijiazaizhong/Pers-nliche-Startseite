import React from "react";
import { createRoot } from "react-dom/client";
import "../css/style.css";
import { IntroPlayer } from "./IntroPlayer";
import { initPage } from "./initPage";

// 静态页交互：年份、滚动入场
initPage();

// Remotion 播放器
const mount = document.getElementById("intro-root");
if (mount) {
  createRoot(mount).render(
    <React.StrictMode>
      <IntroPlayer />
    </React.StrictMode>
  );
}
