import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WelcomeLayout from '@/layouts/WelcomeLayout';

import '@repo/scss/index.scss';
import './assets/scss/_ws-studio.scss';
import WSStudio from './pages/WSStudio';
import WSSServices from './pages/WSSServices';

function App() {
  return (
        <BrowserRouter>
          <Routes>
            <Route path="/studio/" element={<WelcomeLayout />} >
              <Route path="/studio/" element={<WSStudio />} />
              <Route path="/studio/services/" element={<WSSServices/>}/>
            </Route>
          </Routes>
        </BrowserRouter>
  );
}

export default App;
