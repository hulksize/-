
import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      icon: 'fa-shield-alt',
      title: 'STS 316L 스테인리스',
      desc: '해수에 강한 고사양 스테인리스를 사용하여 부식 걱정 없이 반영구적으로 사용 가능합니다.'
    },
    {
      icon: 'fa-sync-alt',
      title: '모든 보일러 호환',
      desc: '기존에 사용하시던 기름보일러 브랜드와 관계없이 연통 규격만 맞으면 즉시 설치 가능합니다.'
    },
    {
      icon: 'fa-magic',
      title: '자동 세정 기능',
      desc: '배기가스의 그을음을 자동으로 씻어내어 수년이 지나도 초기 효율을 그대로 유지합니다.'
    },
    {
      icon: 'fa-certificate',
      title: '국가 공인 인증',
      desc: '에너지 효율 극대화 기술에 대한 특허 및 안전 인증을 모두 획득한 검증된 제품입니다.'
    }
  ];

  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">압도적인 기술력의 차이</h2>
          <p className="text-gray-600">유사한 제품은 많지만, HeatSave의 내구성과 효율을 따라올 수는 없습니다.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-secondary transition-all">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <i className={`fas ${f.icon} text-primary text-2xl`}></i>
              </div>
              <h4 className="text-xl font-bold mb-4">{f.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
