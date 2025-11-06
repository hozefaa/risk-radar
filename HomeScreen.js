import React from 'react';
import { MapPin, Cloud, CloudRain, Wind, Droplets, Eye, Navigation, Sun, Umbrella } from 'lucide-react';

const HomeScreen = ({ onTriggerAlert }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">

        {/* Temporary Demo Button - Remove for production */}
<div className="fixed bottom-6 left-6 z-50">
  <button
    onClick={() => onTriggerAlert('flood')}
    className="bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-2xl shadow-2xl font-bold text-lg animate-pulse border-4 border-white flex items-center space-x-3 transition-all duration-300 hover:scale-110"
  >
    <span className="text-2xl">🚨</span>
    <span>TEST FLOOD ALERT</span>
    <span className="text-2xl">🌊</span>
  </button>
</div>
      
      {/* Map Section - 45% */}
      <div className="h-[45vh] bg-white rounded-3xl shadow-xl overflow-hidden mb-4 relative">
        {/* Map Header */}
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-xl shadow-lg z-10 flex items-center">
          <MapPin className="w-5 h-5 text-red-500 mr-2" />
          <div>
            <p className="text-sm font-bold text-gray-800">Pimpri-Chinchwad</p>
            <p className="text-xs text-gray-500">Maharashtra, India</p>
          </div>
        </div>
        
        {/* Simulated Map Background */}
        <div className="w-full h-full bg-gradient-to-br from-green-100 via-blue-50 to-blue-100 relative">
          {/* Grid lines for map effect */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-6 grid-rows-6 h-full w-full">
              {[...Array(36)].map((_, i) => (
                <div key={i} className="border border-gray-400"></div>
              ))}
            </div>
          </div>
          
          {/* Major Roads */}
          <div className="absolute top-1/3 left-0 right-0 h-2 bg-yellow-300 opacity-60 shadow"></div>
          <div className="absolute top-2/3 left-0 right-0 h-1.5 bg-gray-400 opacity-50"></div>
          <div className="absolute top-0 bottom-0 left-1/4 w-2 bg-yellow-300 opacity-60 shadow"></div>
          <div className="absolute top-0 bottom-0 right-1/3 w-1.5 bg-gray-400 opacity-50"></div>
          
          {/* Current Location Marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative">
              <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-2xl animate-pulse"></div>
              <div className="absolute inset-0 w-8 h-8 bg-blue-400 rounded-full animate-ping opacity-75"></div>
            </div>
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap font-semibold">
              You are here
            </div>
          </div>
          
          {/* Safe Zone Markers */}
          <div className="absolute top-1/4 left-1/5 z-10">
            <div className="relative group">
              <div className="w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg"></div>
              <div className="absolute hidden group-hover:block -top-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Safe Zone 1
              </div>
            </div>
          </div>
          
          <div className="absolute top-3/4 right-1/4 z-10">
            <div className="relative group">
              <div className="w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg"></div>
              <div className="absolute hidden group-hover:block -top-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Safe Zone 2
              </div>
            </div>
          </div>
          
          <div className="absolute top-1/2 right-1/5 z-10">
            <div className="relative group">
              <div className="w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg"></div>
              <div className="absolute hidden group-hover:block -top-8 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                PCCOE Shelter
              </div>
            </div>
          </div>
          
          {/* Buildings/Areas */}
          <div className="absolute top-1/4 right-1/3 w-12 h-12 bg-gray-300 opacity-40 rounded"></div>
          <div className="absolute bottom-1/4 left-1/3 w-16 h-10 bg-gray-300 opacity-40 rounded"></div>
          
          {/* Zoom Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col bg-white rounded-xl shadow-lg overflow-hidden">
            <button className="p-3 hover:bg-blue-50 border-b transition">
              <span className="text-xl font-bold text-gray-700">+</span>
            </button>
            <button className="p-3 hover:bg-blue-50 transition">
              <span className="text-xl font-bold text-gray-700">−</span>
            </button>
          </div>
          
          {/* Compass */}
          <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg">
            <Navigation className="w-6 h-6 text-red-500" style={{transform: 'rotate(45deg)'}} />
          </div>
          
          {/* Map Legend */}
          <div className="absolute bottom-4 left-4 bg-white bg-opacity-95 px-3 py-2 rounded-lg shadow-lg text-xs">
            <div className="flex items-center mb-1">
              <div className="w-3 h-3 bg-blue-600 rounded-full mr-2"></div>
              <span className="text-gray-700">Your Location</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-gray-700">Safe Zones</span>
            </div>
          </div>
        </div>
      </div>

      {/* Weather Tip Section - 25% */}
      <div className="h-[25vh] mb-4">
        <div className="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-orange-500 rounded-3xl shadow-xl p-6 flex items-center relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-white opacity-10 rounded-full"></div>
          <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-white opacity-10 rounded-full"></div>
          <div className="absolute right-1/4 top-1/4 w-24 h-24 bg-white opacity-5 rounded-full"></div>
          
          <div className="flex items-center z-10 w-full">
            {/* Icon */}
            <div className="bg-white bg-opacity-30 backdrop-blur-sm p-4 rounded-2xl mr-4 flex-shrink-0">
              <CloudRain className="w-10 h-10 text-white drop-shadow-lg" />
            </div>
            
            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <Umbrella className="w-5 h-5 text-white mr-2" />
                <h3 className="text-white text-lg font-bold">Weather Advisory</h3>
              </div>
              <p className="text-white text-sm leading-relaxed opacity-95 font-medium">
                Monsoon season approaching. Heavy rainfall expected this week. Keep emergency supplies ready and avoid low-lying areas during storms.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Weather Section - 30% */}
      <div className="h-[30vh]">
        <div className="h-full bg-white rounded-3xl shadow-xl p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-gray-800 font-bold text-xl flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mr-3">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              Today's Weather
            </h3>
            <div className="bg-blue-50 px-3 py-1 rounded-lg">
              <span className="text-xs font-semibold text-blue-600">Live Data</span>
            </div>
          </div>
          
          {/* Weather Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Temperature */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-4 border-2 border-orange-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600">Temperature</span>
                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow">
                  <Sun className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">28°C</p>
              <p className="text-xs text-gray-500 flex items-center">
                <span className="mr-1">Feels like</span>
                <span className="font-semibold text-orange-600">31°C</span>
              </p>
            </div>
            
            {/* Humidity */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border-2 border-blue-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600">Humidity</span>
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center shadow">
                  <Droplets className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">65%</p>
              <p className="text-xs text-gray-500">
                <span className="font-semibold text-blue-600">Moderate</span>
              </p>
            </div>
            
            {/* Wind Speed */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border-2 border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600">Wind Speed</span>
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow">
                  <Wind className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">12 km/h</p>
              <p className="text-xs text-gray-500 flex items-center">
                <span className="font-semibold text-green-600">NE Direction</span>
              </p>
            </div>
            
            {/* Visibility */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600">Visibility</span>
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow">
                  <Eye className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">8 km</p>
              <p className="text-xs text-gray-500">
                <span className="font-semibold text-purple-600">Good</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Controls - Sticky at bottom */}
      <div>
        {/* <div className="flex items-center justify-between mb-3">
          <p className="text-white font-bold text-sm flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
            Demo Controls - Simulate Disaster
          </p>
          <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded-full">Testing Mode</span>
        </div> */}
        <div>
          {/* <button
            onClick={() => onTriggerAlert('flood')}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 px-4 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col items-center"
          >
            <span className="text-2xl mb-1">🌊</span>
            <span>Flood</span>
          </button> */}
          
          {/* <button
            onClick={() => onTriggerAlert('earthquake')}
            className="bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 px-4 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col items-center"
          >
            <span className="text-2xl mb-1">🏚️</span>
            <span>Earthquake</span>
          </button> */}
          
          {/* <button
            onClick={() => onTriggerAlert('cyclone')}
            className="bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-3 px-4 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col items-center"
          >
            <span className="text-2xl mb-1">🌀</span>
            <span>Cyclone</span>
          </button> */}
        </div>
      </div>
    </div>

    
  );
};

export default HomeScreen;