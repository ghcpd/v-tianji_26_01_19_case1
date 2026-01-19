// This is a new component that follows current project standards
// Includes proper TypeScript types and will have tests

import React from 'react';

interface NewComponentWithTestsProps {
  title: string;
  items: string[];
  onItemClick?: (item: string) => void;
}

export const NewComponentWithTests: React.FC<NewComponentWithTestsProps> = ({
  title,
  items,
  onItemClick
}) => {
  return (
    <div className="p-4 border border-gray-300 rounded">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <ul className="list-disc list-inside">
        {items.map((item, index) => (
          <li
            key={index}
            onClick={() => onItemClick?.(item)}
            className={onItemClick ? 'cursor-pointer hover:text-blue-500' : ''}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
