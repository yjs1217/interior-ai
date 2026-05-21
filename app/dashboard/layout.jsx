import React from "react";
import Header from "./_components/Header"; // 헤더 컴포넌트 임포트

function DashboardLayout({ children }) {
  return (
    <div>
      {/* 1. 상단에 헤더 고정 */}
      <Header /> 
      
      {/* 2. 메인 콘텐츠 영역 (반응형 패딩 및 중앙 정렬 추가) */}
      <main className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;