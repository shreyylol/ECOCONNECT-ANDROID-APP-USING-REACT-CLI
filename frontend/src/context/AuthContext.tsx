import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {authApi} from '@/api/services';
import {setAuthHeader} from '@/api/client';
import {STORAGE_KEYS} from '@/constants/config';

type AuthUser = {
  _id: string;
  email: string;
  fullName: string;
  role: 'user' | 'industry';
  avatarLabel: string;
  avatarTone?: string;
  companyName?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  bootstrapping: boolean;
  login: (payload: Record<string, unknown>) => Promise<void>;
  signup: (payload: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const persistSession = async (token: string, user: AuthUser) => {
  await AsyncStorage.multiSet([
    [STORAGE_KEYS.token, token],
    [STORAGE_KEYS.user, JSON.stringify(user)],
  ]);
};

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [bootstrapping, setBootstrapping] = useState(true);

  useEffect(() => {
    const restore = async () => {
      try {
        const [[, storedToken], [, storedUser]] = await AsyncStorage.multiGet([
          STORAGE_KEYS.token,
          STORAGE_KEYS.user,
        ]);

        if (storedToken && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setToken(storedToken);
          setUser(parsedUser);
          setAuthHeader(storedToken);
        }
      } finally {
        setBootstrapping(false);
      }
    };

    restore();
  }, []);

  const syncSession = async (response: any) => {
    const nextToken = response.data.token;
    const nextUser = response.data.user;
    setToken(nextToken);
    setUser(nextUser);
    setAuthHeader(nextToken);
    await persistSession(nextToken, nextUser);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      bootstrapping,
      login: async (payload: Record<string, unknown>) => {
        const response = await authApi.login(payload);
        await syncSession(response);
      },
      signup: async (payload: Record<string, unknown>) => {
        const response = await authApi.signup(payload);
        await syncSession(response);
      },
      logout: async () => {
        setUser(null);
        setToken(null);
        setAuthHeader(null);
        await AsyncStorage.multiRemove([STORAGE_KEYS.token, STORAGE_KEYS.user]);
      },
      refreshProfile: async () => {
        const response = await authApi.me();
        setUser(response.data.user);
        await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(response.data.user));
      },
    }),
    [bootstrapping, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};
