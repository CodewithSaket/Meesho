const BrandsCards = () => {
  return (
    <div className="flex flex-col mt-4 p-8 font-semibold text-3xl">
      <div className="flex justify-between font-normal items-center">
        <h1>Original Brands☑️</h1>
        <h3 className="flex text-lg font-normal text-pink-900 cursor-pointer hover:underline">
          VIEW ALL➤
        </h3>
      </div>

     
      <div className="grid grid-cols-5 gap-5 mt-10">
        <div className="flex items-center justify-center bg-white rounded-xl cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635542873.webp"
            alt="Brand 1"
          />
        </div>
        <div className="flex items-center justify-center bg-white rounded-xl cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635521751.webp"
            alt="Brand 2"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-center rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635497001.webp"
            alt="Brand 3"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-center rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635464683.webp"
            alt="Brand 4"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-center rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635432891.webp"
            alt="Brand 5"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-center rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635402151.webp"
            alt="Brand 6"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-center rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635614888.webp"
            alt="Brand 7"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="flex items-center justify-center rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
          <img
            src="https://images.meesho.com/images/marketing/1744635646070.webp"
            alt="Brand 8"
            className="object-contain w-full h-full"
          />
        </div>
      </div>
    </div>
  )
}

export default BrandsCards;
