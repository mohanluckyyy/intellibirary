import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        try {
          const isDefaultAdmin = user.email === 'veesammallarao3@gmail.com';
          
          // Fetch role from admins collection first
          const adminDoc = await getDoc(doc(db, 'admins', user.uid));
          if (adminDoc.exists() || isDefaultAdmin) {
            setProfile({
              uid: user.uid,
              email: user.email!,
              role: 'admin',
              name: user.displayName || (isDefaultAdmin ? 'Super Admin' : 'Admin'),
            });
          } else {
            // Check if student doc exists
            const studentDoc = await getDoc(doc(db, 'students', user.uid));
            setProfile({
              uid: user.uid,
              email: user.email!,
              role: 'student',
              name: studentDoc.exists() ? studentDoc.data().name : (user.displayName || 'Student'),
            });
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          // Fallback to basic profile so app doesn't hang
          setProfile({
            uid: user.uid,
            email: user.email!,
            role: 'student',
            name: user.displayName || 'User',
          });
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading, isAdmin: profile?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
