import CarItem from "./CarItem";
import "../styles/CarList.css";

export default function CarList({ cars, onUpdate, onDelete }) {
  if (cars.length === 0) {
    return (
      <div className="empty-state">
        <p>No cars added yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="car-list-container">
      <h2>Your Cars</h2>
      <ul className="car-list">
        {cars.map((car) => (
          <CarItem
            key={car.id}
            car={car}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
