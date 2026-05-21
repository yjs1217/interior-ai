import React from 'react'
import ReactBeforeSliderComponent from 'react-before-after-slider-component';
import 'react-before-after-slider-component/dist/build.css';

function RoomDesignCard({room}) {
  return (
    <div className='shadow-md rounded-md p-3 border hover:shadow-lg cursor-pointer'>
        <ReactBeforeSliderComponent
            firstImage={{
                imageUrl: room?.aiImage
            }}
            secondImage={{
                imageUrl: room?.orgImage
            }}
        />
        <div className='mt-2'>
            <h2 className='font-bold text-lg'>{room?.roomType}</h2>
            <h2 className='text-sm text-gray-400'>{room?.designType}</h2>
        </div>
    </div>
  )
}

export default RoomDesignCard
