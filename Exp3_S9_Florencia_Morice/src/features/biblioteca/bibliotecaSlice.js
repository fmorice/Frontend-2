import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  libros: [],
  usuarios: [],
  prestamos: [],
  loading: false,
  error: null,
};

const bibliotecaSlice = createSlice({
  name: 'biblioteca',
  initialState,
  reducers: {
    setBibliotecaData(state, action) {
      const { libros = [], usuarios = [], prestamos = [] } = action.payload || {};
      state.libros = libros;
      state.usuarios = usuarios;
      state.prestamos = prestamos;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { setBibliotecaData, setLoading, setError } = bibliotecaSlice.actions;
export default bibliotecaSlice.reducer;
