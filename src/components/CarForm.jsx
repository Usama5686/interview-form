import { useState } from "react";
import "../styles/CarForm.css";

export default function CarForm({ onAddCar, carCount = 0 }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const MAX_CARS = 5;
  const isLimitReached = carCount >= MAX_CARS;

  const validateForm = () => {
    setError("");

    if (!name.trim()) {
      setError("Car name is required");
      return false;
    }

    if (name.trim().length < 3) {
      setError("Car name must be at least 3 characters");
      return false;
    }

    if (name.trim().length > 20) {
      setError("Car name must not exceed 20 characters");
      return false;
    }

    if (!price || price === "") {
      setError("Price is required");
      return false;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setError("Price must be a valid positive number");
      return false;
    }

    if (priceNum > 1000) {
      setError("Price must not exceed 1000");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await onAddCar(name, price);
      setName("");
      setPrice("");
      setError("");
    } catch (err) {
      setError(err.message || "Failed to add car");
    }
  };

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}
      <div className="form-group">
        <input
          type="text"
          placeholder="Car Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength="20"
        />
        <span className="char-count">{name.length}/20</span>
      </div>
      <div className="form-group">
        <input
          type="number"
          placeholder="Price (Max: 1000)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="1"
          max="1000"
          step="0.01"
        />
      </div>
      <button type="submit" disabled={isLimitReached}>
        Add Car
      </button>
      {isLimitReached && (
        <div className="limit-warning">
          ⚠️ Maximum of 5 cars allowed. Delete a car to add a new one.
        </div>
      )}
    </form>
  );
}
