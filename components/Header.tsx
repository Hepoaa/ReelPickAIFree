
import React from 'react';

const Header = () => {
  return (
    <header className="p-4 sm:p-6">
      <div className="container mx-auto flex justify-center sm:justify-start items-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-wider">
          CineFind<span className="text-brand-orange">Ai</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
