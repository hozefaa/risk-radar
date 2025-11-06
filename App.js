import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import AlertScreen from './components/AlertScreen';
import SafetyTips from './components/SafetyTips';
import LanguageSelector from './components/LanguageSelector';
import HomeScreen from './components/HomeScreen';

// Dummy data for disasters and safety tips
const disasterData = {
  flood: {
    title: {
      en: "Flood Warning",
      hi: "बाढ़ चेतावनी",
      mr: "पूर चेतावनी"
    },
    message: {
      en: "Immediate flood threat detected in your area. Move to higher ground.",
      hi: "आपके क्षेत्र में तत्काल बाढ़ का खतरा पाया गया। ऊंचे स्थान पर जाएं।",
      mr: "तुमच्या क्षेत्रात तातडीने पुराचा धोका आढळला. उंच जागी जा."
    },
    safetyTips: {
      en: [
        "Move to higher ground immediately",
        "Avoid walking through moving water",
        "Do not drive in flood areas",
        "Turn off electricity at main switch"
      ],
      hi: [
        "तुरंत ऊंची जमीन पर जाएं",
        "बहते पानी में चलने से बचें",
        "बाढ़ वाले क्षेत्रों में गाड़ी न चलाएं",
        "मुख्य स्विच पर बिजली बंद कर दें"
      ],
      mr: [
        "ताबडतोब उंच जमिनीवर जा",
        "वाहत्या पाण्यात चालणे टाळा",
        "पूरप्रभावित भागात गाडी चालवू नका",
        "मुख्य स्विचवर वीज बंद करा"
      ]
    }
  },
  earthquake: {
    title: {
      en: "Earthquake Alert",
      hi: "भूकंप चेतावनी",
      mr: "भूकंप चेतावनी"
    },
    message: {
      en: "Earthquake detected. Drop, Cover, and Hold On!",
      hi: "भूकंप का पता चला है। ड्रॉप, कवर और होल्ड ऑन!",
      mr: "भूकंप आढळला. ड्रॉप, कव्हर आणि होल्ड ऑन!"
    },
    safetyTips: {
      en: [
        "Drop to your hands and knees",
        "Cover your head and neck",
        "Hold on until shaking stops",
        "Stay away from windows"
      ],
      hi: [
        "हाथ और घुटनों के बल गिर जाएं",
        "अपने सिर और गर्दन को ढक लें",
        "हिलना बंद होने तक पकड़े रहें",
        "खिड़कियों से दूर रहें"
      ],
      mr: [
        "तुमचे हात आणि गुडघे टेकून खाली वाका",
        "तुमचे डोके आणि मान झाका",
        "थांबेपर्यंत धरून ठेवा",
        "खिडक्यांपासून दूर रहा"
      ]
    }
  },
  cyclone: {
    title: {
      en: "Cyclone Warning",
      hi: "चक्रवात चेतावनी",
      mr: "चक्रवात चेतावनी"
    },
    message: {
      en: "Cyclone approaching your area. Seek shelter immediately.",
      hi: "आपके क्षेत्र में चक्रवात आ रहा है। तुरंत आश्रय लें।",
      mr: "तुमच्या क्षेत्रात चक्रवात येत आहे. ताबडतोब आश्रय घ्या."
    },
    safetyTips: {
      en: [
        "Stay indoors away from windows",
        "Move to a basement or storm shelter",
        "Keep emergency kit ready",
        "Monitor weather updates"
      ],
      hi: [
        "खिड़कियों से दूर घर के अंदर रहें",
        "तहखाने या तूफान आश्रय में चले जाएं",
        "आपातकालीन किट तैयार रखें",
        "मौसम अपडेट की निगरानी करें"
      ],
      mr: [
        "खिडक्यांपासून दूर घरातून रहा",
        "तळघर किंवा वादळ आश्रयस्थानावर जा",
        "आणीबाणी किट तयार ठेवा",
        "हवामान अद्यतने मॉनिटर करा"
      ]
    }
  }
};

function App() {
  const [currentAlert, setCurrentAlert] = useState(null);
  const [language, setLanguage] = useState('en');
  const [isOnline, setIsOnline] = useState(true);
  const [showSafetyTips, setShowSafetyTips] = useState(false);

  // Simulate offline mode
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOnline(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const triggerAlert = (disasterType) => {
    setCurrentAlert(disasterType);
    // Play alert sound
    const audio = new Audio('/alert-sound.mp3');
    audio.play().catch(e => console.log('Audio play failed:', e));
  };

  const clearAlert = () => {
    setCurrentAlert(null);
    setShowSafetyTips(false);
  };

  const showSafetyTipsModal = () => {
    setShowSafetyTips(true);
  };

  return (
    <div className="App">
      <Header 
        language={language} 
        isOnline={isOnline}
        currentAlert={currentAlert}
      />
      
      {currentAlert ? (
        <AlertScreen
          disaster={disasterData[currentAlert]}
          language={language}
          onClearAlert={clearAlert}
          onShowSafetyTips={showSafetyTipsModal}
        />
      ) : (
        <HomeScreen onTriggerAlert={triggerAlert} />
      )}

      <LanguageSelector 
        language={language} 
        onLanguageChange={setLanguage}
      />

      {showSafetyTips && currentAlert && (
        <SafetyTips
          tips={disasterData[currentAlert].safetyTips[language]}
          onClose={() => setShowSafetyTips(false)}
          language={language}
        />
      )}
    </div>
  );
}

export default App;