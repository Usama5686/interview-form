import { useCars } from "./hooks/useCars";
import CarForm from "./components/CarForm";
import CarList from "./components/CarList";
import "./App.css";

function App() {
  const { cars, loading, addCar, updateCar, deleteCar } = useCars();

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚗 Car Manager</h1>
        <p className="app-subtitle">Manage your car inventory</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <h2>Add New Car</h2>
          <CarForm onAddCar={addCar} carCount={cars.length} />
        </section>

        <section className="list-section">
          {loading ? (
            <div className="loading">Loading cars...</div>
          ) : (
            <CarList cars={cars} onUpdate={updateCar} onDelete={deleteCar} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
