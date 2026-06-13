import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TripProvider } from './context/TripContext';
import Navbar from './components/Navbar';
import DiscoverPage from './pages/DiscoverPage';
import DestinationPage from './pages/DestinationPage';
import TripPage from './pages/TripPage';
import BudgetPage from './pages/BudgetPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <TripProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<DiscoverPage />} />
          <Route path="/destination/:code" element={<DestinationPage />} />
          <Route path="/trip" element={<TripPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </BrowserRouter>
    </TripProvider>
  );
}

export default App;
