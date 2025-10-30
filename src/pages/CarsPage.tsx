import CarsList from '../features/cars/CarsList';

import { useAppDispatch } from '../app/hooks';
import { loadCars } from '../features/cars/carsSlice';

export default function CarsPage() {
  const dispatch = useAppDispatch();

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Autók</h1>
        <button
          onClick={() => dispatch(loadCars())}
          className="px-3 py-2 rounded bg-amber-600 hover:bg-amber-400 text-sm"
        >
          Frissítés
        </button>
      </div>
      <CarsList />
    </div>
  );
}
