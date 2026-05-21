"use client"
import React, { useState } from 'react'

function ImageSelection({selectedFile}) {
  // 이미지를 저장할 state 생성
  const [selectedImage, setSelectedImage] = useState(null);

  const onFileSelected = (event) => {
    const file = event.target.files[0];
    if (file) {
      // 파일을 브라우저에서 볼 수 있는 임시 URL로 변환
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
        selectedFile(file); // 부모 컴포넌트로 선택된 파일 객체 전달
    }
  }

  return (
    <div>
      <label className='block mb-2'>Select Image of your room</label>
      <div>
        <input 
          type="file" 
          accept="image/*" 
          className="file-input file-input-bordered w-full max-w-xs"
          onChange={onFileSelected}
        />
      </div>

      {/* 이미지가 있을 때만 미리보기 영역을 보여줌 */}
      {selectedImage && (
        <div style={{
          marginTop: '20px',
          maxWidth: '500px',
          width: '100%'
        }}>
          <img 
            src={selectedImage} 
            alt="Selected room" 
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          />
        </div>
      )}
    </div>
  )
}

export default ImageSelection