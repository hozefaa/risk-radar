import React from 'react';

const SafetyTips = ({ tips, onClose, language }) => {
  const closeText = {
    en: "Close",
    hi: "बंद करें",
    mr: "बंद करा"
  };

  return (
    <div className="safety-tips-modal">
      <div className="safety-tips-content">
        <h2>🛡️ Safety Measures</h2>
        <ul className="tips-list">
          {tips.map((tip, index) => (
            <li key={index} className="tip-item">
              {tip}
            </li>
          ))}
        </ul>
        <button className="close-btn" onClick={onClose}>
          {closeText[language]}
        </button>
      </div>
    </div>
  );
};

export default SafetyTips;