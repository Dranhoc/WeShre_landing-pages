import ScrollToTop from "@repo/hooks/ScrollToTop";
import { Outlet } from 'react-router-dom';


export default function Layout() {
  
  return (
        <>
        <div className='page-welcome'>
          <ScrollToTop />
          <Outlet />
        </div>
        </>

  );
}