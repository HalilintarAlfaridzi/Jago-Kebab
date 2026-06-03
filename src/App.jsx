import { Route, Routes } from "react-router-dom";
import Footer from "./components/common/Footer.jsx";
import Navbar from "./components/common/Navbar.jsx";
import FloatingGrabOrder from "./components/order/FloatingGrabOrder.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Gallery from "./pages/Gallery.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import MenuDetail from "./pages/MenuDetail.jsx";
import Promo from "./pages/Promo.jsx";

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:slug" element={<MenuDetail />} />
          <Route path="/promo" element={<Promo />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <FloatingGrabOrder />
    </div>
  );
}

export default App;
