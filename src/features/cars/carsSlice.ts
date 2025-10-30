import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchCars } from '../../services/api';
import type {CarDto} from '../../services/api';

type CarsState = {
  list: CarDto[];
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
};

const initialState: CarsState = {
  list: [],
  loading: false,
  error: null,
  lastUpdated: null
};

export const loadCars = createAsyncThunk('cars/load', async () => {
  const data = await fetchCars();
  return data
    .map(car => ({
      ...car,
      positions: [...car.positions].sort((a, b) => new Date(b.t).getTime() - new Date(a.t).getTime())
    }))
    .sort((a, b) => a.license_no.localeCompare(b.license_no, 'hu', { sensitivity: 'base' }));
});

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadCars.pending, state => { state.loading = true; state.error = null; })
      .addCase(loadCars.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
        state.lastUpdated = Date.now();
      })
      .addCase(loadCars.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Sikertelen lekérés';
      });
  }
});

export default carsSlice.reducer;
