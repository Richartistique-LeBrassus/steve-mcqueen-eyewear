import Image from 'next/image'
import React from 'react'

const MenWomen = () => {
  return (
    <div className="w-full h-fit grid grid-cols-1 gap-2
      sm:grid-cols-2 lg:gap-3"
    >
      <div className="relative w-full h-[45vh] md:h-[55vh] lg:h-[65vh] 2xl:h-[75vh]">
        <Image
          src="/imgs/nina.jpg"
          width={611}
          height={908}
          className="relative w-full h-full object-cover brightness-95 object-top"
          alt="Women's glasses"
        />
        <div className="absolute w-fit h-full inset-0 flex pl-4 md:pl-8 pb-16
          flex-col items-end justify-end text-white drop-shadow-2xl uppercase"
        >
          <h2 className="text-4xl">Women</h2>
        </div>
      </div>

      <div className="relative w-full h-[45vh] md:h-[55vh] lg:h-[65vh] 2xl:h-[75vh]">
        <Image
          //src="/imgs/2.webp"
          src="/imgs/camera.webp"
          width={1000}
          height={563}
          className="relative w-full h-full object-cover brightness-90 
          object-center"
          alt="Classic Icons" 
        />
        <div className="absolute w-fit h-full inset-0 flex pl-4 md:pl-8 pb-16
          flex-col items-end justify-end text-white drop-shadow-2xl uppercase"
        >
          <h2 className="text-4xl">Classic Icons</h2>
        </div>
      </div> 
    </div>
  )
}

export default MenWomen