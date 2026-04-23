import CarList from "./components/CarList";

const App = () => (
  <div>
    <h1>Welcome to the Car Showroom!</h1>
    <CarList make="Tesla" />
    <CarList make="Honda" />
  </div>
);

export default App;
