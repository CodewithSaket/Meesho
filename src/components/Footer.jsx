import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-pink-50 text-gray-700 py-10 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-3xl text-bg-black mt-7 font-normal">Shop Non-Stop on Meesho</h2>
          <p className="mt-3 text-gray-600 font-normal mt-7">
            Trusted by crores of Indians <br />
            Cash on Delivery | Free Delivery
          </p>
          <div className="flex items-center gap-3 mt-7">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-12"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-12"
            />
          </div>
        </div>

        <div>
          <ul className="space-y-3 text-sm  p-4">
            <li className="font-semibold text-lg">Careers</li>
            <li className="text-lg font-semibold">Become a <br />supplier</li>
            <li className="text-lg font-semibold">Hall of Fame</li>
            <li className="text-lg font-semibold">Sitemap</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Reach out to us</h3>
          <div className="flex gap-3 text-xl mb-4">
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <FaLinkedinIn />
            <FaTwitter />
          </div>

        <div>
          <ul className="space-y-3 text-sm  p-4">
            <li className="font-semibold text-lg">Legal and Policies</li>
            <li className="text-lg font-semibold">Meesho Tech Blog</li>
            <li className="text-lg font-semibold">Notices and Returns</li>
          </ul>
           
        </div>
</div>
        <div>
          <h3 className="font-semibold mb-2">Contact Us</h3>
          <p className="text-sm text-gray-500">
            Meesho Technologies Private Limited <br />
            CIN: U62099KA2024PTC186568 <br />
            3rd Floor, Wing-E, Helios Business Park,<br />
            Kadubeesanahalli Village, Varthur Hobli, <br />
            Outer Ring Road Bellandur, <br />
            Bangalore, Bangalore South, Karnataka, India, 560103 <br />
            E-mail address: query@meesho.com
          </p>
          <p className="text-xs text-gray-400 mt-3">
            © 2015-2025 Meesho.com
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
