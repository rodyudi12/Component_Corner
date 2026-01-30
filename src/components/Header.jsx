import './Header.css'

function Header({name, cartLength}) {
    return (
    <header className="header"> 
      <h1>{name}</h1>
      <nav>
        <a href="#">Home</a> | 
        <a href="#">Products</a> | 
        <a href="#">Contact</a>
      </nav>
        <div className="cart-container"> 
        <span className="cart-icon">🛒</span> 
        <span className="cart-count">{cartLength}</span>
        </div>
    </header>
    )
}
export default Header