const categories = [
  {
    name: "Ethnic Wear",
    image: "https://images.meesho.com/images/marketing/1744634654837.webp"
  },
  {
    name: "Western Dresses",
    image: "https://images.meesho.com/images/marketing/1744634725496.webp"
  },
  {
    name: "Menswear",
    image: "https://images.meesho.com/images/marketing/1744634780426.webp"
  },
  {
    name: "Footwear",
    image: "https://static.nike.com/a/images/w_1280,q_auto,f_auto/51118b6e-97a9-4537-b906-18c8d64fb1c4/air-jordan-1-mid-gym-red-and-black-554724-660-release-date.jpg"
  },
  {
    name: "Home Decor",
    image: "https://images.meesho.com/images/marketing/1744634835018.webp"
  },
  {
    name: "Beauty",
    image: "https://images.meesho.com/images/marketing/1744634871107.webp"
  },
  {
    name: "Accessories",
    image: "https://images.meesho.com/images/marketing/1744634909968.webp"
  }
]

export default function CategoryCards() {
  return (
    <div className="flex flex-col items-center">
     
      <div className="flex flex-wrap justify-center gap-8 p-6">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <div className="bg-pink-100 rounded-t-full rounded-b-lg w-36 h-36 flex items-center justify-center">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-31 h-31 object-contain"
              />
            </div>
            <p className="mt-3 text-gray-800 text-sm font-small text-center">
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
