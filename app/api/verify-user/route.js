import { NextResponse } from "next/server";
import { db } from "../../../config/db";
import { Users } from "../../../config/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
    const { user } = await req.json();

    try {
        // 1. DB에 해당 이메일을 가진 유저가 있는지 먼저 찾아봅니다. (33페이지 내용)
        const userInfo = await db.select().from(Users).where(
            eq(Users.email, user?.primaryEmailAddress?.emailAddress)
        );

        console.log("User:", userInfo);

        // 2. 만약 조회가 안 된다면(데이터가 없다면) 새로 추가합니다. (34페이지 내용)
        if (userInfo?.length == 0) {
            const SaveResult = await db.insert(Users).values({
                name: user?.fullName,
                email: user?.primaryEmailAddress?.emailAddress,
                imageUrl: user?.imageUrl
            }).returning({ Users }); // 저장된 후 그 데이터를 다시 돌려받습니다.

            console.log("신규 유저 저장 완료:", SaveResult);
            return NextResponse.json({ 'result': SaveResult[0].Users });
        }

        // 3. 이미 있는 유저라면 기존 정보를 반환합니다.
        return NextResponse.json({ 'result': userInfo[0] });

    } catch (e) {
        return NextResponse.json({ error: e });
    }
}