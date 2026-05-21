"use client"
import React, { useEffect, useState } from 'react' // 1. useState 추가
import { useUser } from '@clerk/nextjs'
import axios from 'axios';
import { UserDetailContext } from './_context/UserDetailContext'; // 2. 바구니 불러오기
import { PayPalScriptProvider } from '@paypal/react-paypal-js';

function Provider({ children }) {
  const { user } = useUser();
  // 3. 유저 상세 정보를 저장할 상태(state) 정의
  const [userDetail, setUserDetail] = useState([]); 

  useEffect(() => {
    user && VerifyUser();
  }, [user]);

  const VerifyUser = async () => {
    const dataResult = await axios.post('/api/verify-user', {
      user: user
    });
    
    // 4. 서버(DB)에서 받아온 결과를 바구니에 저장!
    setUserDetail(dataResult.data.result); 
  }

  return (
    // 5. UserDetailContext.Provider로 감싸서 하위 모든 컴포넌트가 접근 가능하게 함
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <PayPalScriptProvider options={{ clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID }}>
        <div>{children}</div>
      </PayPalScriptProvider>
    </UserDetailContext.Provider>
  )
}

export default Provider