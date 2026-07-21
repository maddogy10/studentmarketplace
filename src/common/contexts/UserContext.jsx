import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';

import {auth, googleProvider} from '../../../firebase-config';

import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
//import RequestPasswordReset from '../../pages/accounts/RequestPasswordReset';

export const UserContext = React.createContext({
  user: null,
  isLoading: false,
  logout: () => {},
  login: () => {},
  googleAuth: () => {},
  requestPasswordReset: () => {},
});

UserProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

const buildUrl = (endpoint) =>
  `${import.meta.env.VITE_BACKEND_URL.replace(/\/$/, '')}${endpoint}`;

export function UserProvider({ children}) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log("Firebase auth state changed: ", firebaseUser);
      if (firebaseUser) {
        console.log("Display name:", firebaseUser.displayName);
      console.log("Email:", firebaseUser.email);
      console.log("Provider data:", firebaseUser.providerData);
        try {
          const idToken = await firebaseUser.getIdToken();

          const response = await fetch(buildUrl('/auth/profile'), {
            credentials: 'include',
            headers: { Authorization: `Bearer ${idToken}`},
          });
          console.log("Profile response: ", response.status);
          if (response.ok) {
            const backendUserData = await response.json();
            console.log("Backend user: ", backendUserData);
             console.log("Backend user raw:", backendUserData);
            console.log("Backend user type:", typeof backendUserData);
            console.log("Is array:", Array.isArray(backendUserData));
            console.log("SETTING MERGED USER");
            console.log("Display name:", firebaseUser.displayName);
    
          console.log("Got token: ", idToken);
            setUser({ ...firebaseUser, ...backendUserData});
          } else {
            console.log("Profile failed, using Firebase user");
            setUser(firebaseUser);
          }
        } catch (error) {
          console.log("Profile fetch error: ", error);
          setUser(firebaseUser);
        }
      } else {
        console.log("No firebase user");
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);

      if (!result.user.emailVerified) {
        await signOut(auth);
        const error = new Error("Email not verified");
        error.code = "auth/email-not-verified";
        throw error;
      }
      const idToken = await result.user.getIdToken();
      await fetch(buildUrl('/auth/login'), {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
      });
      return true;
    } catch (error) {
      console.error('Login error: ', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/logout`,{
        method: 'POST',
        credentials: 'include',
      })
      return true;
    } catch (error) {
      console.error('Logout error: ', error);
      throw error;
    }
  };

  const googleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();
      const response = await fetch(buildUrl('/auth/token'), {
        method: 'POST',
        credentials: 'include',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({idToken}),
      });

      const data = await response.json();
      console.log("Google backend response: ", data);

      if (data.user) {
        setUser({
          ...result.user,
          ...data.user,
        })
      }
      
    } catch (error) {
      console.error('Google auth error: ', error);
      throw new Error('Failed to complete Google authentication', {
        cause: error,
      });
    }
  };

  const requestPasswordReset = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (error) {
      console.error('Password reset request error: ', error);
      throw error;
    }
  };

  const contextValue = {
    user,
    isLoading,
    login,
    logout,
    googleAuth,
    requestPasswordReset,
  };

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
}

export const useUser = () => {
  const context = React.useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}