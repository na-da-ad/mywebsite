import { useState,useEffect } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Header from './components/Header'
import Section from './components/Section'
import Card from './components/Card'
import Footer from './components/Footer'
import AddToCard from "./components/AddTocard";
import Cash from './components/Cash'
import { BeatLoader } from "react-spinners";

const dummyData = [
  {
    id: 1,
      name: "Vitamin C Serum",
    category: "Skincare",
    price: 620,
    image: "/img/seram2.jfif",
    rate:4,
  },
  {
    id: 2,
    name: "Face Cream",
    category: "Skincare",
    price: 250,
     image: "/img/creem.jfif",
     rate:3,
  },
  {
    id: 3,
    name: " Cleanser",
    category: "Skincare",
    price: 380,
    image: "/img/cleanser.jfif",
    rate:4,
  },
 
   {
    id: 4,
    name: "Lip Gloss",
    category: "Makeup",
    price: 150,
    image: "/img/lipcloss.jfif",
    rate:3,
  },
   {
    id: 5,
    name: "Blush",
  category: "Makeup",
    price: 180,
    image: "/img/Blush.jfif",
    rate:3,
  },
   {
    id: 6,
    name: "Mascara",
  category: "Makeup",
    price: 230,
    image: "/img/Mascara.jfif",
    rate:3,
  },
  



];

function App() {

const [product,setproduct]=useState([])
const [loading,setloading]=useState(false)
const[search,setsearch]=useState('')
const[Cart,setCart]=useState([])
const [wishlist, setWishlist] = useState([]);

useEffect(()=>{
const getdata=async()=>{
setloading(true)
 await new Promise((resolve)=>{
  setTimeout(resolve,Math.random()*6000+500)
 })
 setproduct(dummyData)
 setloading(false)
}
getdata();
},[])
  if (loading) {
    return (
      <div className="loader-container">
        <BeatLoader color="#FFAFCC" size={15} />
      </div>
    );
  }

const filteredProducts = product.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);
const addToCart = (item) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find((p) => p.id === item.id);

    if (existingItem) {
      return prevCart.map((p) =>
        p.id === item.id ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      return [...prevCart, { ...item, qty: 1 }];
    }
  });
};
const increaseQty = (id) => {
  setCart((prev) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    )
  );
};
const decreaseQty = (id) => {
  setCart((prev) =>
    prev
      .map((item) =>
        item.id === id
          ? { ...item, qty: item.qty - 1 }
          : item
      )
      .filter((item) => item.qty > 0)
  );
};
const cartCount = Cart.reduce((total, item) => total + item.qty, 0);
const toggleWishlist = (item) => {
  setWishlist((prev) => {
    const exists = prev.find((p) => p.id === item.id);

    if (exists) {
      return prev.filter((p) => p.id !== item.id);
    } else {
      return [...prev, item];
    }
  });
};
const wishlistCount = wishlist.length;


  return (
    <>
      <Header
        search={search}
        setSearch={setsearch}
        cartCount={cartCount}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Section />

              <div className="products-container">
                {filteredProducts.map((item) => (
                  <Card
                    key={item.id}
                    item={item}
                    addToCart={addToCart}
                    increaseQty={increaseQty}
                    decreaseQty={decreaseQty}
                    Cart={Cart}
                  />
                ))}
              </div>
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <>
              <AddToCard cart={Cart} />
              <Cash Cart={Cart} />
            </>
          }
        />
      </Routes>

      <Footer />
    </>
  );

}

export default App
