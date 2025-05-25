import { ReactSVG } from "react-svg";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ButtonToAnchor from "@/pages/components/ButtonToAnchor";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";


export default function Header() {
 const { t } = useTranslation();
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

    useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    return () => {
      document.body.style.overflow = "";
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


  return(
    <>
    <header className={`ws-header ${visible ? '' : 'header-hidden'}`}>

      <Link className="lg:w-[350px] logo m-0" to="/">
        <ReactSVG src="/svg/logo.svg" />
        <h1>WeShre</h1>
      </Link>

      <nav className="nav-desktop !hidden xl:!flex">
        {/* <div className="menu-product" role="menu">
          <button className="btn-product">Product</button>
          <div className="submenu">
          <ul>
          <li role="menuitem">  
          <ButtonToAnchor anchor="/#AtoZ" navigationType="anchor" offset={30}>
          Event from A to Z
          </ButtonToAnchor>
          </li>
          <li role="menuitem"><Link to="#">Customized Space</Link></li>
          <li role="menuitem"><Link to="#">Profiles</Link></li>
          <li role="menuitem"><Link to="#">Payment & finance</Link></li>
          <li role="menuitem"><Link to="#">Dashboard</Link></li>
          </ul>
          </div>
          </div> */}
        <ButtonToAnchor anchor="/#discover" navigationType="anchor" offset={30}>
          Discover WeShre
        </ButtonToAnchor>
        <ButtonToAnchor anchor="/#dashboard" navigationType="anchor" offset={-30}>
          Dashboard
        </ButtonToAnchor>
        <Link to="https://studio.weshre.com">WeShre Studio</Link>
      </nav>


      <div className="header-right">
        <a href="https://apps.apple.com/be/app/weshre-srl/id1498342686" target="_blank" className=" !hidden xl:!flex btn-form btn-form--secondary border w-fit sm:px-30 py-8 text-12 items-center">
          <div className="flex justify-center items-center gap-8 -translate-x-[14px]">
            <ReactSVG src="/svg/appstore.svg" />
            App&nbsp;Store
          </div>
        </a>

        <a href="https://play.google.com/store/search?q=weshre&c=apps" target="_blank" className=" !hidden xl:!flex playstore btn-form btn-form--primary w-fit sm:px-30 text-12 py-8 items-center">
          <div className="flex justify-center items-center gap-8 -translate-x-[14px]">
            <ReactSVG src="/svg/playstore.svg" />
            Play&nbsp;Store
          </div>
        </a>
        <button className="xl:hidden ml-auto btn-burger" 
        onClick={() => {toggleMenu()}}
        aria-label="Open menu"
        title="Open menu">
          <ReactSVG src="/svg/burger.svg" />
        </button>
      </div>

    </header>


    {createPortal(
        // isMenuOpen && (
          <>
            <div className={`ws-backdrop-mobile ${isMenuOpen ? 'backdrop-open' : ''}`}></div>
            <nav className={`nav-mobile ${isMenuOpen ? 'menu-open' : ''}`}>
              <button className="btn-header btn-close ml-auto mt-25 mb-60" 
              onClick={() => {closeMenu()}}
              aria-label="Close menu"
              title="Close menu">
                <ReactSVG src="/svg/closeX.svg" />
              </button>
              <ButtonToAnchor className="nav-mobile__link" anchor="/#discover" navigationType="anchor" offset={30} closeMenu={closeMenu}>
                Discover WeShre
              </ButtonToAnchor>
              <ButtonToAnchor className="nav-mobile__link" anchor="/#dashboard" navigationType="anchor" offset={-30} closeMenu={closeMenu}>
                Dashboard
              </ButtonToAnchor>
              <Link className="nav-mobile__link" to="https://studio.weshre.com">WeShre Studio</Link>
              <div className="flex gap-10 justify-end mt-auto mb-150">
                <a href="https://apps.apple.com/be/app/weshre-srl/id1498342686" target="_blank" className="btn-form btn-form--secondary border w-fit sm:px-30 py-8 text-12 items-center">
                  <div className="flex justify-center items-center gap-8 -translate-x-[14px]">
                    <ReactSVG src="/svg/appstore.svg" />
                    App&nbsp;Store
                  </div>
                </a>
                <a href="https://play.google.com/store/search?q=weshre&c=apps" target="_blank" className="playstore btn-form btn-form--primary w-fit sm:px-30 text-12 py-8 items-center">
                  <div className="flex justify-center items-center gap-8 -translate-x-[14px]">
                    <ReactSVG src="/svg/playstore.svg" />
                    Play&nbsp;Store
                  </div>
                </a>
              </div>
            </nav>
          </>
        ,
        document.getElementById("backdrop-root")!
      )}
    </>
  )
}