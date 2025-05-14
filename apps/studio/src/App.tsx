import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';

import '@repo/scss/index.scss';
import './assets/scss/_ws-studio.scss';
import WSStudio from './pages/WSStudio';
import WSSServices from './pages/WSSServices';

function App() {
  return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/"element={<WelcomeLayout />} >
              <Route index element={<WSStudio />} />
              <Route path="services" element={<WSSServices/>}/>
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
