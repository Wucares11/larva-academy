import React from 'react';
import Dashdiv from './Dashdiv';

const cards = [
  {
    img: '/Frame 1000008320 (1).png',
    head: 'Remote Learning',
    note: 'We offer remote learning options that allow you to learn from anywhere.'
  },
  {
    img: '/image 76.png',
    head: 'After Class Access',
    note: 'We want to make sure you have everything you need to succeed.'
  },
  {
    img: '/image 81.png',
    head: 'Tested & Trusted',
    note: 'We have our 100+ graduates who tested and trusted in us.'
  },
  {
    img: '/Frame 1000008320 (2).png',
    head: 'Conducive Environment',
    note: "We've created a conducive environment that helps you focus."
  }
];

const Container2 = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 w-full max-w-screen-xl mx-auto px-4">
      {cards.map((card, index) => (
        <div key={index} className="flex flex-col items-center bg-white rounded-xl shadow-sm">
          <img
            className="w-full max-w-md h-auto rounded-t-xl object-cover"
            src={card.img}
            alt={card.head}
          />
          <Dashdiv
            head={card.head}
            note={card.note}
            style="mt-[-60px] px-4"
          />
        </div>
      ))}
    </div>
  );
};

export default Container2;
