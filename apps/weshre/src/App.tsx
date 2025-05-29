import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';
import { useEffect } from 'react';

import '@repo/scss/index.scss';
import Privacy from './pages/Legals/Privacy';
import Cookies from './pages/Legals/Cookies';
import Terms from './pages/Legals/Terms';
import Home from './pages/Home/Home';
import EventAtoZ from './pages/EventAtoZ/EventAtoZ';
import CustomizedSpace from './pages/Customized-space/CustomizedSpace';
import DedicatedProfiles from './pages/Dedicated-profiles/DedicatedProfiles';
import Finances from './pages/Finances/Finances';
import Pricing from './pages/Pricing/Pricing';

function App() {

  useEffect(() => {
    const timer = setTimeout(() => {
      document.dispatchEvent(new Event('app-rendered'));
    }, 1000); 
    
    return () => clearTimeout(timer);
  }, []);

  return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/" element={<WelcomeLayout />} >
              <Route index element={<Home />} />
              <Route path="event-az/" element={<EventAtoZ />} />
              <Route path="customized-space/" element={<CustomizedSpace />} />
              <Route path="dedicated-profiles/" element={<DedicatedProfiles />} />
              <Route path="finances/" element={<Finances />} />
              <Route path="pricing/" element={<Pricing />} />
              <Route path="privacy/" element={<Privacy />} />
              <Route path="cookies/" element={<Cookies />} />
              <Route path="terms/" element={<Terms />} />
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
