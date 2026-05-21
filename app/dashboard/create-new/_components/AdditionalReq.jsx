import React from 'react'

function AdditionalReq({ additionalReqInput }) {
  return (
    <div className='mt-5'>
        {/* PDF 35p: 라벨 설정 */}
        <div className="label">
            <span className="label-text text-gray-500">
                Enter Additional Requirements (Optional)
            </span>
        </div>

        {/* PDF 36p: DaisyUI 클래스를 사용한 Textarea */}
        <textarea 
            className="textarea textarea-bordered h-24 w-full"
            onChange={(e) => additionalReqInput(e.target.value)} 
        ></textarea>
    </div>
  )
}

export default AdditionalReq