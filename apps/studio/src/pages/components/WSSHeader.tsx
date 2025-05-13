import { ReactSVG } from "react-svg"
import { Link} from "react-router-dom";
import { useScrollToAnchor } from "@repo/hooks/useScrollToAnchor";
import { useState, useEffect } from "react";

export default function WSSHeader(){
  const { navigateToAnchor, scrollToElement } = useScrollToAnchor();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);
  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isVisible = prevScrollPos > currentScrollPos || currentScrollPos < 10;
      
      setPrevScrollPos(currentScrollPos);
      setVisible(isVisible);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prevScrollPos]);
  
  return (
    <header className={`${visible ? '' : 'header-hidden'}`}>

      <div className="header-left">
        <Link to="/" className="logo m-0">
          <ReactSVG src="/studio/svg/logo.svg" />
          <h1>WeShre Studio</h1>
        </Link>
      </div>


      <nav className={`${isMenuOpen ? 'menu-open backdrop-mobile h-screen' : ''}`}>

        <button className="btn-header btn-close lg:hidden ml-auto mt-25 mb-60" onClick={() => {closeMenu();}}>
          <ReactSVG src="/studio/svg/closeX.svg"/>
        </button>

        <Link className="btn-header" onClick={closeMenu} to="/studio/services">Our services</Link>

        <button className="self-end btn-header" 
          onClick={() => {
            navigateToAnchor('studio/#about-us', { offset: 10 });
            closeMenu();
          }}>About us
        </button>

        <Link className="btn-header" onClick={closeMenu} to="/weshre/">WeShre</Link>

        <button
          className="btn-studio w-fit ml-auto mt-60 lg:!hidden"
          onClick={() => {
            scrollToElement('contact', { offset: 40 });
            closeMenu();
          }}>
          <span>Let's discuss</span><ReactSVG src="/studio/svg/double-chevron-right.svg" />
        </button>

      </nav>


      <div className="header-right">
        <button
          className="btn-studio !hidden lg:!flex"
          onClick={() => scrollToElement('contact', { offset: 40 })}>
          <span>Let's discuss</span>
          <ReactSVG src="/studio/svg/double-chevron-right.svg" />
        </button>
        <button
          className="lg:hidden ml-auto"
          onClick={toggleMenu}>
          <ReactSVG src="/studio/svg/burger.svg" />
        </button>
      </div>

    </header>
  )
}