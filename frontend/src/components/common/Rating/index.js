import React from 'react';
import './style.css';

const Rating = ({ onChange, filled, total }) => {
  const handleStarClick = (rating) => {
    onChange(rating);
  };

  return (
    <div className="rating-container">
      {[...Array(total)].map((_, index) => {
        const rating = index + 1;
        return (
          <span
            key={index}
            className={`star ${rating <= filled ? 'filled' : ''}`}
            onClick={() => handleStarClick(rating)}
            style={{
              cursor: 'pointer',
              fontSize: '20px',
              color: rating <= filled ? '#ffc107' : '#e4e5e9',
              marginRight: '2px'
            }}
          >
            ★
          </span>
        );
      })}
      <div className="rating-text">Rating: {filled}+</div>
    </div>
  );
};

export default Rating;
