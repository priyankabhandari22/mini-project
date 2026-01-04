import React from 'react'
import { ArrowRight } from "lucide-react";

const RightcardContent = () => {
  return (
   <div className="absolute top-0 left-0 h-full w-full px-8 py-7 flex flex-col justify-between ">
        <h2 className="text-1xl font-bold py-3 px-5 h-12 w-12 rounded-full bg-white">
          1
        </h2>
        <div className="text-l leading-relaxed text-amber-50 font-sans mt-40 ">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusantium,
          in. Lorem ipsum dolor sit amet.
        </div>
        <div className="text-amber-50 flex justify-between">
          <button className="h-10 w-30 bg-blue-500 rounded-full ">Satisfied </button>
          <button className="  h-10 w-10 bg-blue-500 rounded-full  px-2">
            <ArrowRight  />
          </button>
        </div>
      </div>
  )
}

export default RightcardContent
