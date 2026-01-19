import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { NewComponentWithTests } from '../NewComponentWithTests';

describe('NewComponentWithTests', () => {
  it('renders title and items', () => {
    render(
      <NewComponentWithTests
        title="Test Title"
        items={['Item 1', 'Item 2']}
      />
    );
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('calls onItemClick when item is clicked', () => {
    const handleClick = jest.fn();
    render(
      <NewComponentWithTests
        title="Test"
        items={['Item 1']}
        onItemClick={handleClick}
      />
    );
    fireEvent.click(screen.getByText('Item 1'));
    expect(handleClick).toHaveBeenCalledWith('Item 1');
  });
});
