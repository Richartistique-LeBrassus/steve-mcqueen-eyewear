import React from 'react'

const MenWomen = () => {
  return (
    <div className="w-full h-fit grid grid-cols-1 gap-2
      sm:grid-cols-2 lg:gap-3"
    >
      <div className="relative w-full h-[45vh] md:h-[55vh] lg:h-[65vh] 2xl:h-[75vh]">
        <img 
          src="/imgs/alain.jpg" 
          className="relative w-full h-full object-cover grayscale brightness-95
          object-left"
          alt="Men's sunglasses" 
        />
        <div className="absolute w-fit h-full inset-0 flex pl-4 md:pl-8 pb-16
          flex-col items-end justify-end text-white drop-shadow-2xl uppercase"
        >
          <h2 className="text-4xl">Men</h2>
        </div>
      </div> 

      <div className="relative w-full h-[45vh] md:h-[55vh] lg:h-[65vh] 2xl:h-[75vh]">
        <img 
          src="/imgs/sharon.jpg" 
          className="relative w-full h-full object-cover grayscale brightness-105"
          alt="Women's glasses" 
        />
        <div className="absolute w-fit h-full inset-0 flex pl-4 md:pl-8 pb-16
          flex-col items-end justify-end text-white drop-shadow-2xl uppercase"
        >
          <h2 className="text-4xl">Women</h2>
        </div>
      </div>
    </div>
  )
}

export default MenWomen