import React from "react";

const products = [
  {
    id: 1,
    name: "Elite Chunky Rakhi",
    price: 160,
    image:
      "https://images.meesho.com/images/products/420245222/hhqux_512.avif?width=360",
    freeDelivery: true,
    rating: 4.0,
    reviews: 16970,
  },
  {
    id: 2,
    name: "Aagyeyi Voguish Sarees",
    price: 363,
    image:
      "https://images.meesho.com/images/products/471895046/4thbj_512.avif?width=360",
    freeDelivery: true,
    rating: 3.9,
    reviews: 32084,
  },
  {
    id: 3,
    name: "Fancy Clothes Pegs",
    price: 121,
    image:
      "https://images.meesho.com/images/products/387888523/e7xuc_512.avif?width=360",
    freeDelivery: true,
    rating: 4.1,
    reviews: 16912,
  },
   {
    id: 16,
    name: "MuscleBlaze Pre Workout WrathX",
    price: 1399,
    image:
      "https://img8.hkrtcdn.com/38823/prd_3882277-MuscleBlaze-Pre-Workout-WrathX-0.74-lb-Mango-Mayhem_o.jpg",
    freeDelivery: true,
    rating: 4.5,
    reviews: 13000
  },
  {
    id: 4,
    name: "GHAR SOAPS Magic Soap",
    offerTime: "12h : 44m : 35s",
    price: 189,
    oldPrice: 220,
    discount: "14% off",
    image:
      "https://images.meesho.com/images/products/328554683/awvbi_512.avif?width=360",
    freeDelivery: true,
    rating: 4.1,
    reviews: 101944
  },
   {
    id: 5,
    name: "Trendy Retro Men Shirts",
    price: 110,
    image:
      "https://images.meesho.com/images/products/375061729/0lurd_512.avif?width=360",
    freeDelivery: true,
    rating: 4.0,
    reviews: 51849
  },
   {
    id: 6,
    name: "Mobile Holdeers",
    price: 108,
    image:
      "https://images.meesho.com/images/products/322670745/lmjpc_512.avif?width=360",
    freeDelivery: true,
    rating: 4.0,
    reviews: 42461
  },
   {
    id: 7,
    name: "Chitrarekha Attractive Kurtis",
    price: 185,
    image:
      "https://images.meesho.com/images/products/191005346/mocgn_512.avif?width=360",
    freeDelivery: true,
    rating: 4.0,
    reviews: 96899
  },
   {
    id: 8,
    name: "Banita Vonguish Sarees",
    price: 535,
    image:
      "https://images.meesho.com/images/products/500891813/l31hh_512.avif?width=360",
    freeDelivery: true,
    rating: 4.1,
    reviews: 67115
  },
  {
    id: 15,
    name: "Avvatar Whey Protein | 2 Kg | Malai Kulfi Flavour",
    price: 6999,
    oldPrice: 8649,
    image:
      "https://www.avvatarindia.com/images/product_images/1697552226_FOP.jpg",
    freeDelivery: true,
    rating: 4.4,
    reviews: 65000
  },
  
   {
    id: 9,
    name: "Agile Funky Girls Pants",
    price: 224,
    image:
      "https://images.meesho.com/images/products/460732748/brpsa_512.avif?width=360",
    freeDelivery: true,
    rating: 4.1,
    reviews: 18398
  },
   {
    id: 10,
    name: "CHHOTE NAWAB Men's Typography Regular Polo Black Tshirts",
    price: 282,
    image:
      "https://images.meesho.com/images/products/430702251/kronx_512.avif?width=360",
    freeDelivery: true,
    rating: 3.9,
    reviews: 20539
  },
   {
    id: 11,
    name: "New Trendy Dupatta Sets",
    price: 387,
    image:
      "https://images.meesho.com/images/products/389350199/q6ujx_512.avif?width=360",
    freeDelivery: true,
    rating: 4.0,
    reviews: 6755
  },
   {
    id: 12,
    name: "Apple Iphone 16 Cases",
    price: 210,
    image:
      "https://images.meesho.com/images/products/538759617/paudd_512.avif?width=360",
    freeDelivery: true,
    rating: 4.2,
    reviews: 541
  },
   {
    id: 13,
    name: "Trendy Petite Sarees",
    price: 348,
    image:
      "https://images.meesho.com/images/products/406017874/p84lj_512.avif?width=360",
    freeDelivery: true,
    rating: 4.1,
    reviews: 24787
  },
   {
    id: 14,
    name: "Wellcore - Pure Micronised Creatine Monohydrate (122g, 33 Servings) Tropical Tango",
    price: 600,
    image:
      "https://wellversed.in/cdn/shop/files/Front___33Serv___TropicalTango_CREATINE___LISTING___WELLCORE___WELLVERSED_1_928x1008.jpg?v=1730139732",
    freeDelivery: true,
    rating: 4.5,
    reviews: 80000
  }
]

export default function ProductList() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products For You</h2>

      <div className="flex gap-6">
        <div className="w-64 border-r pr-4 ">
          <div className="mb-4 border rounded px-2 py-1">
            <label className="font-semibold">Sort by:</label>
            <select className="ml-2">
              <option>Relevance</option>
            </select>
          </div>
          <div className="border border-bg-gray-500">
          <h3 className="font-semibold">Filters</h3>
          <p className="text-gray-500 text-sm mb-2">1000+ Products</p>
          <hr className="mb-4"/>
          <select name="category" id="category">
            <option className="font-medium mb-2 ">Category</option>
            <br />
          </select>
          <hr className="mb-4"/>
          <select name="gender" id="gender">
            <option className="font-medium mb-2 ">Gender</option>
          </select>
          <hr className="mb-4"/>
          <select name="color" id="color">
            <option className="font-medium mb-2 ">Color</option>
          </select>
          <hr className="mb-4"/>
          <select name="fabric" id="fabric">
            <option className="font-medium mb-2 ">Fabric</option>
          </select>
          <hr className="mb-4"/>
          <select name="Dial Shape" id="dial-shape">
            <option className="font-medium mb-2 ">Dial Shape</option>
          </select><hr className="mb-4"/>
          <select name="size" id="size">
            <option className="font-medium mb-2 ">Size</option>
          </select>
          <hr className="mb-4"/>
          <select name="price" id="price">
            <option className="font-medium mb-2 ">Price</option>
          </select>
          <hr className="mb-4"/>
          <select name="rating" id="rating">
            <option className="font-medium mb-2 ">Rating</option>
          </select>
          <hr className="mb-4"/>
          <select name="occassion" id="occassion">
            <option className="font-medium mb-2 ">Occassion</option>
          </select>
          <hr className="mb-4"/>
          <select name="combo of" id="combo-of">
            <option className="font-medium mb-2 ">Combo of</option>
          </select>
          <hr className="mb-4"/>
          <select name="Kurta Fabric" id="kurta-fabric">
            <option className="font-medium mb-2 ">Kurta Fabric</option>
          </select>
          <hr className="mb-4"/>
          <select name="Dupatta Color" id="dupattacolor">
            <option className="font-medium mb-2 ">Dupatta Color</option>
          </select>
           <hr className="mb-4"/>
          <select name="Combo" id="combo-of">
            <option className="font-medium mb-2 ">Combo</option>
          </select>
           <hr className="mb-4"/>
          <select name="Discount" id="discount">
            <option className="font-medium mb-2 ">Discount</option>
          </select>
           <hr className="mb-4"/>
          <select name="Reversible" id="reversible">
            <option className="font-medium mb-2 ">Reversible</option>
          </select>
           <hr className="mb-4"/>
          <select name="Used For" id="used-for">
            <option className="font-medium mb-2 ">Used For</option>
          </select>
           <hr className="mb-4"/>
          <select name="Body Material" id="body-material">
            <option className="font-medium mb-2 ">Body Material</option>
          </select>
           <hr className="mb-4"/>
          <select name="Meesho Gold" id="meesho-gold">
            <option className="font-medium mb-2 ">Meesho Gold</option>
          </select>
           <hr className="mb-4"/>
          <select name="Meesho Mall" id="meesho-mall">
            <option className="font-medium mb-2 ">Meesho Mall</option>
          </select>
           <hr className="mb-4"/>
          <select name="Fit/ Shape" id="fit-shape">
            <option className="font-medium mb-2 ">Fit/ Shape</option>
          </select>
           <hr className="mb-4"/>
          <select name="Material" id="material">
            <option className="font-medium mb-2 ">Material</option>
          </select>
           <hr className="mb-4"/>
          <select name="Bottom Length" id="bottom-length">
            <option className="font-medium mb-2 ">Bottom Length</option>
          </select>
           <hr className="mb-4"/>
          <select name="Print Or Pattern Type" id="print-or-pattern-type">
            <option className="font-medium mb-2 ">Print Or Pattern Type</option>
          </select>
          <hr className="mb-4"/>
          <select name="Bottom Style" id="bottom-style">
            <option className="font-medium mb-2 ">Bottom Style</option>
          </select>
          <hr className="mb-4"/>
          <select name="Bottomwear Fabric" id="bottomwear-fabric">
            <option className="font-medium mb-2 ">Bottomwear Fabric</option>
          </select>
          <hr className="mb-4"/>
          <select name="Ornamentation" id="ornamentation">
            <option className="font-medium mb-2 ">Ornamentation</option>
          </select>
          <hr className="mb-4"/>
          <select name="Bottom Pattern Type" id="bottom-pattern-type">
            <option className="font-medium mb-2 ">Bottom Pattern Type</option>
          </select>
          <hr className="mb-4"/>
          <select name="Border" id="border">
            <option className="font-medium mb-2 ">Border</option>
          </select>
          <hr className="mb-4"/>
          <select name="Surfaces Styling" id="surfaces-styling">
            <option className="font-medium mb-2 ">Surfaces Styling</option>
          </select>
          <hr className="mb-4"/>
          <select name="Back Type" id="back-type">
            <option className="font-medium mb-2 ">Back Type</option>
          </select>
          <hr className="mb-4"/>
          <select name="Top Pattern" id="top-pattern">
            <option className="font-medium mb-2 ">Top Pattern</option>
          </select>
          <hr className="mb-4"/>
          <select name="Inner Fabric" id="inner-fabric">
            <option className="font-medium mb-2 ">Inner Fabric</option>
          </select>
          <hr className="mb-4"/>
          <select name="Loom Type" id="loom-type">
            <option className="font-medium mb-2 ">Loom Type</option>
          </select>
          <hr className="mb-4"/>
          <select name="Top Type" id="top-type">
            <option className="font-medium mb-2 ">Top Type</option>
          </select>
          <hr className="mb-4"/>
          <select name="Brand" id="brand">
            <option className="font-medium mb-2 ">Brand</option>
          </select>
          <hr className="mb-4"/>
          <select name="Compatible Models" id="compatible-models">
            <option className="font-medium mb-2 ">Compatible Models</option>
          </select>
          <hr className="mb-4"/>
          <select name="Warranty Period" id="warranty-period">
            <option className="font-medium mb-2 ">Warranty Period</option>
          </select>
          <hr className="mb-4"/>
          <select name="Waist Rise" id="waist-rise">
            <option className="font-medium mb-2 ">Waist Rise</option>
          </select>
        </div>
        </div>

        <div className="grid grid-cols-4 gap-4 flex-1">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-2 hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="rounded-lg h-48 w-full object-cover"
              />
              <h3 className="mt-2 text-sm font-semibold">{product.name}</h3>
              <p className="text-lg font-bold mt-1">₹{product.price}</p>

              {product.oldPrice && (
                <div className="text-sm text-gray-500 line-through">
                  ₹{product.oldPrice}
                </div>
              )}
              {product.discount && (
                <span className="text-green-600 text-sm font-medium">
                  {product.discount}
                </span>
              )}
              {product.offerTime && (
                <div className="text-orange-600 text-xs font-medium mt-1">
                  ⏱ {product.offerTime}
                </div>
              )}
              {product.freeDelivery && (
                <div className="bg-gray-200 text-xs font-medium px-2 py-1 mt-2 inline-block rounded-full">
                  Free Delivery
                </div>
              )} <br />
               {product.rating && (
                <div className="bg-green-500 text-lg text-white font-medium px-2 py-1 mt-2 inline-block rounded-full">
                  {product.rating} ★    
                </div>
              )}
                {product.reviews && (
                    <div className="text-xs text-gray-500 mt-1">
                    {product.reviews} reviews
                    </div>
                )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
