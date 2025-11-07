import NavBar from "./components/navBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";

function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer greeting="¡Bienvenido a Nutriéndote! Descubrí productos saludables para tu bienestar." />
    </>
  );
}

export default App;
