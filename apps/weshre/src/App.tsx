import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';
import Welcome from './pages/Welcome';
import { useEffect } from 'react';

import '@repo/scss/index.scss';
import Privacy from './pages/Privacy';
import Cookies from './pages/Cookies';
import Terms from './pages/Terms';

function App() {

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Application chargée - prête pour le prérendu');
      document.dispatchEvent(new Event('app-rendered'));
    }, 1000); 
    
    return () => clearTimeout(timer);
  }, []);
  return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/" element={<WelcomeLayout />} >
              <Route index element={<Welcome />} />
              <Route path="privacy/" element={<Privacy />} />
              <Route path="cookies/" element={<Cookies />} />
              <Route path="terms/" element={<Terms />} />
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
