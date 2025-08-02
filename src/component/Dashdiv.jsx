import React from 'react';

const Dashdiv = ({ head, note, style }) => {
  return (
    <div className={`bg-[#7A5DA8] rounded-2xl flex flex-col items-start justify-center p-6 gap-3 max-w-full sm:max-w-[500px] ${style}`}>
      <p className="text-white font-semibold text-xl sm:text-2xl">{head}</p>
      <div className="w-12 h-1.5 bg-gradient-to-tr from-[#F39821] to-[#8D5813] rounded-full" />
      <p className="text-white text-sm sm:text-base leading-relaxed">{note}</p>
    </div>
  );
};

export default Dashdiv;
