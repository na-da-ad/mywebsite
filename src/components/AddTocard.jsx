import "./Addtocard.css";
const AddToCard = ({ cart }) => {
  return (
  <div className="cart-container">
  {cart.map((item) => (
    <div className="cart-card" key={item.id}>
      
      <img src={item.image} alt={item.name} />

      <div className="cart-info">
        <h3>{item.name}</h3>
        <p>{item.category}</p>
        <span>{item.price} EGP</span>
      </div>

      <div className="cart-qty">
     
        <span>qty{item.qty}</span>
    
      </div>

    </div>
  ))}
</div>
  );
};

export default AddToCard;