import { configureStore, combineReducers } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import postReducer from './PostSlice';
import userPostReducer from './UserPostSlice';

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; 
//  Combine all your reducers
const rootReducer = combineReducers({
  auth: authReducer,
  post: postReducer,
  userPost: userPostReducer,
});

//  Setup persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth','post'], 
};

//  Wrap rootReducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

//  Create store with persisted reducer
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

//  Create persistor
export const persistor = persistStore(store);
