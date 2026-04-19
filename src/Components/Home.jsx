import React, { useState } from 'react'
import UploadImage from './UploadImage'
import PreviewImage from './PreviewImage'
import {enhancedImageApi} from '../utils/imageEnhancedService'

const Home = () => {

    const [uploadImage, setuploadImage] = useState()
    const [previewImage, setpreviewImage] = useState(null)
    const [loading, setloading] = useState(false)

    const uploaded = async (image) => {
        setuploadImage(URL.createObjectURL(image))
        setloading(true)

        try {
          const enhancedImage = await enhancedImageApi(image)
          setpreviewImage(enhancedImage)
          setloading(false)
        } catch (error) {
          console.error('Error enhancing image:', error.message)
        }
      }

  return (
    <div className='flex flex-col items-center justify-center h-screen text-white'>
        <h1 className='text-4xl font-semibold'>AI Image Enhancer</h1>
        <p className='text-gray-300 text-sm mt-5'>Upload Your Image and Get Enhanced Image</p>
        <UploadImage uploaded={uploaded} />
        <PreviewImage upload={uploadImage} preview={previewImage} loading={loading} />
        <h1 className='text-gray-300 mt-10'>Created By Sanjay Bairagi</h1>
    </div>
  )
}

export default Home
