
import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 text-lg font-bold uppercase tracking-widest mb-2">The Problem</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-dark">
            혹시 이런 고민을 하고 계신가요?
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-gray-50 rounded-2xl border-t-4 border-red-500 shadow-sm transition-transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <i className="fas fa-chart-line text-red-600 text-2xl"></i>
            </div>
            <h4 className="text-xl font-bold mb-4">끝없이 오르는 기름값</h4>
            <p className="text-gray-600 leading-relaxed">
              매년 치솟는 유가로 인해 겨울철만 되면 눈덩이처럼 불어나는 난방비 고지서가 부담스럽지 않으신가요?
            </p>
          </div>

          <div className="p-8 bg-gray-50 rounded-2xl border-t-4 border-red-500 shadow-sm transition-transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <i className="fas fa-wind text-red-600 text-2xl"></i>
            </div>
            <h4 className="text-xl font-bold mb-4">허공으로 날아가는 열에너지</h4>
            <p className="text-gray-600 leading-relaxed">
              보일러 연통을 통해 빠져나가는 폐열 온도는 무려 150~200℃. 이 엄청난 열에너지가 그대로 낭비되고 있습니다.
            </p>
          </div>

          <div className="p-8 bg-gray-50 rounded-2xl border-t-4 border-red-500 shadow-sm transition-transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <i className="fas fa-exclamation-triangle text-red-600 text-2xl"></i>
            </div>
            <h4 className="text-xl font-bold mb-4">비효율적인 보일러 가동</h4>
            <p className="text-gray-600 leading-relaxed">
              오래된 보일러를 무작정 가동하면 효율은 낮고 수명은 단축됩니다. 새로운 대안이 필요한 시점입니다.
            </p>
          </div>
        </div>

        <div className="mt-16 relative rounded-3xl overflow-hidden h-[400px]">
          <img src="https://picsum.photos/id/101/1200/600" alt="Boiler Exhaust" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark/60 flex flex-col items-center justify-center text-center p-6">
            <p className="text-secondary font-bold text-2xl mb-4 italic">"버려지는 폐열만 잡아도 난방비의 30%가 줄어듭니다."</p>
            <div className="w-20 h-1 bg-secondary"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
