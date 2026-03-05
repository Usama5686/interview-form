import { useState } from "react";
import "../styles/CarItem.css";

export default function CarItem({ car, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(car.name);
  const [editPrice, setEditPrice] = useState(car.price);
  const [error, setError] = useState("");

  const validateForm = () => {
    setError("");

    if (!editName.trim()) {
      setError("Car name is required");
      return false;
    }

    if (editName.trim().length < 3) {
      setError("Car name must be at least 3 characters");
      return false;
    }

    if (editName.trim().length > 20) {
      setError("Car name must not exceed 20 characters");
      return false;
    }

    const priceNum = parseFloat(editPrice);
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

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await onUpdate(car.id, editName, editPrice);
      setIsEditing(false);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to update car");
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditName(car.name);
    setEditPrice(car.price);
    setError("");
  };

  if (isEditing) {
    return (
      <li className="car-item editing">
        <form className="edit-form" onSubmit={handleUpdate}>
          {error && <div className="form-error">{error}</div>}
          <div className="edit-group">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              maxLength="20"
            />
            <span className="char-count">{editName.length}/20</span>
          </div>
          <input
            type="number"
            value={editPrice}
            onChange={(e) => setEditPrice(e.target.value)}
            min="1"
            max="1000"
            step="0.01"
          />
          <button type="submit" className="btn-update">
            Update
          </button>
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className="car-item">
      <span className="car-info">
        {car.name} - <strong>${parseFloat(car.price).toFixed(2)}</strong>
      </span>
      <div className="car-actions">
        <button className="btn-edit" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(car.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}
