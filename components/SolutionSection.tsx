
import React from 'react';

const SolutionSection: React.FC = () => {
  return (
    <section className="py-20 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-orange-400 font-bold uppercase tracking-widest">Our Solution</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold leading-tight">
              특허 받은 열교환 기술로<br />버려지는 폐열을 <span className="text-secondary">수확</span>하세요
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              HeatSave 폐열 회수기는 보일러 연통에서 배출되는 고온의 가스를 냉수와 교차시켜 
              난방수를 예열합니다. 이 과정에서 보일러 가동 시간을 획기적으로 줄여줍니다.
            </p>
            
            <ul className="space-y-4">
              {[
                '연통 온도 200℃ -> 50℃ 미만으로 하락 (열 회수 증거)',
                '특수 스테인리스로 반영구적 수명 보장',
                '기존 보일러와 100% 호환되는 간편한 설치'
              ].map((text, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center mt-1 mr-3 flex-shrink-0">
                    <i className="fas fa-check text-white text-xs"></i>
                  </div>
                  <span className="text-gray-200">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <img 
                src="https://picsum.photos/id/183/800/600" 
                alt="Heat Exchanger Diagram" 
                className="rounded-2xl shadow-2xl"
              />
              {/* Animation Mockup - Pulsing circles */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-orange-500 rounded-full animate-ping"></div>
              <div className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-blue-500 rounded-full animate-ping"></div>
            </div>
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
