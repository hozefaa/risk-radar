import React from 'react';

const Header = ({ language, isOnline, currentAlert }) => {
  const statusText = {
    en: {
      online: "Online Mode",
      offline: "Offline Mode",
      alert: "ALERT ACTIVE"
    },
    hi: {
      online: "ऑनलाइन मोड",
      offline: "ऑफलाइन मोड",
      alert: "अलर्ट सक्रिय"
    },
    mr: {
      online: "ऑनलाइन मोड",
      offline: "ऑफलाइन मोड",
      alert: "अलर्ट सक्रिय"
    }
  };

  return (
    <header className="header">
      <h1>🌍 AI Climate Guard</h1>
      <div className="status-indicators">
        <div className={`status ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? statusText[language].online : statusText[language].offline}
        </div>
        {currentAlert && (
          <div className="status alert">
            {statusText[language].alert}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;