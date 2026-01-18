
import React from 'react';

const Gallery: React.FC = () => {
  const cases = [
    { title: '경기도 양평 전원주택', tag: '가정용', img: 'https://picsum.photos/id/104/600/400' },
    { title: '충남 부여 방울토마토 농가', tag: '농업용', img: 'https://picsum.photos/id/106/600/400' },
    { title: '강원도 춘천 식품공장', tag: '산업용', img: 'https://picsum.photos/id/107/600/400' },
    { title: '제주도 서귀포 펜션', tag: '숙박업소', img: 'https://picsum.photos/id/108/600/400' },
    { title: '전북 남원 오이 하우스', tag: '농업용', img: 'https://picsum.photos/id/111/600/400' },
    { title: '경북 경주 기와 주택', tag: '가정용', img: 'https://picsum.photos/id/112/600/400' },
  ];

  return (
    <div className="bg-light min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold mb-4">설치 현장 갤러리</h1>
          <p className="text-gray-600">전국 곳곳에서 HeatSave가 난방비를 지키고 있습니다.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <div key={i} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all hover:-translate-y-2">
              <img src={c.img} alt={c.title} className="w-full h-64 object-cover" />
              <div className="absolute top-4 left-4 bg-primary text-white text-xs px-3 py-1 rounded-full">
                {c.tag}
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg">{c.title}</h4>
                <p className="text-gray-500 text-sm mt-2">설치 완료일: 2024. 01</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-secondary font-bold">절감률 30%</span>
                  <button className="text-primary font-bold text-sm flex items-center">
                    상세보기 <i className="fas fa-chevron-right ml-1 text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
