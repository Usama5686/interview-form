import { useState, useEffect } from "react";
import { supabase } from "../supabase";

export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from("cars").select("*");
      if (error) throw error;
      setCars(data || []);
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  const validateCar = (name, price) => {
    if (!name || !name.trim()) {
      throw new Error("Car name is required");
    }

    if (name.trim().length < 3) {
      throw new Error("Car name must be at least 3 characters");
    }

    if (name.trim().length > 20) {
      throw new Error("Car name must not exceed 20 characters");
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      throw new Error("Price must be a valid positive number");
    }

    if (priceNum > 1000) {
      throw new Error("Price must not exceed 1000");
    }
  };

  const addCar = async (name, price) => {
    try {
      validateCar(name, price);

      const { data, error } = await supabase
        .from("cars")
        .insert([{ name: name.trim(), price: parseFloat(price) }])
        .select();
      if (error) throw error;
      // Add the new car directly to the state instead of refetching
      if (data && data.length > 0) {
        setCars((prevCars) => [...prevCars, data[0]]);
      }
    } catch (error) {
      console.error("Error adding car:", error);
      throw error;
    }
  };

  const updateCar = async (id, name, price) => {
    try {
      validateCar(name, price);

      const { data, error } = await supabase
        .from("cars")
        .update({ name: name.trim(), price: parseFloat(price) })
        .eq("id", id)
        .select();
      if (error) throw error;
      // Update the specific car in the state
      if (data && data.length > 0) {
        setCars((prevCars) =>
          prevCars.map((car) => (car.id === id ? data[0] : car)),
        );
      }
    } catch (error) {
      console.error("Error updating car:", error);
      throw error;
    }
  };

  const deleteCar = async (id) => {
    try {
      const { error } = await supabase.from("cars").delete().eq("id", id);
      if (error) throw error;
      // Remove the deleted car from the state
      setCars((prevCars) => prevCars.filter((car) => car.id !== id));
    } catch (error) {
      console.error("Error deleting car:", error);
      throw error;
    }
  };

  return {
    cars,
    loading,
    addCar,
    updateCar,
    deleteCar,
    refetch: fetchCars,
  };
}
