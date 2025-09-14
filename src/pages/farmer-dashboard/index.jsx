import React, { useEffect } from 'react';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import VoiceAssistant from '../../components/ui/VoiceAssistant';
import WelcomeCard from './components/WelcomeCard';
import WeatherCard from './components/WeatherCard';
import QuickAccessGrid from './components/QuickAccessGrid';
import AlertsPanel from './components/AlertsPanel';
import RecommendationsCard from './components/RecommendationsCard';
import StatsOverview from './components/StatsOverview';

const FarmerDashboard = () => {
  useEffect(() => {
    // Set page title
    document.title = 'Farmer Dashboard - AgroSarthi';
    
    // Auto-refresh dashboard data every 5 minutes
    const refreshInterval = setInterval(() => {
      // In real app, this would trigger data refresh
      console.log('Dashboard data refreshed');
    }, 5 * 60 * 1000);

    return () => clearInterval(refreshInterval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      
      <main className="container mx-auto px-4 py-6 space-y-8">
        {/* Welcome Section */}
        <section>
          <WelcomeCard />
        </section>

        {/* Stats Overview */}
        <section>
          <StatsOverview />
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Quick Access */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-6">
                Quick Access
              </h2>
              <QuickAccessGrid />
            </section>
          </div>

          {/* Right Column - Weather & Alerts */}
          <div className="space-y-6">
            <WeatherCard />
            <AlertsPanel />
          </div>
        </div>

        {/* AI Recommendations */}
        <section>
          <RecommendationsCard />
        </section>
      </main>

      {/* Voice Assistant */}
      <VoiceAssistant />
    </div>
  );
};

export default FarmerDashboard;