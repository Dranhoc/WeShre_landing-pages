import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';
import Welcome from './pages/Welcome';

import '@repo/scss/index.scss';
import Privacy from './pages/Privacy';
import Cookies from './pages/Cookies';
import Terms from './pages/Terms';

function App() {
  return (
        <BrowserRouter>
          <Routes>
            <Route path="/weshre" element={<WelcomeLayout />} >
              <Route index element={<Welcome />} />
              <Route path="/weshre/privacy" element={<Privacy />} />
              <Route path="/weshre/cookies" element={<Cookies />} />
              <Route path="weshre/terms" element={<Terms />} />
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
