import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

export default function CarDetail() {
  const { license_no } = useParams();
  const car = useAppSelector((s) =>
    s.cars.list.find((c) => c.license_no === license_no)
  );

  if (!car) {
    return (
      <p className="text-sm text-slate-300">
        Nincs ilyen autó vagy még nem töltöttük be az adatokat.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{car.license_no}</h2>
        <Link to="/" className="text-blue-600 hover:text-green-400">
          Vissza
        </Link>
      </div>

      {car.positions.length === 0 ? (
        <p className="text-sm text-slate-300">Nincs pozíció.</p>
      ) : (
        <ul className="divide-y divide-slate-700">
          {car.positions.map((pos, idx) => (
            <li key={`${pos.t}-${idx}`} className="py-2">
              <div className="text-sm text-shadow-stone-500 font-semibold">
                {new Date(pos.t).toLocaleString("hu-HU")}
              </div>
              <div className="text-xs text-sky-800">
                {pos.city || "—"}, {pos.road || "—"} • Lat: {pos.gps_lat}, Lon:{" "}
                {pos.gps_lon} • Sebesség: {pos.gps_speed} • Irány:{" "}
                {pos.gps_heading}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
