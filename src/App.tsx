import { Route, Routes } from "react-router-dom";
import { css } from "../styled-system/css";
import { AboutPage } from "./pages/About/About";
import { ArticlesPage } from "./pages/Articles/Articles";
import { Header } from "./pages/components";
import { TopPage } from "./pages/Top/Top";
import { WorksPage } from "./pages/Works/Works";

export function App() {
  return (
    <div
      className={css({
        minHeight: "100vh",
        bg: "paper",
      })}
    >
      <Header />
      <Routes>
        <Route path="/" element={<TopPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/About" element={<AboutPage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/Articles" element={<ArticlesPage />} />
      </Routes>
    </div>
  );
}
