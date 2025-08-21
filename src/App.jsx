import { Routes,Route } from "react-router-dom";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { Footer } from "./components/Footer";
import { CommentsPage } from "./pages/CommentsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SingleCommentPage } from "./pages/SingleCommentPage";

export function App() {
  return (
    <div className="App">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/comments/:id" element={<SingleCommentPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/comments" element={<CommentsPage />} />
      </Routes>

      <Footer />
    </div>
  );
}
