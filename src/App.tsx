import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import LegalPage from "./pages/LegalPage";
import ServicePage from "./pages/ServicePage";
import AboutPage from "./pages/AboutPage";
import HowIWorkPage from "./pages/HowIWorkPage";
import NotFound from "./pages/NotFound";
import { aboutRoute, howRoute, legalRoutes, serviceRoutes } from "@/content/site";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { Preloader } from "@/components/site/Preloader";

export function AppRoutes() {
  return (
    <>
      <Preloader />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path={aboutRoute} element={<AboutPage />} />
        <Route path={howRoute} element={<HowIWorkPage />} />
        <Route path={serviceRoutes.therapy} element={<ServicePage key="therapy" service="therapy" />} />
        <Route path={serviceRoutes.coaching} element={<ServicePage key="coaching" service="coaching" />} />
        <Route path={legalRoutes.accessibility} element={<LegalPage doc="accessibility" />} />
        <Route path={legalRoutes.privacy} element={<LegalPage doc="privacy" />} />
        <Route path={legalRoutes.terms} element={<LegalPage doc="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}
