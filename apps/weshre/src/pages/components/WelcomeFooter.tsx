import { ReactSVG } from "react-svg";
import { Link } from "react-router-dom";


export default function LoginFooter(){
  return(
    <footer className="welcome-footer">
      <hr />
      <div className="f-content">

        <div className="f-content__links">
          <div className="logo">
            <ReactSVG src="/studio/svg/logo.svg" />
            <h1>WeShre</h1>
          </div>
          <Link to="https://www.weshre.com" target="_blank">What's WeShre</Link>
          <Link to="/weshre/cookies">Cookies</Link>
          <Link to="/weshre/terms">Terms</Link>
          <Link to="/weshre/privacy">Privacy</Link>
        </div>

        <div className="f-content__socials">
          <a href="mailto:info@weshre.com"><ReactSVG src="/studio/svg/socials/email.svg" /></a>
          <a href="https://be.linkedin.com/company/weshre" target="_blank"><ReactSVG src="/studio/svg/socials/linkedin.svg" /></a>
          <a href="https://www.instagram.com/we.shre/" target="_blank"><ReactSVG src="/studio/svg/socials/instagram.svg" /></a>
          <a href="https://www.facebook.com/weshre/" target="_blank"><ReactSVG src="/studio/svg/socials/facebook.svg" /></a>
        </div>

      </div>
    </footer>
  )
}