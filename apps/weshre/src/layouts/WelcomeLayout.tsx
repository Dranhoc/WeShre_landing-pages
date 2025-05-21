import Footer from "@/pages/components/Footer";
import Header from "@/pages/components/Header";
import ScrollToTop from "@repo/hooks/ScrollToTop";
import { Outlet } from 'react-router-dom';


export default function Layout() {
  
  return (
        <>
        <div className='page-welcome'>
          <ScrollToTop />
          
          <Header />
          <Outlet />
          <Footer />
        </div>
        </>

  );
}