import React from 'react';
import { WeatherCondition } from '../types';

interface AnimatedBackgroundProps {
  condition: WeatherCondition;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ condition }) => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-gray-900 transition-all duration-1000">
      {/* Clear Sky */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${condition === WeatherCondition.CLEAR ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-800"></div>
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 md:w-1/3 md:h-2/3 rounded-full bg-yellow-300/60 animate-pulse-glow blur-3xl"></div>
        <div className="absolute top-[-50px] right-[-50px] w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
          <div className="absolute inset-0 bg-yellow-400 rounded-full animate-pulse-glow"></div>
          <div className="absolute inset-[-50px] border-t-4 border-yellow-200/50 rounded-full animate-spin-slow"></div>
          <div className="absolute inset-[-80px] border-l-4 border-yellow-200/40 rounded-full animate-spin-slow" style={{ animationDelay: '-5s' }}></div>
        </div>
      </div>
      
      {/* Clouds */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${condition === WeatherCondition.CLOUDS ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-500 via-gray-600 to-slate-800"></div>
        <div className="absolute -left-1/2 top-0 w-full h-1/2 bg-white/20 rounded-full blur-3xl animate-move-clouds-slow"></div>
        <div className="absolute -right-1/2 top-1/4 w-full h-1/2 bg-white/10 rounded-full blur-3xl animate-move-clouds-medium"></div>
        <div className="absolute -left-1/4 bottom-0 w-full h-1/3 bg-white/15 rounded-full blur-3xl animate-move-clouds-fast"></div>
      </div>

      {/* Rain */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${condition === WeatherCondition.RAIN ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-gray-800 to-slate-900"></div>
         <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {[...Array(60)].map((_, i) => (
                <div key={i} className="absolute bg-blue-300/50 rounded-full animate-fall" style={{
                    left: `${Math.random() * 100}%`,
                    width: `${Math.random() * 2 + 1}px`,
                    height: `${Math.random() * 12 + 8}px`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${Math.random() * 0.5 + 0.5}s`,
                }}></div>
            ))}
        </div>
      </div>
      
      {/* Mist */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${condition === WeatherCondition.MIST || condition === WeatherCondition.FOG ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-gray-700 to-gray-900"></div>
        <div className="absolute bottom-0 left-0 w-full h-3/4 bg-gradient-to-t from-gray-500/50 to-transparent animate-drift-mist-1 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gray-500/40 to-transparent animate-drift-mist-2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-gray-500/30 to-transparent animate-drift-mist-3 blur-3xl"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;