import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  footer?: React.ReactNode;
}

// Note: This component has no tests, but it's old code
// New contributors are confused about whether to add tests for old components
export const Card: React.FC<CardProps> = ({ children, title, footer }) => {
  return (
    <div className="border border-gray-300 rounded-lg shadow-sm bg-white">
      {title && (
        <div className="px-4 py-3 border-b border-gray-200">
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
      )}
      <div className="px-4 py-3">{children}</div>
      {footer && (
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};
