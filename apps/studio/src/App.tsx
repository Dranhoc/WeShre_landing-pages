import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';

import '@repo/scss/index.scss';
import './assets/scss/_ws-studio.scss';
import WSStudio from './pages/WSStudio';
import WSSServices from './pages/WSSServices';

export const baseURL = import.meta.env.BASE_URL;
export const repoURL = baseURL.split('/')[0];

function App() {
  return (
        <BrowserRouter>
          <Routes>
            <Route path={`${baseURL}/`} element={<WelcomeLayout />} >
              <Route index element={<WSStudio />} />
              <Route path={`${baseURL}/services/`} element={<WSSServices/>}/>
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
