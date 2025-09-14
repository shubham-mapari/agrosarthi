import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MarketPricesPage from './pages/market-prices';
import FarmerDashboard from './pages/farmer-dashboard';
import WeatherForecast from './pages/weather-forecast';
import PestDiseaseDetection from './pages/pest-disease-detection';
import AIChatAssistant from './pages/ai-chat-assistant';
import SoilHealthAnalysis from './pages/soil-health-analysis';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIChatAssistant />} />
        <Route path="/market-prices" element={<MarketPricesPage />} />
        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
        <Route path="/weather-forecast" element={<WeatherForecast />} />
        <Route path="/pest-disease-detection" element={<PestDiseaseDetection />} />
        <Route path="/ai-chat-assistant" element={<AIChatAssistant />} />
        <Route path="/soil-health-analysis" element={<SoilHealthAnalysis />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
