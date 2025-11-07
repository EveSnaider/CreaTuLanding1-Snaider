const cartStyles = {
  cart: {
    fontSize: "1.3rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  count: {
    marginLeft: "5px",
    backgroundColor: "white",
    color: "#88C273",
    borderRadius: "50%",
    padding: "2px 6px",
    fontWeight: "bold",
  },
};

function CartWidget() {
  return (
    <div style={cartStyles.cart} aria-label="Carrito de compras" role="button">
      🛒 <span style={cartStyles.count}>3</span>
    </div>
  );
}

export default CartWidget;
