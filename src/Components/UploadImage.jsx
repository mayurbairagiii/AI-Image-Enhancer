import React from 'react'

const UploadImage = ({uploaded}) => {

  const imageUploadHandler = (e) => {
    uploaded(e.target.files[0])
  }

  return (
    <div>
        <div className='h-[50px] sm:h-[60px] md:h-[5vw] w-full sm:w-[60%] md:w-[20vw] bg-white rounded-lg mt-5 flex items-center justify-center text-black font-bold'>
            <label htmlFor="fileInput" className='w-full flex justify-center'>
            <input onChange={imageUploadHandler} type="file" id='fileInput' className='hidden' />
            <h1 className='border-dashed border-2 hover:border-blue-600 px-6 sm:px-8 md:px-[3vw] py-2 md:py-[.8vw] bg-gray-200 cursor-pointer text-sm sm:text-base md:text-[1vw]'>
              Upload Your Image
            </h1>
            </label>
        </div>
    </div>
  )
}

export default UploadImage