import { ReactSVG } from "react-svg";
import { Link } from "react-router-dom";
import BGHero from '/src/assets/images/background-hero.png?w=250;800;1200;1600;2400&format=webp&quality=90&as=srcset&imagetools';
import ButtonToAnchor from "./ButtonToAnchor";


export default function Footer() {
 
 
  return (
    <footer className="ws-footer">
      <figure className="bg-hero"> <img srcSet={BGHero} alt="" role="presentation" loading='lazy' /></figure>

      <div className="ws-footer__content">

        <div className="flex justify-between items-center lg:items-start">
          <Link to="/" className="ws-footer__logo">
            <ReactSVG src="/svg/logo.svg" />
            <h1>WeShre</h1>
          </Link>
          <div className="ws-footer__socials lg:!hidden items-center !pb-0 !h-full">
            <a href="mailto:info@weshre.com"><ReactSVG src="/svg/socials/email.svg" aria-label="Email" title="Email"/></a>
            <a href="https://be.linkedin.com/company/weshre" aria-label="Linkedin" title="Linkedin" target="_blank"><ReactSVG src="/svg/socials/linkedin.svg" /></a>
            <a href="https://www.instagram.com/we.shre/" aria-label="Instagram" title="Instagram" target="_blank"><ReactSVG src="/svg/socials/instagram.svg" /></a>
            <a href="https://www.facebook.com/weshre/" aria-label="Facebook" title="Facebook" target="_blank"><ReactSVG src="/svg/socials/facebook.svg" /></a>
          </div> 
        </div>
          <hr className="md:hidden"/>

        <div className="pages-links">
          <ul>
            <li><ButtonToAnchor anchor="/#discover" navigationType="anchor" offset={90}>Product</ButtonToAnchor></li>
            <li><Link to="/event-az/">Event from A - Z</Link></li>
            <li><Link to="/customized-space/">Customized Space</Link></li>
            <li><Link to="/profiles/">Profiles</Link></li>
            <li><Link to="/finances/">Payment & finance</Link></li>
            <li><ButtonToAnchor anchor="/#dashboard" navigationType="anchor" offset={10}>Dashboard</ButtonToAnchor></li>
          </ul>
          
          <ul>
            <li><Link to="/pricing/">Pricing</Link></li>
            <li><ButtonToAnchor anchor="/pricing/#fees" navigationType="anchor" offset={50}>Fees</ButtonToAnchor></li>
            <li><ButtonToAnchor anchor="/pricing/#plans" navigationType="anchor" offset={10}>Plans</ButtonToAnchor></li>
          </ul>

          <ul>
            <li>Legals</li>
            <li><Link to="/cookies/" target="_blank">Cookies</Link></li>
            <li><Link to="/terms/" target="_blank">Terms</Link></li>
            <li><Link to="/privacy/" target="_blank">Privacy</Link></li>
          </ul>

          <ul className="hidden lg:block">
            <li><Link to="https://studio.weshre.com">WeShre Studio</Link></li>
          </ul>

          
        </div>

         
      </div>

        <div className="ws-footer__footer">

          <div className="ws-footer__socials !hidden lg:!flex">
            <a href="mailto:info@weshre.com"><ReactSVG src="/svg/socials/email.svg" aria-label="Email" title="Email"/></a>
            <a href="https://be.linkedin.com/company/weshre" aria-label="Linkedin" title="Linkedin" target="_blank"><ReactSVG src="/svg/socials/linkedin.svg" /></a>
            <a href="https://www.instagram.com/we.shre/" aria-label="Instagram" title="Instagram" target="_blank"><ReactSVG src="/svg/socials/instagram.svg" /></a>
            <a href="https://www.facebook.com/weshre/" aria-label="Facebook" title="Facebook" target="_blank"><ReactSVG src="/svg/socials/facebook.svg" /></a>
          </div> 
          <div className="md:order-2">
            <h4 className="font-semibold text-16 mb-10">Download WeShre App :</h4>
            <div className="ws-footer__btn-stores">
              <a href="https://apps.apple.com/be/app/weshre-srl/id1498342686" target="_blank" className="btn-form btn-form--secondary border-2 w-fit sm:px-30 py-8 text-12 items-center">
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
          </div>
          <Link to="https://studio.weshre.com" className="text-16 font-semibold lg:hidden mt-30 pb-10">Discover WeShre Studio : <span className="block text-14 font-normal underline md:order-1">https://studio.weshre.com</span></Link>
        </div>
       
    </footer>
  );
}
