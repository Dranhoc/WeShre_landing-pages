import WelcomeFooter from '@/pages/components/WelcomeFooter';
import WelcomeHeader from '@/pages/components/WelcomeHeader';
import WelcomePage from '@/pages/WelcomePage';
import React, { useEffect, useState } from 'react';

type ViewType = 'welcome' | 'signin' | 'signup' | 'complete-profile';

const Welcome: React.FC = () => {
  const [currentView] = useState<ViewType>('welcome');

  useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  
    return () => clearTimeout(timeout);
  }, [currentView]);

  const navigateTo = (view: ViewType) => {
    alert('Coming soon');
    // navigate(view);
  };

  return (

    <>
      <WelcomeHeader
        currentView={currentView}
        onSignInClick={() => navigateTo('signin')}
        onSignUpClick={() => navigateTo('signup')}
      />
      <main>
        <WelcomePage />
      </main>
      <WelcomeFooter />
    </>
  );
};

export default Welcome;