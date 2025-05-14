import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';
import Welcome from './pages/Welcome';

import '@repo/scss/index.scss';
import Privacy from './pages/Privacy';
import Cookies from './pages/Cookies';
import Terms from './pages/Terms';

export const baseURL = import.meta.env.BASE_URL;
export const repoURL = baseURL.split('/')[0];

function App() {
  return (
        <BrowserRouter>
          <Routes>
            <Route path={`${baseURL}`} element={<WelcomeLayout />} >
              <Route index element={<Welcome />} />
              <Route path={`${baseURL}privacy`} element={<Privacy />} />
              <Route path={`${baseURL}cookies`} element={<Cookies />} />
              <Route path={`${baseURL}terms`} element={<Terms />} />
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
