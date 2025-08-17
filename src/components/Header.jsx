const Header = () => {
  return (
    <div className="shadow-md bg-white">
      <div className="flex justify-between items-center p-4">
        <a href="https://www.meesho.com" className="flex items-center">
          <img
            src="https://www.meesho.com/assets/svgicons/meeshoLogo.svg"
            alt="Meesho Logo"
            className="h-8"
          />
        </a>

        <input type="search" placeholder="🔍 Try Saree, Kurti or Search by Product Code" className="border border-gray-700 rounded-lg px-4 py-2 w-96" />

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-pink-500">Become a Supplier |</a>
          <a href="#" className="hover:text-pink-500">Investor Relations |</a>
          <span className="hover:text-pink-500 cursor-pointer">👤 Profile |</span>
          <span className="hover:text-pink-500 cursor-pointer">🛒 Cart |</span>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-b ">
        <div className="flex gap-6 px-4 py-2 overflow-x-auto text-sm font-medium whitespace-nowrap">
          <a href="#" className="hover:text-pink-500">Women Ethnic</a>
          <a href="#" className="hover:text-pink-500">Women Western</a>
          <a href="#" className="hover:text-pink-500">Men</a>
          <a href="#" className="hover:text-pink-500">Kids</a>
          <a href="#" className="hover:text-pink-500">Home & Kitchen</a>
          <a href="#" className="hover:text-pink-500">Beauty & Health</a>
          <a href="#" className="hover:text-pink-500">Jewellery & Accessories</a>
          <a href="#" className="hover:text-pink-500">Bags & Footwear</a>
          <a href="#" className="hover:text-pink-500">Electronics</a>
          <a href="#" className="hover:text-pink-500">Sports & Fitness</a>
          <a href="#" className="hover:text-pink-500">Car & Motorbike</a>
          <a href="#" className="hover:text-pink-500">Office Supplies & Stationery</a>
          <a href="#" className="hover:text-pink-500">Pet Supplies</a>
          <a href="#" className="hover:text-pink-500">Food & Drinks</a>
          <a href="#" className="hover:text-pink-500">Musical Instruments</a>
          <a href="#" className="hover:text-pink-500">Books</a>
        </div>
      </div>
    </div>
  )
}

export default Header;
