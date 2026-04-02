import "@/App.css";
import "./styles/Landing.css";
import "./styles/Header.css";
import "./styles/Pages.css";
import "./styles/Wings.css";
import "./styles/MarketingPackages.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Landing from "./pages/Landing";
import Programs from "./pages/Programs";
import AboutUs from "./pages/AboutUs";
import Partnerships from "./pages/Partnerships";
import Contact from "./pages/Contact";
import AdministrativeWing from "./pages/AdministrativeWing";
import SocialImpactWing from "./pages/SocialImpactWing";
import TakeAction from "./pages/TakeAction";
import NotFound from "./pages/NotFound";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/wings/administrative" element={<AdministrativeWing />} />
          <Route path="/wings/social-impact" element={<SocialImpactWing />} />
          <Route path="/take-action" element={<TakeAction />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
