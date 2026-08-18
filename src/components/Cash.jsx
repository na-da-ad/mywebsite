import './Cash.css';
function Cash({ Cart }) {
  const total = Cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cash">
      <h2>Total: {total} EGP</h2>
    </div>
  );
}

export default Cash;