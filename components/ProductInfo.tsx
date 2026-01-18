
import React from 'react';

const ProductInfo: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-primary py-16 text-white text-center">
        <h1 className="text-4xl font-extrabold mb-4">제품 상세 사양</h1>
        <p className="text-blue-200">HeatSave 모델별 스펙 및 인증 현황을 확인하세요.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img src="https://picsum.photos/id/201/600/600" alt="Product Spec" className="rounded-2xl shadow-xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">모델별 권장 사용</h2>
            <div className="space-y-4">
              <div className="p-4 border rounded-xl flex justify-between items-center">
                <span className="font-bold">HS-100 (소형)</span>
                <span className="text-secondary font-bold">~30평 미만</span>
              </div>
              <div className="p-4 border-2 border-primary rounded-xl flex justify-between items-center bg-blue-50">
                <span className="font-bold">HS-200 (중형)</span>
                <span className="text-secondary font-bold">30평 ~ 80평</span>
              </div>
              <div className="p-4 border rounded-xl flex justify-between items-center">
                <span className="font-bold">HS-500 (산업용)</span>
                <span className="text-secondary font-bold">공장/농가용</span>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
              <h4 className="font-bold mb-4 flex items-center">
                <i className="fas fa-list-ul mr-2 text-primary"></i> 상세 사양 테이블
              </h4>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b"><td className="py-2 text-gray-500">소재</td><td className="py-2 font-semibold">STS 316L (고내식성)</td></tr>
                  <tr className="border-b"><td className="py-2 text-gray-500">입출구 직경</td><td className="py-2 font-semibold">75mm / 100mm / 125mm</td></tr>
                  <tr className="border-b"><td className="py-2 text-gray-500">열회수 방식</td><td className="py-2 font-semibold">대향류 열교환 방식</td></tr>
                  <tr><td className="py-2 text-gray-500">A/S 기간</td><td className="py-2 font-semibold">무상 3년 보증</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold mb-8">특허 및 기술 인증</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-40 h-56 bg-white border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center p-4">
                <i className="fas fa-certificate text-accent text-4xl mb-4"></i>
                <p className="text-xs font-bold text-gray-400">특허 제2024-XXXXX호</p>
                <p className="text-sm mt-2">에너지 절감 기술 인증</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
