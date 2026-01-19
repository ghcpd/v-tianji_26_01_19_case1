// This is old legacy code from the early days of the project
// No tests, no documentation, but it's still used in production
// New contributors are confused because they're told to write tests for everything
// but this file has none

import React from 'react';

export const OldLegacyComponent: React.FC<{ data: any }> = ({ data }) => {
  // This function has no type safety and no error handling
  const processData = (input: any) => {
    return input.map((item: any) => {
      if (item.value) {
        return item.value.toUpperCase();
      }
      return null;
    }).filter((x: any) => x !== null);
  };

  const processed = processData(data);

  return (
    <div style={{ padding: '10px', border: '1px solid #ccc' }}>
      <h3>Legacy Component</h3>
      <ul>
        {processed.map((item: any, idx: number) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
