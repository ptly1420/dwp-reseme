import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, className = "" }) => {
  return (
    <div className={`mb-6 ${className}`}>
      <div className="flex items-center mb-3 border-b-2 border-primary pb-1">
        <h2 className="text-lg font-bold text-primary uppercase tracking-wide">{title}</h2>
      </div>
      <div className="text-sm text-gray-700 leading-relaxed">
        {children}
      </div>
    </div>
  );
};