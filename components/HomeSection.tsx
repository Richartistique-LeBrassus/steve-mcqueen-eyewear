import Image from "next/image";

export default function HomeSection() {
  return (
      <div className="relative w-full h-[91vh]
         overflow-hidden mt-16 md:mt-20 xl:mt-24"
      >               
        <Image
          src="/imgs/sharon-2.jpg"
          width={3220}
          height={2385}
          className="relative w-full h-full object-cover brightness-[90%]"
          alt="Women's glasses"
        />        
        <div className="absolute inset-0 flex flex-col items-center justify-end text-center 
          bottom-12 drop-shadow-2xl gap-6
        text-white uppercase p-4">
          <h1 className="tracking-wider text-3xl font-light">
            THE ICONIC<br/> 12+1 FRAMES
          </h1>
          <h3 className="tracking-tighter text-lg">
            Explore<br/> The 1969 Collection
          </h3>
          <button
            aria-label="dummy"
            className="py-2 px-7 rounded-xs border-2 border-neutral-50 hover:cursor-pointer
            hover:scale-105 duration-700 transition-all"
          >
            <p className="uppercase">
              Shop 1969 Sunglasses
            </p>
          </button>
        </div>
    </div>
  );
}