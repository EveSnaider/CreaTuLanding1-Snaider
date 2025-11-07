const itemStyles = {
  container: {
    padding: "30px",
    textAlign: "center",
    color: "#4A4A4A",
    backgroundColor: "#f7f7f7",
    minHeight: "60vh",
  },
};

function ItemListContainer({ greeting }) {
  return (
    <div style={itemStyles.container}>
      <h2>{greeting}</h2>
    </div>
  );
}

export default ItemListContainer;
