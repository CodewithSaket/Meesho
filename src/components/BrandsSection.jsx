
export default function BrandsSection() {
  const brands = [
    { image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/NIVEA_logo_2021.svg/1024px-NIVEA_logo_2021.svg.png" }, // Nivea
    { image: "https://i.pinimg.com/736x/b2/16/ae/b216aeadcf434aff0f744cd316441109.jpg" }, // Himalaya
    { image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpEgzxJ7QpT-A3Jz-4932zSbp6QHFSrSQNvw&s" }, // MI
    { image: "https://substackcdn.com/image/fetch/$s_!SHJn!,w_1200,h_600,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc7a5fbfb-bb7f-40f3-a179-21fead60b632_1000x1000.jpeg" }, // Bata
    { image: "https://media.licdn.com/dms/image/v2/C560BAQH9eLvJot-vUg/company-logo_200_200/company-logo_200_200/0/1672988129988/buywow_logo?e=2147483647&v=beta&t=Sy1fJV8OzEQuXSFF5hxCR-Ypwr5dhRbfiwiG6ZS8mMU" }, // WOW
    { image: "https://i.pinimg.com/736x/1c/14/21/1c1421b8f0bd95903e212017ebf4b0b8.jpg" }, // Mamaearth
    { image: "https://www.wildstone.in/cdn/shop/files/WS_WEB_LOGO_WHITE.png?v=1657778799" }, //Wild Stone
    { image: "https://i.pinimg.com/736x/3d/c2/77/3dc277d9b7eae42cb4fbef1f05909e61.jpg" }, // Plum
  ]

  return (
    <div className="bg-purple-100 py-4 px-4">
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 flex-shrink-0 shadow-sm"
          >
            <img
              src={brand.image}
              alt={`brand-${index}`}
              className="h-20 w-30 mt-2 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
