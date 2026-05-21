"use client" // 11p: 클라이언트 컴포넌트 선언
import React, { useContext } from 'react' // 11p: useContext 훅 가져오기
import { UserButton } from '@clerk/nextjs' // 8p~10p: 유저 프로필 버튼
import { UserDetailContext } from '../../_context/UserDetailContext' // 11p: 유저 데이터 컨텍스트 가져오기
import Link from 'next/link'

function Header() {
  // 11p: useContext를 사용해 전역에 저장된 유저 정보(credits 등)를 꺼내옵니다.
  const { userDetail, setUserDetail } = useContext(UserDetailContext);

  return (
    // 상단 바 전체 레이아웃 (DaisyUI Navbar)
    <div className="navbar bg-base-100 px-5 shadow-sm">
      
      {/* 1. 왼쪽: 서비스 로고 영역 */}
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl">
          Interior AI
        </Link>
      </div>
      
      {/* 오른쪽 정렬 영역 (크레딧 버튼 + 프로필 사진) */}
      <div className="flex flex-row items-center gap-4">
        
        {/* Buy More Credits 버튼 추가 */}
        <Link href="/dashboard/buy-credits" className="btn btn-ghost">
          Buy More Credits
        </Link>

        {/* 2. 가운데: 크레딧 표시 버튼 (10p, 11p 핵심) */}
        <div className="flex-none">
          <button className="btn">
            {/* DaisyUI의 badge-secondary를 써서 분홍색 동그라미 배지를 만듭니다. */}
            <div className="badge badge-secondary">
              {/* 11p: 기존의 숫자 '3' 대신, 실제 DB에서 가져온 크레딧 점수를 유동적으로 보여줍니다. */}
              {userDetail?.credits}
            </div>
            Credits left
          </button>
        </div>
        
        {/* 3. 오른쪽 끝: 프로필 이미지 */}
        <div className="flex-none">
          <UserButton />
        </div>

      </div>

    </div>
  )
}

export default Header