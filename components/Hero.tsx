
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden bg-dark">
      {/* Background Overlay with Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/192/1920/1080" 
          alt="Modern Factory Heat System" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="max-w-3xl">
          <div className="inline-block bg-secondary px-4 py-1 rounded-full text-sm font-bold mb-6 animate-bounce">
            🔥 난방비 절감의 혁명, 지금 시작하세요!
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            연통으로 버려지는 돈, <br />
            <span className="text-secondary">다시 주머니로!</span>
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-300 mb-8 leading-relaxed">
            기름보일러 폐열 회수기로 <span className="text-white font-bold">난방비 최대 30% 절감.</span><br />
            설치 즉시 효과 입증. 기존 보일러 교체 없이 효율을 극대화하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onCtaClick}
              className="bg-secondary hover:bg-orange-600 text-white font-bold px-8 py-5 rounded-lg text-lg transition-all shadow-xl flex items-center justify-center"
            >
              무료 예상 절감액 확인하기 <i className="fas fa-calculator ml-2"></i>
            </button>
            <button 
              onClick={onCtaClick}
              className="bg-white hover:bg-gray-100 text-primary font-bold px-8 py-5 rounded-lg text-lg transition-all shadow-xl flex items-center justify-center border-2 border-primary"
            >
              설치 상담 신청 <i className="fas fa-headset ml-2"></i>
            </button>
          </div>
          
          <div className="mt-12 flex items-center space-x-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://picsum.photos/id/${10+i}/64/64`} className="w-10 h-10 rounded-full border-2 border-white" alt="user" />
              ))}
            </div>
            <p className="text-sm text-gray-400">
              <span className="text-white font-bold">1,200+</span> 명의 고객이 이미 난방비를 아끼고 있습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
