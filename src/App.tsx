import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { WorkflowDiscoveryPage } from './pages/services/WorkflowDiscoveryPage';
import { AiWorkflowDesignPage } from './pages/services/AiWorkflowDesignPage';
import { IntegrationPage } from './pages/services/IntegrationPage';
import { DocumentIntakePage } from './pages/services/DocumentIntakePage';
import { ProcurementRoutingPage } from './pages/services/ProcurementRoutingPage';
import { MonitoringExceptionsPage } from './pages/services/MonitoringExceptionsPage';
import { ServiceDetailPage } from './pages/services/ServiceDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { OurApproachPage } from './pages/OurApproachPage';
import { WorkPage } from './pages/WorkPage';
import { InsightsOverviewPage } from './pages/InsightsOverviewPage';
import { ApprovalGatesArticlePage } from './pages/insights/ApprovalGatesArticlePage';
import { WriteExceptionsArticlePage } from './pages/insights/WriteExceptionsArticlePage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPrivacyPage } from './pages/LegalPrivacyPage';

// Scroll to top helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            {/* Services */}
            <Route path="/services" element={<ServicesOverviewPage />} />
            <Route path="/services/workflow-discovery-and-mapping" element={<WorkflowDiscoveryPage />} />
            <Route path="/services/ai-workflow-design-with-approval-gates" element={<AiWorkflowDesignPage />} />
            <Route path="/services/crm-email-and-api-integration" element={<IntegrationPage />} />
            <Route path="/services/document-intake-invoice-reconciliation" element={<DocumentIntakePage />} />
            <Route path="/services/procurement-and-contract-routing" element={<ProcurementRoutingPage />} />
            <Route path="/services/monitoring-exceptions-and-maintenance" element={<MonitoringExceptionsPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            
            {/* Core Pages */}
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/approach" element={<OurApproachPage />} />
            <Route path="/work" element={<WorkPage />} />
            
            {/* Insights */}
            <Route path="/insights" element={<InsightsOverviewPage />} />
            <Route path="/insights/approval-gates-stop-the-workflow" element={<ApprovalGatesArticlePage />} />
            <Route path="/insights/write-the-exceptions-before-you-time-the-happy-path" element={<WriteExceptionsArticlePage />} />
            
            {/* Practice & Legal */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faqs" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPrivacyPage />} />
            
            {/* 404 Fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
