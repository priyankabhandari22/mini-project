import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const content = () => {
  return (
    <div className='flex item-center gap-1 h-[85vh]  px-9 py-2'>
     < LeftContent/> 
     < RightContent/> 
    </div>
  )
}

export default content
