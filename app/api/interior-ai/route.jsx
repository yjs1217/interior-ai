import { NextResponse } from "next/server";
import Replicate from "replicate";
import { storage } from "../../../config/firebaseConfig";
import { ref, uploadString, getDownloadURL } from "firebase/storage";

import { db } from "../../../config/db";
import { AiGeneratedImage } from "../../../config/schema";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN?.trim(),
});

export async function POST(request) {
  try {
    const data = await request.json();
    console.log("백엔드 수신 데이터:", data);

    const { imageUrl, roomType, designType, additionalReq, userEmail } = data;

    // 데이터가 비어있으면 AI 호출 전 에러 발생
    if (!imageUrl) {
      throw new Error("IMAGE_URL_MISSING_FROM_FRONTEND");
    }

    console.log("AI 모델 호출 시작...");
    const output = await replicate.run(
      "adirik/interior-design:76604baddc85b1b4616e1c6475eca080da339c8875bd4996705440484a6eac38",
      {
        input: {
          image: imageUrl,
          prompt: `A ${roomType} with a ${designType} style interior ${additionalReq || ""}`
        }
      }
    );
    console.log("AI 모델 호출 완료:", output);

    const aiGeneratedUrl = Array.isArray(output) ? output[0] : output;
    
    console.log("이미지 변환 및 Firebase 업로드 시작...");
    const response = await fetch(aiGeneratedUrl);
    const arrayBuffer = await response.arrayBuffer();
    const base64Image = `data:image/png;base64,${Buffer.from(arrayBuffer).toString("base64")}`;

    const fileName = Date.now() + ".png";
    const storageRef = ref(storage, "interior-ai/" + fileName);
    await uploadString(storageRef, base64Image, "data_url");
    const downloadUrl = await getDownloadURL(storageRef);
    console.log("Firebase 업로드 완료:", downloadUrl);

    // DB에 결과 저장
    console.log("DB 저장 시도 중...");
    const dbResult = await db.insert(AiGeneratedImage).values({
      roomType: roomType,
      designType: designType,
      orgImage: imageUrl,
      aiImage: downloadUrl,
      userEmail: userEmail
    }).returning({ id: AiGeneratedImage.id });

    console.log("DB 저장 완료:", dbResult);

    return NextResponse.json({ result: downloadUrl });

  } catch (e) {
    console.error("API 서버 상세 에러:", e); // 전체 에러 객체 출력
    return NextResponse.json({ error: e.message || "Internal Server Error" }, { status: 500 });
  }
}