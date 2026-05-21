import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    // 이 div 태그가 로그인 창을 화면 정중앙으로 몰아줍니다.
    <div className="min-h-screen flex items-center justify-center">
      <SignIn />
    </div>
  )
}