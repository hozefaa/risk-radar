import React from 'react';

const LanguageSelector = ({ language, onLanguageChange }) => {
  return (
    <div className="language-selector">
      <select 
        className="lang-btn"
        value={language}
        onChange={(e) => onLanguageChange(e.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी</option>
        <option value="mr">मराठी</option>
      </select>
    </div>
  );
};

export default LanguageSelector;