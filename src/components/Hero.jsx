const Hero = () => {
  return (
    <>
      <img src="https://images.meesho.com/images/marketing/1746425994914.webp" alt="Hero" className="w-full h-auto" />
      <div className="absolute top-1/3 right-4 text-white">
        <h1 className="text-1xl md:text-5xl font-bold">
          Smart Shopping <br /> Trusted by Millions
        </h1>
        <button className="bg-white text-pink-900 font-bold px-12 py-3 rounded-lg mt-7 shadow-lg hover:bg-pink-100 transition">
          Shop Now
        </button>
      </div>
      <div className="flex bg-pink-100 shadow-md p-2">
           <div className="flex justify-center items-center bg-white p-3 text-sm font-medium w-full gap-7 rounded-lg">
             <p>📦7 Days Easy Return </p>
             <p>|</p>
            <p>💸Cash on Delivery </p>
            <p>|</p>
            <p>🛍️Lowest Prices</p>
           </div>
          </div>
      </>
    
  )
}

export default Hero;

