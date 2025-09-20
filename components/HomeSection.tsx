export default function HomeSection() {
  return (
    <div className="h-[70vh] md:h-[80vh] xl:h-[85vh] 2xl:h-[90vh] w-full mt-16"    
    > 
      <div className="relative w-full h-full overflow-hidden">
        <img 
          src="/imgs/hero4.jpg" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-[90%]
          md:object-top xl:object-center 2xl:object-top"
          alt="Hero Background" 
        />
        <div className="absolute inset-0 flex flex-col items-center justify-end text-center 
          bottom-3 drop-shadow-2xl gap-6
        text-white uppercase p-4">
          <h1 className="tracking-wider text-4xl font-light">
            THE ICONIC<br/> THOMAS CROWN FRAMES
          </h1>
          <h3 className="tracking-tighter text-lg">
            Explore<br/> The 1968 Collection
          </h3>
          <button
            aria-label="dummy"
            className="py-3 px-8 rounded-xs border-2 border-neutral-50 hover:cursor-pointer
            hover:scale-105 duration-700 transition-all"
          >
            <p className="uppercase">
              Shop 1968 Sunglasses
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}