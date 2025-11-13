
import React from 'react';

const Spinner = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="w-12 h-12 border-4 border-dark-subtle border-t-brand-orange rounded-full animate-spin"></div>
    </div>
  );
};

export default Spinner;
