"use client"
import { useUser } from '@clerk/nextjs'
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import { db } from '../../../config/db';
import { desc, eq } from 'drizzle-orm';
import { AiGeneratedImage } from '../../../config/schema';

import RoomDesignCard from './RoomDesignCard';
import AiOutputDialog from '../create-new/_components/AiOutputDialog';

function Listing() {
  const { user } = useUser();
  // 생성된 인테리어 데이터를 저장하기 위한 state array
  const [userRoomList, setUserRoomList] = useState([]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState();

  useEffect(() => {
    user && GetUserRoomList();
  }, [user]);

  const GetUserRoomList = async () => {
    const result = await db.select().from(AiGeneratedImage)
      .where(eq(AiGeneratedImage.userEmail, user?.primaryEmailAddress?.emailAddress))
      .orderBy(desc(AiGeneratedImage.id));

    console.log(result);
    setUserRoomList(result);
  }

  return (
    <div>
      {/* 상단 웰컴 메시지 및 생성 버튼 영역 */}
      <div className="flex justify-between items-center text-xl font-bold">
        <span>Hello, {user?.fullName}</span>
        <Link href="/dashboard/create-new">
          <button className="btn btn-primary">
            + Generate AI Interior
          </button>
        </Link>
      </div>

      {/* 조건부 렌더링 영역 */}
      <div className="mt-10">
        {userRoomList?.length === 0 ? (
          /* 21페이지 실습과제 #18-3 요구사항 스타일링 적용 */
          <div className="flex justify-center items-center h-full text-2xl text-gray-500 mt-32">
            No Interior AI Designs Generated Yet
          </div>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
            {userRoomList.map((room, index) => (
              <div key={index} onClick={() => {
                setOpenDialog(true);
                setSelectedRoom(room);
              }}>
                <RoomDesignCard room={room} />
              </div>
            ))}
          </div>
        )}
      </div>
      <AiOutputDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        aiImage={selectedRoom?.aiImage}
        orgImage={selectedRoom?.orgImage}
      />
    </div>
  )
}

export default Listing;