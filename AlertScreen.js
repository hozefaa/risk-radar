import React from 'react';
import { AlertTriangle, MapPin, Clock, Shield, Navigation, Volume2, Download, Share2, Phone, MessageCircle, Compass } from 'lucide-react';

const FloodAlertScreen = ({ onCloseAlert, onShowSafetyTips, language = 'en' }) => {
  // Flood alert data in multiple languages
  const alertData = {
    en: {
      title: "🚨 FLOOD EMERGENCY",
      severity: "SEVERE ALERT",
      location: "Pimpri-Chinchwad Area",
      message: "Rapid flooding detected in your vicinity. Water levels rising rapidly. Immediate action required.",
      immediateAction: "MOVE TO HIGHER GROUND NOW",
      estimatedTime: "Flood expected within 15-20 minutes",
      affectedAreas: "Riverside areas, Low-lying regions, Main road crossings",
      warning: "Do not attempt to walk or drive through flood waters",
      buttons: {
        safety: "Safety Measures",
        navigate: "Take me to nearest safe spot",
        close: "I'm Safe",
        callHelp: "Emergency Call"
      }
    },
    hi: {
      title: "🚨 बाढ़ आपातकाल",
      severity: "गंभीर चेतावनी",
      location: "पिंपरी-चिंचवड़ क्षेत्र",
      message: "आपके आस-पास तेजी से बाढ़ का पता चला है। जल स्तर तेजी से बढ़ रहा है। तत्काल कार्रवाई आवश्यक।",
      immediateAction: "अभी ऊंची जमीन पर जाएं",
      estimatedTime: "15-20 मिनट के भीतर बाढ़ की आशंका",
      affectedAreas: "नदी किनारे के इलाके, निचले इलाके, मुख्य सड़क क्रॉसिंग",
      warning: "बाढ़ के पानी में चलने या गाड़ी चलाने का प्रयास न करें",
      buttons: {
        safety: "सुरक्षा उपाय",
        navigate: "मुझे नजदीकी सुरक्षित स्थान पर ले चलें",
        close: "मैं सुरक्षित हूं",
        callHelp: "आपातकालीन कॉल"
      }
    },
    mr: {
      title: "🚨 पूर आणीबाणी",
      severity: "गंभीर सूचना",
      location: "पिंपरी-चिंचवड क्षेत्र",
      message: "तुमच्या आजूबाजूला वेगाने पुराचा शोध लागला आहे. पाण्याची पातळी वेगाने वाढत आहे. तातडीची कारवाई आवश्यक.",
      immediateAction: "आत्ताच उंच जागी जा",
      estimatedTime: "15-20 मिनिटांत पुराची शक्यता",
      affectedAreas: "नदीकाठचे भाग, खालचे भाग, मुख्य रस्ते क्रॉसिंग",
      warning: "पुराच्या पाण्यात चालण्याचा किंवा गाडी चालवण्याचा प्रयत्न करू नका",
      buttons: {
        safety: "सुरक्षा उपाय",
        navigate: "मला जवळच्या सुरक्षित ठिकाणी ने",
        close: "मी सुरक्षित आहे",
        callHelp: "आणीबाणी कॉल"
      }
    }
  };

  const data = alertData[language];

  const handleNavigateToSafeSpot = () => {
    alert(`Navigating to PCCOE Shelter - 0.5km away\nEstimated time: 8 minutes walking\n\n[DEMO] In real app, this would open maps with turn-by-turn navigation`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-orange-500 to-red-600 animate-pulse">
      {/* Emergency Header */}
      <div className="bg-black bg-opacity-50 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-yellow-400 mr-3 animate-pulse" />
            <div>
              <h1 className="text-xl font-bold">{data.title}</h1>
              <p className="text-sm opacity-90">{data.severity}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="bg-white bg-opacity-20 p-2 rounded-full">
              <Volume2 className="w-5 h-5" />
            </button>
            <button className="bg-white bg-opacity-20 p-2 rounded-full">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA - UPDATED PADDING */}
      <div className="p-4 space-y-4 pb-40"> {/* CHANGED pb-20 to pb-40 */}
        
        {/* Critical Alert Card */}
        <div className="bg-white rounded-2xl shadow-2xl border-4 border-red-500">
          <div className="p-6">
            
            {/* Location & Time */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-red-500 mr-2" />
                <span className="font-semibold text-gray-800">{data.location}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-orange-500 mr-2" />
                <span className="font-semibold text-orange-600">{data.estimatedTime}</span>
              </div>
            </div>

            {/* Emergency Message */}
            <div className="text-center mb-4">
              <p className="text-lg font-bold text-red-600 mb-2">{data.immediateAction}</p>
              <p className="text-gray-700 leading-relaxed">{data.message}</p>
            </div>

            {/* Warning Box */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700 font-medium">{data.warning}</p>
              </div>
            </div>

            {/* Affected Areas */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              <h3 className="font-semibold text-yellow-800 mb-2 text-sm">Affected Areas:</h3>
              <p className="text-sm text-yellow-700">{data.affectedAreas}</p>
            </div>
          </div>
        </div>

        {/* Safe Zones Map with BIG Navigation Button - MAKE SURE THIS SECTION EXISTS */}
        <div className="bg-white rounded-2xl shadow-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 flex items-center">
              <Shield className="w-5 h-5 text-green-500 mr-2" />
              Nearest Safe Zones
            </h3>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">3 zones nearby</span>
          </div>
          
          <div className="h-40 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl border-2 border-green-200 relative overflow-hidden mb-4">
            {/* Simplified Map with Safe Zones */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100">
              {/* Roads */}
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-yellow-300 opacity-60"></div>
              <div className="absolute top-0 bottom-0 left-1/3 w-1.5 bg-gray-400 opacity-50"></div>
              
              {/* Current Location */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-6 h-6 bg-red-600 rounded-full border-3 border-white shadow-2xl animate-ping"></div>
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs px-2 py-1 rounded font-bold">
                  YOU
                </div>
              </div>
              
              {/* Safe Zones */}
              <div className="absolute top-1/4 left-1/4">
                <div className="w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg"></div>
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Zone 1 - 0.8km
                </div>
              </div>
              
              <div className="absolute top-3/4 right-1/4">
                <div className="w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg"></div>
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Zone 2 - 1.2km
                </div>
              </div>
              
              {/* PCCOE Shelter - Highlighted as nearest */}
              <div className="absolute top-1/2 right-1/5">
                <div className="relative">
                  <div className="w-6 h-6 bg-green-600 rounded-full border-4 border-white shadow-2xl animate-pulse"></div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-700 text-white text-xs px-2 py-1 rounded font-bold whitespace-nowrap">
                    🏆 NEAREST
                  </div>
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-green-700 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    PCCOE - 0.5km
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BIG "Take me to nearest safe spot" Button - THIS MUST BE VISIBLE */}
          <button 
            onClick={handleNavigateToSafeSpot}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 px-6 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-3 border-4 border-white font-bold text-lg mb-3"
          >
            <Compass className="w-7 h-7 animate-pulse" />
            <span>{data.buttons.navigate}</span>
            <Navigation className="w-7 h-7" />
          </button>

          {/* Additional safe spot info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <Shield className="w-4 h-4 text-blue-600 mr-2" />
                <span className="font-semibold text-blue-800">PCCOE Shelter</span>
              </div>
              <div className="text-blue-700">
                <span className="font-bold">0.5 km</span>
                <span className="text-xs ml-1">• 8 min walk</span>
              </div>
            </div>
            <div className="mt-2 text-xs text-blue-600">
              Capacity: 200 people • Food & Water available • Medical aid present
            </div>
          </div>
        </div>

        {/* Emergency Actions Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Safety Measures */}
          <button 
            onClick={onShowSafetyTips}
            className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-2xl shadow-lg transition-all duration-200 flex flex-col items-center justify-center"
          >
            <Shield className="w-8 h-8 mb-2" />
            <span className="font-bold text-sm text-center">{data.buttons.safety}</span>
          </button>

          {/* Emergency Call */}
          <button className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-2xl shadow-lg transition-all duration-200 flex flex-col items-center justify-center">
            <Phone className="w-8 h-8 mb-2" />
            <span className="font-bold text-sm text-center">{data.buttons.callHelp}</span>
          </button>

          {/* Share Location */}
          <button className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-2xl shadow-lg transition-all duration-200 flex flex-col items-center justify-center">
            <Share2 className="w-8 h-8 mb-2" />
            <span className="font-bold text-sm text-center">Share Location</span>
          </button>

          {/* I'm Safe */}
          <button 
            onClick={onCloseAlert}
            className="bg-gray-500 hover:bg-gray-600 text-white p-4 rounded-2xl shadow-lg transition-all duration-200 flex flex-col items-center justify-center"
          >
            <MessageCircle className="w-8 h-8 mb-2" />
            <span className="font-bold text-sm text-center">{data.buttons.close}</span>
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-2xl shadow-xl p-4">
          <h3 className="font-bold text-gray-800 mb-3">Emergency Contacts</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-red-50 rounded-lg">
              <span className="text-sm font-medium">Flood Control Room</span>
              <button className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                Call
              </button>
            </div>
            <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium">Local Police</span>
              <button className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                Call
              </button>
            </div>
            <div className="flex justify-between items-center p-2 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">Ambulance</span>
              <button className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                Call
              </button>
            </div>
          </div>
        </div>

        {/* Offline Status */}
        <div className="bg-orange-100 border border-orange-300 rounded-xl p-3 flex items-center justify-center">
          <Download className="w-5 h-5 text-orange-600 mr-2" />
          <span className="text-orange-700 font-medium text-sm">Offline Mode: Using pre-downloaded emergency data</span>
        </div>
      </div>

      {/* Bottom Emergency Bar - REDUCED HEIGHT */}
      <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white p-2 text-center"> {/* CHANGED p-3 to p-2 */}
        <div className="flex items-center justify-center space-x-2">
          <AlertTriangle className="w-4 h-4 animate-pulse" /> {/* SMALLER ICONS */}
          <span className="font-bold text-sm">FLOOD EMERGENCY - SEEK HIGHER GROUND</span> {/* SMALLER TEXT */}
          <AlertTriangle className="w-4 h-4 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default FloodAlertScreen;