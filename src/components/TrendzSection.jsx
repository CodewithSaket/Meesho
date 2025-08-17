const trendItems = [
  {
    title: "Summer Dresses",
    img: "https://images.meesho.com/images/marketing/1744635893307.webp",
  },
  {
    title: "Baggy Jeans",
    img: "https://images.meesho.com/images/marketing/1744635812270.webp",
  },
  {
    title: "Earrings",
    img: "https://images.meesho.com/images/marketing/1744635870215.webp",
  },
  {
    title: "Chic Flats",
    img: "https://images.meesho.com/images/marketing/1744635846873.webp",
  },
];

export default function TrendzSection() {
  return (
    <div className="relative w-full">
     
      <img
        src="https://images.meesho.com/images/marketing/1744698143534.webp"
        alt="Trendz Banner"
        className="w-full object-cover"
      />

     
      <div className="absolute inset-0 flex items-center justify-between px-10">
        
        <div>
          <button className="bg-white text-purple-900 px-6 py-3 mt-20 rounded-lg font-semibold hover:bg-gray-100 hover:scale-110 transition-transform duration-200 shadow-md">
            Shop Now
          </button>
        </div>

       
        <div className="flex gap-6">
          {trendItems.map((item, idx) => (
            <div
              key={idx}
              className=" p-2 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform duration-200"
            >
              <img
                src={item.img}
                alt={item.title}
                className="rounded-lg w-[150px] h-[180px] object-cover shadow-md"
              />
              <p className="mt-3 text-purple-900 font-semibold bg-white px-5 py-1 rounded-lg shadow-sm">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
