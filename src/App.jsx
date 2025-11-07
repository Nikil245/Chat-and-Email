import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import Sidebar from './components/Sidebar';
import ChatSection from './components/ChatSection';
import EmailSection from './components/EmailSection';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeScreen, setActiveScreen] = useState('welcome'); // welcome, login, signup, app
  const [activeSection, setActiveSection] = useState('chat');

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setActiveScreen('app');
    }
  }, []);

  const logInUser = (user, isNewUser = false) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setActiveScreen('app');
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setActiveScreen('welcome');
  };

  return (
    <>
      {activeScreen === 'welcome' && (
        <WelcomeScreen
          onLoginClick={() => setActiveScreen('login')}
          onSignupClick={() => setActiveScreen('signup')}
        />
      )}

      {activeScreen === 'login' && (
        <LoginForm
          onLogin={logInUser}
          onShowSignup={() => setActiveScreen('signup')}
          onBackToWelcome={() => setActiveScreen('welcome')}
        />
      )}

      {activeScreen === 'signup' && (
        <SignupForm
          onSignup={logInUser}
          onShowLogin={() => setActiveScreen('login')}
          onBackToWelcome={() => setActiveScreen('welcome')}
        />
      )}

      {activeScreen === 'app' && (
        <div className="container" style={{ display: 'flex' }}>
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            onLogout={logout}
          />
          <div className="main-content">
            {activeSection === 'chat' && (
              <ChatSection currentUser={currentUser} />
            )}
            {activeSection === 'email' && <EmailSection />}
          </div>
        </div>
      )}
    </>
  );
}

export default App;