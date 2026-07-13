import React from 'react';

export function ColorButton({ color, onClick, isSelected }) {
  return (
    <button
      className={`color-btn ${isSelected ? 'active' : ''}`}
      style={{ backgroundColor: color.hex }}
      onClick={onClick}
    >
      {color.name} {isSelected && '✓'}
    </button>
  );
}