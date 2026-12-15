import { useState } from 'react';
import SelectBox from './SelectBox';

const DEFAULT_CARS = ['Mercedes S600', 'BMW M4', 'Audi R8', 'Porsche 911'];
const DEFAULT_COLORS = ['Black', 'White', 'Red', 'Blue'];

export default function MyCar({ cars = DEFAULT_CARS, colors = DEFAULT_COLORS }) {
  const [selectedCar, setSelectedCar] = useState({
    car: cars[0],
    color: colors[0],
  });

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setSelectedCar((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  return (
    <div>
      <h2>Select your car</h2>

      <SelectBox
        label="Select a car"
        name="car"
        value={selectedCar.car}
        options={cars}
        onChange={handleSelectChange}
      />

      <SelectBox
        label="Select a color"
        name="color"
        value={selectedCar.color}
        options={colors}
        onChange={handleSelectChange}
      />

      <h3>
        You selected a {selectedCar.color} - {selectedCar.car}
      </h3>
    </div>
  );
}