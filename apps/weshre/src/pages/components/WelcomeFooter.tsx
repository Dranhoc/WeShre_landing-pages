import { ReactSVG } from "react-svg";
import { Link } from "react-router-dom";
import { baseURL, repoURL } from "@/App";

export default function LoginFooter(){
  const updatedRepoURL = window.location.href.includes("localhost") ? "http://localhost:5173" : repoURL;
  const weshreURL = updatedRepoURL + '/landing-pages' + '/weshre';
  
  return(
    <footer className="welcome-footer">
      <hr />
      <div className="f-content">

        <div className="f-content__links">
          <div className="logo">
            <ReactSVG src={`${baseURL}/svg/logo.svg`} />
            <h1>WeShre</h1>
          </div>
          <Link to="https://www.weshre.com" target="_blank">What's WeShre</Link>
          <Link to={`${weshreURL}/cookies`}>Cookies</Link>
          <Link to={`${weshreURL}/terms`}>Terms</Link>
          <Link to={`${weshreURL}/privacy`}>Privacy</Link>
        </div>

        <div className="f-content__socials">
          <a href="mailto:info@weshre.com"><ReactSVG src={`${weshreURL}/svg/socials/email.svg`} /></a>
          <a href="https://be.linkedin.com/company/weshre" target="_blank"><ReactSVG src={`${weshreURL}/svg/socials/linkedin.svg`} /></a>
          <a href="https://www.instagram.com/we.shre/" target="_blank"><ReactSVG src={`${weshreURL}/svg/socials/instagram.svg`} /></a>
          <a href="https://www.facebook.com/weshre/" target="_blank"><ReactSVG src={`${weshreURL}/svg/socials/facebook.svg`} /></a>
        </div>

      </div>
    </footer>
  )
}