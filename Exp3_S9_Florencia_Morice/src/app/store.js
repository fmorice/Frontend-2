import { configureStore } from '@reduxjs/toolkit';
import bibliotecaReducer from '../features/biblioteca/bibliotecaSlice';

const store = configureStore({
  reducer: {
    biblioteca: bibliotecaReducer,
  },
});

export default store;
