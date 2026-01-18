
import React, { useState } from 'react';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: any) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: '홈', id: 'home' },
    { label: '제품소개', id: 'product' },
    { label: '설치사례', id: 'gallery' },
    { label: '자주묻는질문', id: 'faq' },
    { label: '견적문의', id: 'contact' },
  ];

  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <div 
          className="flex items-center cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-fire-alt text-white text-xl"></i>
          </div>
          <span className="text-2xl font-extrabold text-primary tracking-tighter">HEATSAVE</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`font-semibold text-sm uppercase tracking-wide transition-colors ${
                activePage === item.id ? 'text-secondary border-b-2 border-secondary' : 'text-gray-600 hover:text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t py-4 shadow-lg absolute w-full animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsOpen(false);
              }}
              className="block w-full text-left px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
