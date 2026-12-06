import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import { AnimatedRoutes } from "./components/AnimatedRoutes";
import { ArriveMoment } from "./components/ArriveMoment";
import { CookieBanner } from "./components/CookieBanner";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Seo } from "./components/Seo";
import { Watermark } from "./components/Watermark";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { LanguageProvider } from "./i18n/LanguageContext";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Seo />
          <ArriveMoment />
          <Watermark />
          <Header />
          <AnimatedRoutes />
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
