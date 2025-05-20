import React from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async'


interface WelcomeProps {
}

const Welcome: React.FC<WelcomeProps> = () => {

  const { t } = useTranslation();

  return (
  <>
      <Helmet>
        <title>WeShre - Welcome</title>
        <meta name="description" content="Page de présentation de l'application WeShre" />
        <meta property="og:title" content="Welcome to WeShre" />
      </Helmet>

      <div className="welcome">
        <div className="welcome__text">
          <h1>The <span className="text-gradient">360°</span> Social Event Platform</h1>
          <h2>{t('login.social_network')}</h2>
        </div>
        <figure className="welcome__picture">
          <div className="decor-blur"></div>
          <img src="img/welcome-bg-iphone.png" alt="Smartphone Banger Party" />
        </figure>
      </div>

  </>
   
  );
};

export default Welcome;