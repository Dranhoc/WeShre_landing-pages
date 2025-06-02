import { ReactSVG } from "react-svg";
import { Link } from "react-router-dom";
import BGHero from '/src/assets/images/background-hero.png?w=250;800;1200;1600;2400&format=webp&quality=90&as=srcset&imagetools';


export default function Footer() {
 
  // const isStudioPage =
  //   window.location.href.includes('/landing-pages/studio') ||
  //   window.location.hostname === 'studio.weshre.com' ||      
  //   window.location.hostname === 'www.studio.weshre.com';
 
  // const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  //   const isStudioRoot = window.location.pathname === '/landing-pages/studio' || 
  //                        window.location.pathname === '/landing-pages/studio/';
    
  //   if (window.location.pathname === '/' || isStudioRoot) {
  //     e.preventDefault();
  //     console.log('Already on root, just scrolling...');
      
  //     const main = document.querySelector("main");
  //     if (main && main.scrollHeight > main.clientHeight) {
  //       console.log('Scrolling main element');
  //       main.scrollTo({ top: 0, behavior: "smooth" });
  //     } else {
  //       console.log('Scrolling window');
  //       window.scrollTo({ top: 0, behavior: "smooth" });
  //     }
  //   }

  // };
 
  return (
    <footer className="ws-footer">
      <figure className="bg-hero"> <img srcSet={BGHero} alt="" role="presentation" loading='lazy' /></figure>

      <div className="ws-footer__content">

        <Link to="/" className="ws-footer__logo">
          <ReactSVG src="/svg/logo.svg" />
          <h1>WeShre</h1>
        </Link>

        <div className="ws-footer__socials">
          <a href="mailto:info@weshre.com"><ReactSVG src="/svg/socials/email.svg" aria-label="Email" title="Email"/></a>
          <a href="https://be.linkedin.com/company/weshre" aria-label="Linkedin" title="Linkedin" target="_blank"><ReactSVG src="/svg/socials/linkedin.svg" /></a>
          <a href="https://www.instagram.com/we.shre/" aria-label="Instagram" title="Instagram" target="_blank"><ReactSVG src="/svg/socials/instagram.svg" /></a>
          <a href="https://www.facebook.com/weshre/" aria-label="Facebook" title="Facebook" target="_blank"><ReactSVG src="/svg/socials/facebook.svg" /></a>
        </div> 

      </div>
          <div className="ws-footer__btn-stores">
            <a href="https://apps.apple.com/be/app/weshre-srl/id1498342686" target="_blank" className="btn-form btn-form--secondary border w-fit sm:px-30 py-8 text-12 items-center">
              <div className="flex justify-center items-center gap-8 -translate-x-[14px]">
                <ReactSVG src="/svg/appstore.svg" />
                App&nbsp;Store
              </div>
            </a>
            <a href="https://play.google.com/store/search?q=weshre&c=apps" target="_blank" className="playstore btn-form btn-form--primary w-fit sm:px-30 text-12 py-8 items-center">
              <div className="playstore-svg flex justify-center items-center gap-8 -translate-x-[14px]">
                <ReactSVG src="/svg/playstore.svg" />
                Play&nbsp;Store
              </div>
            </a>
          </div>
          {/* <Link to="https://www.weshre.com" target="_blank">What's WeShre</Link>
          <Link to="/cookies/">Cookies</Link>
          <Link to="/terms/">Terms</Link>
          <Link to="/privacy/">Privacy</Link> */}
       
    </footer>
  );
}
