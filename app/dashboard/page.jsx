import React from 'react'
import Listing from './_components/Listing' // 리스팅 컴포넌트 임포트

function Dashboard() {
  return (
    <div>
      {/* 본인 학번 및 성함 표시 */}
      <div className="text-sm text-gray-400 mb-4">
        Dashboard 2021700053 윤주상
      </div>
      
      {/* 메인 리스팅 섹션 렌더링 */}
      <Listing />
    </div>
  )
}

export default Dashboard;