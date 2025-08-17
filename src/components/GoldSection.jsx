export default function GoldSection() {
  const categories = [
    { image: "https://images.meesho.com/images/marketing/1744722796811.webp" },
    { image: "https://images.meesho.com/images/marketing/1744635113661.webp" },
    { image: "https://images.meesho.com/images/marketing/1744635139351.webp" },
    { image: "https://images.meesho.com/images/marketing/1744635189897.webp" }
  ]

  return (
    <div className="relative w-full min-h-[500px]">
     
      <img
        src="https://images.meesho.com/images/marketing/1744698265981.webp"
        alt="Gold Banner"
        className="absolute inset-0 w-full h-full object-cover"
      />
       
      

      
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

 
      <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-center justify-between h-full px-6 lg:px-20 py-10 text-white">
        
        
        <div className="max-w-md text-center lg:text-left">
            
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
          </div>
        </div>
        <button className="bg-transparent border-yellow-400 text-yellow-400 px-6 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition">
            Shop Now
          </button>
          <div className="grid grid-cols-2 gap-6 mt-8 lg:mt-0">
            
            

            {categories.map((cat, i) => (
              <div key={i} className="flex px-4 py-2 items-center text-center cursor-pointer">

                <div className="flex items-center mt-12  justify-center bg-brown hover:scale-90 transition-transform duration-200 rounded-lg  w-32 h-32">
                  <img
                  src={cat.image}
                />
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
