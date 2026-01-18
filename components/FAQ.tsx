
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: '설치 비용은 얼마인가요?',
      a: '모델 및 설치 환경에 따라 다르지만, 일반 가정용의 경우 정부 보조금 혜택을 받으실 수 있어 실부담금을 최소화할 수 있습니다. 자세한 견적은 상담을 통해 확인 부탁드립니다.'
    },
    {
      q: '설치 소요 시간은 얼마나 걸리나요?',
      a: '기존 보일러를 교체하는 것이 아니기 때문에 매우 간편합니다. 보통 숙련된 기사가 방문 시 1~2시간 내로 모든 작업이 완료됩니다.'
    },
    {
      q: '정말 난방비가 줄어드나요?',
      a: '네, 보일러에서 버려지는 열(200도 이상)을 다시 난방수로 순환시키기 때문에 보일러 가동 횟수 자체가 줄어듭니다. 평균적으로 25~35%의 절감 효과를 보실 수 있습니다.'
    },
    {
      q: 'A/S는 어떻게 진행되나요?',
      a: '제품 본체에 대해 3년 무상 A/S를 보증합니다. 전국 대리점망을 통해 이상 발생 시 24시간 이내 방문 조치를 원칙으로 하고 있습니다.'
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold mb-4">자주 묻는 질문</h1>
          <p className="text-gray-600">고객님들이 가장 궁금해하시는 사항을 모았습니다.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 text-left"
              >
                <span className="font-bold text-lg">{faq.q}</span>
                <i className={`fas fa-chevron-down transition-transform ${openIdx === i ? 'rotate-180' : ''}`}></i>
              </button>
              {openIdx === i && (
                <div className="p-6 bg-light text-gray-700 leading-relaxed border-t border-gray-100">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-10 bg-blue-50 rounded-3xl text-center">
          <h3 className="text-xl font-bold mb-4">더 궁금한 점이 있으신가요?</h3>
          <p className="text-gray-600 mb-6">전문 상담원이 친절하게 답변해 드립니다.</p>
          <a href="tel:1588-0000" className="text-2xl font-black text-primary hover:underline">
            <i className="fas fa-phone-alt mr-2"></i> 1588-0000
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
