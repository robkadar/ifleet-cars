import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loadCars } from './carsSlice';
import Loader from '../../components/Loader';
import ErrorState from '../../components/ErrorState';

export default function CarsList() {
  const dispatch = useAppDispatch();
  const { list, loading, error, lastUpdated } = useAppSelector(s => s.cars);

  useEffect(() => {
    if (!lastUpdated) dispatch(loadCars());
  }, [dispatch, lastUpdated]);

  if (loading) return <Loader />;
  // if (error) return <ErrorState message={error} />;

  if (error) return <ErrorState message={error} retry={() => dispatch(loadCars())} />;


  return (
    <ul className="space-y-2 ">
      {list.map(car => (
        <li key={car.license_no} className="border rounded p-3 flex justify-between">
          <span>{car.license_no} — {car.positions.length} pozíció</span>
          <Link className="text-blue-600 hover:text-green-400 font-medium" to={`/cars/${encodeURIComponent(car.license_no)}`}>Részletek</Link>
        </li>
      ))}
    </ul>
  );
}
