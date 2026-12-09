import { createContext, useContext } from 'react';

// ساخت Context
export const AuthContext = createContext();

// ساخت هوک اختصاصی
export const useAuth = () => useContext(AuthContext);