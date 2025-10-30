export type Position = {
  gps_fix: boolean;
  country: string;
  city: string;
  gps_lat: number;
  gps_speed: number;
  total_dist: number;
  ign: boolean;
  t: string;
  gps_alt: number;
  milage: number;
  road: string;
  gps_lon: number;
  gps_heading: number;
};

export type CarDto = {
  license_no: string;
  positions: Position[];
};

function basicAuthHeader(): string {
  const username = import.meta.env.VITE_CARS_API_USERNAME;
  const password = import.meta.env.VITE_CARS_API_PASSWORD;
  const token = btoa(`${username}:${password}`);
  return `Basic ${token}`;
}

export async function fetchCars(): Promise<CarDto[]> {
  // const url = import.meta.env.VITE_CARS_API_URL;
  const url = '/develbeugro?sessionId=Mr2Gbdax9cac93LDUMZPZqQssFfbaIB9';
  const res = await fetch(url, {
    headers: {
      Authorization: basicAuthHeader()
    }
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API hiba (${res.status}): ${text || res.statusText}`);
  }
  const data = await res.json();
  const normalized: CarDto[] = Array.isArray(data) ? data : [data];
  return normalized.map(car => ({ ...car, positions: Array.isArray(car.positions) ? car.positions : [] }));
}
