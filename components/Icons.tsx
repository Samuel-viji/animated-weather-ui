import React from 'react';

export const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const LoaderIcon = () => (
  <svg className="animate-spin h-12 w-12 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

// Stylized 3D icons
const IconWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full h-full" style={{ filter: 'drop-shadow(8px 8px 10px rgba(0,0,0,0.25))' }}>
    {children}
  </div>
);

const SunIcon3d = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="#FFDD83" />
          <stop offset="100%" stopColor="#FFC441" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="30" fill="url(#sunGradient)" />
    </svg>
);

const CloudIcon3d = () => (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      <defs>
        <radialGradient id="cloudGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="rgb(255,255,255)" />
          <stop offset="100%" stopColor="rgb(220,220,240)" />
        </radialGradient>
      </defs>
      <path d="M 30 70 A 25 25 0 0 1 80 70 A 20 20 0 0 1 95 50 A 20 20 0 0 1 80 25 A 30 30 0 0 1 35 40 A 25 25 0 0 1 30 70 Z" fill="url(#cloudGradient)" />
    </svg>
);

const RainIcon3d = () => (
    <svg viewBox="0 0 120 120" className="w-full h-full">
       <g><CloudIcon3d /></g>
       <path d="M 45 85 l -5 10 a 5 5 0 1 0 10 0 l -5 -10" fill="#4A90E2" />
       <path d="M 65 88 l -5 10 a 5 5 0 1 0 10 0 l -5 -10" fill="#4A90E2" style={{ animation: 'fall 1.2s .2s infinite linear' }}/>
       <path d="M 85 85 l -5 10 a 5 5 0 1 0 10 0 l -5 -10" fill="#4A90E2" style={{ animation: 'fall 1s .4s infinite linear' }}/>
    </svg>
);

const PartlyCloudyIcon3d = () => (
    <svg viewBox="0 0 120 100" className="w-full h-full">
        <g transform="translate(-10, 10) scale(0.8)"><SunIcon3d /></g>
        <g><CloudIcon3d /></g>
    </svg>
);

const MistIcon3d = () => (
    <svg viewBox="0 0 120 80" className="w-full h-full text-white/80">
        <g opacity="0.8"><CloudIcon3d /></g>
        <rect x="10" y="60" width="100" height="5" rx="2.5" fill="currentColor" />
        <rect x="20" y="70" width="80" height="5" rx="2.5" fill="currentColor" />
    </svg>
);

interface WeatherIconProps {
    condition: string;
    description?: string;
    isLarge?: boolean;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, description, isLarge = false }) => {
    let icon;
    switch (condition) {
        case 'Clear':
            icon = <SunIcon3d />;
            break;
        case 'Clouds':
            if(description && (description.includes('few') || description.includes('scattered'))) {
              icon = <PartlyCloudyIcon3d />;
            } else {
              icon = <CloudIcon3d />;
            }
            break;
        case 'Rain':
            icon = <RainIcon3d />;
            break;
        case 'Mist':
        case 'Fog':
            icon = <MistIcon3d />;
            break;
        default:
            icon = <PartlyCloudyIcon3d />;
            break;
    }

    if (isLarge) {
      return <IconWrapper>{icon}</IconWrapper>
    }
    return icon;
};