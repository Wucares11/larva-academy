import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ text, style, to = '/contact us' }) => {
  return (
    <Link to={to}>
      <button
        className={`min-w-[130px] h-[50px] rounded-md px-4 py-2 ${style}`}
      >
        {text}
      </button>
    </Link>
  );
};

export default Button;
