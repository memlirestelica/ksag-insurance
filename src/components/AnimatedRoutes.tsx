import { useLayoutEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { easeOut } from "../motion";
import { AboutPage } from "../pages/AboutPage";
import { AccountingPage } from "../pages/AccountingPage";
import { ContactPage } from "../pages/ContactPage";
import { CreditPage } from "../pages/CreditPage";
import { HealthComparePage } from "../pages/HealthComparePage";
import { HomePage } from "../pages/HomePage";
import { ImprintPage } from "../pages/ImprintPage";
import { InsurancePage } from "../pages/InsurancePage";
import { PrivacyPage } from "../pages/PrivacyPage";
import { ProductsPage } from "../pages/ProductsPage";
import { RecommendPage } from "../pages/RecommendPage";
import { StatusPage } from "../pages/StatusPage";
import { TaxPage } from "../pages/TaxPage";

function ScrollReset() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function LegacyProductRedirect({ base }: { base: string }) {
  const { slug } = useParams();
  return <Navigate to={slug ? `${base}#${slug}` : base} replace />;
}

export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <main>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          className="page-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.1, ease: easeOut } }}
          transition={{ duration: 0.18, ease: easeOut }}
        >
          <ScrollReset />
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/uber-uns" element={<AboutPage />} />
            <Route path="/krankenkassenvergleich" element={<HealthComparePage />} />
            <Route path="/privatkunden" element={<ProductsPage kind="private" />} />
            <Route path="/privatkunden/:slug" element={<LegacyProductRedirect base="/privatkunden" />} />
            <Route path="/firmenkunden" element={<ProductsPage kind="business" />} />
            <Route path="/firmenkunden/:slug" element={<LegacyProductRedirect base="/firmenkunden" />} />
            <Route path="/versicherungen" element={<InsurancePage />} />
            <Route path="/buchhaltung" element={<AccountingPage />} />
            <Route path="/buchhaltung/:slug" element={<LegacyProductRedirect base="/buchhaltung" />} />
            <Route path="/privatkredit" element={<CreditPage />} />
            <Route path="/sponsoring" element={<StatusPage page="sponsoring" />} />
            <Route path="/jobs" element={<StatusPage page="jobs" />} />
            <Route path="/steuerberatung" element={<TaxPage />} />
            <Route path="/empfehlen" element={<RecommendPage />} />
            <Route path="/kontakt" element={<ContactPage />} />
            <Route path="/datenschutz" element={<PrivacyPage />} />
            <Route path="/impressum" element={<ImprintPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
