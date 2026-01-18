
import React from 'react';

interface FooterProps {
  onNavigate: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-dark text-gray-400 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center mr-3">
                <i className="fas fa-fire-alt text-white text-sm"></i>
              </div>
              <span className="text-xl font-black text-white tracking-tighter">HEATSAVE</span>
            </div>
            <p className="mb-6 max-w-sm">
              HeatSave는 혁신적인 열교환 기술을 통해 에너지를 절약하고 
              지속 가능한 환경을 만드는 선두 기업입니다.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold mb-6">Quick Links</h5>
            <ul className="space-y-3">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white">홈</button></li>
              <li><button onClick={() => onNavigate('product')} className="hover:text-white">제품소개</button></li>
              <li><button onClick={() => onNavigate('gallery')} className="hover:text-white">설치사례</button></li>
              <li><button onClick={() => onNavigate('faq')} className="hover:text-white">자주 묻는 질문</button></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-6">Customer Support</h5>
            <div className="space-y-4">
              <p className="text-sm">평일: 09:00 ~ 18:00 (주말/공휴일 휴무)</p>
              <p className="text-2xl font-black text-white">1588-0000</p>
              <p className="text-sm">점심시간: 12:00 ~ 13:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2024 HeatSave Inc. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">이용약관</a>
            <a href="#" className="hover:text-white">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
