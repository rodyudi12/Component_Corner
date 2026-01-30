import ProductCard from './components/ProductCard'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import {useState} from 'react'
import './App.css'
import shoppingImage from './assets/Shopping.png'
import CartItem from './components/CartItem'

function App() {

const [cart, setCart] = useState([])
const addToCart = (product) => {
  setCart([...cart, product])
  console.log('Added to cart:', product)
}
const removeFromCart = (indexToRemove) => {
  setCart(cart.filter((_, index) => index !== indexToRemove))
}
const cartTotal = cart.reduce((total, item) => total + item.price, 0);
const products = [
  { 
    id: 1, 
    name: "Wireless Headphones", 
    price: 99.99, 
    image: "https://placehold.co/600x400",
    description: "Premium noise-cancelling headphones with 30-hour battery life"
  },
  { 
    id: 2, 
    name: "Smart Watch", 
    price: 249.99, 
    image: "https://placehold.co/600x400",
    description: "Fitness tracker with heart rate monitor and GPS"
  },
  { 
    id: 3, 
    name: "Bluetooth Speaker", 
    price: 79.99, 
    image: "https://placehold.co/600x400",
    description: "Portable waterproof speaker with 360-degree sound"
  },
  { 
    id: 4, 
    name: "Laptop Stand", 
    price: 49.99, 
    image: "https://placehold.co/600x400",
    description: "Ergonomic aluminum stand for laptops and tablets"
  },
  { 
    id: 5, 
    name: "Webcam", 
    price: 129.99, 
    image: "https://placehold.co/600x400",
    description: "4K webcam with auto-focus and noise reduction"
  },
  { 
    id: 6, 
    name: "Mechanical Keyboard", 
    price: 159.99, 
    image: "https://placehold.co/600x400",
    description: "RGB backlit keyboard with custom switches"
  }
];
  return(
    <div>
      <Header name="Rodrigo's Online Store" cartLength={cart.length}/>
      <Hero
      title="Welcome to My Online Store"
      subtitle="Best deals every day"
      CallToAction="Shop Now"
      image={shoppingImage}
      />
      {products.map(product => (
      <ProductCard
      key={product.id}
      name={product.name}
      price={product.price}
      image={product.image}
      description={product.description}
      addToCart={() => addToCart(product)}

      
      />
))}
      <div className="cart">  
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <CartItem
            key={index}
            name={item.name}
            price={item.price}
            onRemove={() => removeFromCart(index)}
          />
        ))
      )}
      <h3>Total: ${cartTotal.toFixed(2)}</h3>
</div>
      <Footer
      StoreInfo="My Online Store"
      ContactInfo="Contact us: support@mystore.com"
      />
    </div>
  )
}
export default App
