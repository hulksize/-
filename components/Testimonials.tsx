
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: '김OO (비닐하우스 농가 운영)',
      content: '겨울철 등유값이 너무 올라서 농사 접어야 하나 고민했는데, 설치하고 나서 매달 50만원 정도 절감하고 있습니다. 벌써 본전 뽑았네요.',
      saving: '32% 절감',
      image: 'https://picsum.photos/id/102/100/100'
    },
    {
      name: '이OO (전원주택 거주)',
      content: '집이 커서 난방비가 항상 70만원 이상 나왔는데 이제 40만원대로 떨어졌습니다. 소음도 없고 연통 색상도 깔끔해서 만족스럽네요.',
      saving: '28% 절감',
      image: 'https://picsum.photos/id/103/100/100'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">고객들이 증명하는 <span className="text-secondary">절감 효과</span></h2>
            <p className="text-gray-600">실제 설치 전/후 난방비 고지서 비교 데이터가 신뢰를 말해줍니다.</p>
          </div>
          <div className="hidden md:block">
            <i className="fas fa-quote-right text-6xl text-gray-100"></i>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-light p-8 rounded-3xl border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-secondary text-white px-4 py-1 text-sm font-bold rounded-bl-xl">
                {r.saving}
              </div>
              <img src={r.image} className="w-20 h-20 rounded-full object-cover shadow-md" alt={r.name} />
              <div>
                <div className="flex mb-2 text-accent">
                  {[1,2,3,4,5].map(s => <i key={s} className="fas fa-star text-xs"></i>)}
                </div>
                <p className="text-dark font-medium italic mb-4 leading-relaxed">"{r.content}"</p>
                <h5 className="font-bold text-primary">{r.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
