
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          <i className="fas fa-check"></i>
        </div>
        <h2 className="text-3xl font-bold mb-4">신청이 완료되었습니다!</h2>
        <p className="text-gray-600">24시간 이내에 전문 상담원이 전화를 드릴 예정입니다.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-primary font-bold underline"
        >
          돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="bg-light py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-2/5 bg-primary p-10 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-extrabold mb-6">무료 견적 상담</h2>
              <p className="text-blue-100 mb-8 leading-relaxed">
                현재 사용하시는 보일러 정보만 입력해주시면, 예상 절감액과 설치 비용을 바로 안내해 드립니다.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <i className="fas fa-phone-alt mr-4 text-secondary"></i>
                <span>1588-0000</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-envelope mr-4 text-secondary"></i>
                <span>info@heatsave.kr</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-map-marker-alt mr-4 text-secondary"></i>
                <span>서울특별시 강남구 테헤란로 123</span>
              </div>
            </div>
          </div>

          <form className="md:w-3/5 p-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">이름 (담당자)</label>
                <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" placeholder="홍길동" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">연락처</label>
                <input required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" placeholder="010-0000-0000" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">지역</label>
              <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" placeholder="예: 경기도 양평군" />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">보일러 용량 (평수 또는 Kcal)</label>
              <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option>30평 미만 (가정용)</option>
                <option>30평~80평 (대형주택/업소)</option>
                <option>80평 이상 (공장/농가)</option>
                <option>잘 모름</option>
              </select>
            </div>

            <div className="mb-8">
              <label className="flex items-start cursor-pointer group">
                <input required type="checkbox" className="mt-1 mr-3 h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary" />
                <span className="text-sm text-gray-600 group-hover:text-dark transition-colors">
                  개인정보 수집 및 이용에 동의합니다. (상담을 위한 필수 사항)
                </span>
              </label>
            </div>

            <button type="submit" className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-orange-500/30 transition-all transform hover:scale-[1.02]">
              무료 상담 신청하기 <i className="fas fa-paper-plane ml-2"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
