"use client"
import React, { useState } from 'react'

function DesignType({ selectedDesignType }) {
    // [cite: 519, 553] public 폴더의 실제 파일명(소문자)과 확장자(.jpg)를 일치시킵니다.
    const designs = [
        { name: 'Americana', image: '/americana.jpg' },
        { name: 'Bohemian', image: '/bohemian.jpg' },
        { name: 'Farmhouse', image: '/farmhouse.jpg' },
        { name: 'Maximalist', image: '/maximalist.jpg' },
        { name: 'Neo-industrial', image: '/neo-industrial.jpg' },
        { name: 'Scandinavian', image: '/scandinavian.jpg' },
        { name: 'Minimalist', image: '/minimalist.jpg' }
    ];

    const [selectedOption, setSelectedOption] = useState();

    return (
        <div className='mt-5'>
            <label className='text-gray-500'>Select Interior Design Type</label>
            {/* [cite: 572, 612] 4열 그리드 레이아웃 */}
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-3'>
                {designs.map((design, index) => (
                    <div key={index} 
                        onClick={() => {
                            setSelectedOption(design.name); 
                            selectedDesignType(design.name); 
                        }}
                        className='cursor-pointer hover:opacity-80 transition-opacity'>
                        
                        {/* [cite: 636, 638] 선택 시 파란색 테두리 효과 */}
                        <div className={`relative aspect-square w-full overflow-hidden rounded-lg border-2
                            ${selectedOption === design.name ? 'border-primary ring-2 ring-primary' : 'border-transparent'}`}>
                            <img 
                                src={design.image} 
                                className="absolute inset-0 w-full h-full object-cover rounded-lg" 
                                alt={design.name}
                            />
                        </div>
                        <h2 className='text-center mt-2 font-medium'>{design.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DesignType