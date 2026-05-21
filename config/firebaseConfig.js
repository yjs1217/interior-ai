import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"; // 1. Storage 도구 임포트 [cite: 322]

const firebaseConfig = {
  apiKey: "AIzaSyCjbZdhrePGcfGun8C1DLWoNSsMsWC8-qk",
  authDomain: "interior-ai-8346f.firebaseapp.com",
  projectId: "interior-ai-8346f",
  storageBucket: "interior-ai-8346f.firebasestorage.app",
  messagingSenderId: "608061800810",
  appId: "1:608061800810:web:c3ef4d29e2649cb135e513",
  measurementId: "G-7J8GCBTBCZ"
};

// 2. Firebase 앱 초기화 [cite: 326, 328]
const app = initializeApp(firebaseConfig);

// 3. Storage 인스턴스 생성 및 내보내기 (이 줄이 있어야 에러가 안 납니다) [cite: 328]
export const storage = getStorage(app);