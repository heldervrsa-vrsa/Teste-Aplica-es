import React from 'react';

interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

export const ChartIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
  </svg>
);

export const PlusCircleIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

export const ListBulletIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
);

export const CogIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.95.542.056 1.007.56 1.063 1.11m-2.173 0c.056.542.56 1.007 1.11.95.542-.056 1.007-.56 1.063-1.11m-2.173 0h2.173M12 5.25v2.173m3.06-1.063c.542-.056 1.007.56 1.11 1.063.056.542-.56 1.007-.95 1.11m0 0c.542.056 1.007.56 1.11 1.063.056.542-.56 1.007-.95 1.11m0 0H15m2.121-2.121c.542.056.56 1.007.056 1.11-.542.056-1.007-.56-1.11-.056m0 0c-.056.542.56 1.007.056 1.11.542.056 1.007-.56 1.11-.056m0 0V15m-2.121 2.121c-.056.542.56 1.007.056 1.11.542.056 1.007-.56 1.11-.056m0 0c-.056.542.56 1.007.056 1.11.542.056 1.007-.56 1.11-.056m0 0v2.173m-3.06 1.063c-.542.056-1.007-.56-1.11-1.063-.056-.542.56-1.007.95-1.11m0 0c-.542-.056-1.007-.56-1.11-1.063-.056-.542.56-1.007.95-1.11m0 0H9m-2.121 2.121c-.542-.056-.56-1.007-.056-1.11.542-.056 1.007.56 1.11.056m0 0c.056-.542-.56-1.007-.056-1.11-.542-.056-1.007.56-1.11.056m0 0V9m2.121-2.121c.056-.542-.56-1.007-.056-1.11-.542-.056-1.007.56-1.11.056m0 0c.056-.542-.56-1.007-.056-1.11-.542-.056-1.007.56-1.11.056m0 0V5.25m3.06-1.063c.542-.056 1.007.56 1.11 1.063.056.542-.56 1.007-.95 1.11m0 0c.542.056 1.007.56 1.11 1.063.056.542-.56 1.007-.95 1.11m0 0H12m0 0V2.25m-3.06 1.063c-.542.056-1.007-.56-1.11-1.063-.056-.542.56-1.007.95-1.11m0 0c-.542-.056-1.007-.56-1.11-1.063-.056-.542.56-1.007.95-1.11m0 0H9m2.121 2.121c.542.056.56 1.007.056 1.11-.542.056-1.007-.56-1.11-.056m0 0c-.056.542.56 1.007.056 1.11.542.056 1.007-.56 1.11-.056m0 0V9m-2.121-2.121c-.056-.542.56-1.007.056-1.11.542-.056 1.007.56 1.11.056m0 0c.056-.542-.56-1.007.056-1.11.542-.056 1.007.56 1.11.056m0 0V5.25" />
    </svg>
);


// Category Icons
export const FoodIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 10.5C21.75 6.79086 18.2091 3.75 14.25 3.75H9.75C5.79086 3.75 2.25 6.79086 2.25 10.5v5.25c0 1.242 1.008 2.25 2.25 2.25h15c1.242 0 2.25-1.008 2.25-2.25V10.5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18V8.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 18V8.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18V8.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15" />
  </svg>
);

export const TransportIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.343 4.343a8.25 8.25 0 0111.314 0l2.828 2.828a1.5 1.5 0 010 2.121l-1.414 1.414L15 15l-1.414 1.414a1.5 1.5 0 01-2.121 0L8.636 13.586l-1.414-1.414a1.5 1.5 0 010-2.121L6.343 4.343z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5l-2.121 2.121" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a.75.75 0 011.06 0l8.955 8.955M3 13.5V21h6v-6h6v6h6v-7.5M12 3v5.25" />
  </svg>
);

export const LeisureIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9V4.5M15 9h4.5M15 9l5.25-5.25M15 15v4.5M15 15h4.5M15 15l5.25 5.25" />
  </svg>
);

export const HealthIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0 5.422-5.46 9.75-10.875 9.75S-1.5 13.672-1.5 8.25-1.5 3 3.938 3s10.875 5.25 10.875 5.25S21 2.828 21 8.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008z" />
  </svg>
);

export const EducationIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 002.05 12c0 2.504 1.017 4.78 2.65 6.446A8.967 8.967 0 0112 21.958c2.504 0 4.78-1.017 6.446-2.65A8.967 8.967 0 0021.95 12c0-2.504-1.017-4.78-2.65-6.446A8.967 8.967 0 0012 6.042z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" />
  </svg>
);

export const ShoppingIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.12 1.243H4.51c-.658 0-1.19-.585-1.12-1.243l1.263-12A1.5 1.5 0 015.754 7.5h12.492a1.5 1.5 0 011.51 1.007z" />
  </svg>
);

export const OtherIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.5 13.5L16.5 15l-.5-1.5m.5 1.5l.5-1.5m-.5 1.5h-1.5m1.5 0l.5 1.5m-1-2.5l-.5 1.5m.5-1.5l-.5-1.5m-.5-1.5h1.5" />
  </svg>
);
