import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomeFeed from './pages/HomeFeed';
import EventDetails from './pages/EventDetails';
import GoLive from './pages/GoLive';
import Profile from './pages/Profile';
import Layout from './components/Layout';
import { AppProvider } from './context/AppContext';

const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="bg-gray-50 dark:bg-dark-bg min-h-screen font-sans">
        <HashRouter>
          <Layout>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<HomeFeed />} />
                <Route path="/event/:id" element={<EventDetails />} />
                <Route path="/go-live" element={<GoLive />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </AnimatePresence>
          </Layout>
        </HashRouter>
      </div>
    </AppProvider>
  );
};

export default App;
