
import React, { createContext, useState, useContext, useEffect } from 'react';

// Mock user data types
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  isDriver: boolean;
  paymentMethods: PaymentMethod[];
  defaultPaymentId?: string;
  createdAt: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'mobile_money';
  last4: string;
  expiryDate?: string;
  cardType?: string;
  isDefault: boolean;
}

export interface RideHistory {
  id: string;
  date: string;
  pickupLocation: string;
  destination: string;
  price: number;
  status: 'completed' | 'cancelled' | 'ongoing';
  driverName: string;
  driverRating: number;
  driverAvatar?: string;
  paymentMethod: string;
}

interface UserContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string, phone: string) => Promise<boolean>;
  rideHistory: RideHistory[];
  addPaymentMethod: (method: Omit<PaymentMethod, 'id' | 'isDefault'>) => void;
  setDefaultPayment: (id: string) => void;
  removePaymentMethod: (id: string) => void;
}

// Mock user data
const mockUserData: UserProfile = {
  id: 'usr_123456',
  name: 'Alan Tucker',
  email: 'alantucker@gmail.com',
  phone: '+220 3399710',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  isDriver: false,
  paymentMethods: [
    {
      id: 'pm_1',
      type: 'card',
      last4: '4242',
      cardType: 'Visa',
      expiryDate: '04/25',
      isDefault: true
    },
    {
      id: 'pm_2',
      type: 'mobile_money',
      last4: '3456',
      isDefault: false
    }
  ],
  defaultPaymentId: 'pm_1',
  createdAt: '2023-01-15'
};

// Mock ride history
const mockRideHistory: RideHistory[] = [
  {
    id: 'ride_1',
    date: '2023-09-15T14:30:00',
    pickupLocation: 'Banjul Ferry Terminal',
    destination: 'Senegambia Strip',
    price: 350,
    status: 'completed',
    driverName: 'Lamin Ceesay',
    driverRating: 4.8,
    driverAvatar: 'https://randomuser.me/api/portraits/men/41.jpg',
    paymentMethod: 'Visa •••• 4242'
  },
  {
    id: 'ride_2',
    date: '2023-09-10T09:15:00',
    pickupLocation: 'CMIT',
    destination: 'Kairaba Shopping Centre',
    price: 200,
    status: 'completed',
    driverName: 'Fatou Njie',
    driverRating: 4.6,
    driverAvatar: 'https://randomuser.me/api/portraits/women/33.jpg',
    paymentMethod: 'Mobile Money •••• 3456'
  },
  {
    id: 'ride_3',
    date: '2023-09-05T18:45:00',
    pickupLocation: 'Westfield Junction',
    destination: 'Brusubi Roundabout',
    price: 300,
    status: 'cancelled',
    driverName: 'Ebrima Jobe',
    driverRating: 4.5,
    driverAvatar: 'https://randomuser.me/api/portraits/men/55.jpg',
    paymentMethod: 'Visa •••• 4242'
  }
];

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [rideHistory, setRideHistory] = useState<RideHistory[]>(mockRideHistory);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call with mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check against mock credentials (in real app, this would be a server call)
        if (email === 'alantucker@gmail.com' && password === 'password123') {
          setUser(mockUserData);
          setIsAuthenticated(true);
          localStorage.setItem('user', JSON.stringify(mockUserData));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 800);
    });
  };

  const register = async (name: string, email: string, password: string, phone: string): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          ...mockUserData,
          id: 'usr_' + Math.random().toString(36).substring(2, 10),
          name,
          email,
          phone,
          createdAt: new Date().toISOString(),
          paymentMethods: []
        };
        
        setUser(newUser);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(newUser));
        resolve(true);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  const addPaymentMethod = (method: Omit<PaymentMethod, 'id' | 'isDefault'>) => {
    if (!user) return;
    
    const newMethod: PaymentMethod = {
      ...method,
      id: 'pm_' + Math.random().toString(36).substring(2, 10),
      isDefault: user.paymentMethods.length === 0
    };
    
    const updatedUser = {
      ...user,
      paymentMethods: [...user.paymentMethods, newMethod],
      defaultPaymentId: user.paymentMethods.length === 0 ? newMethod.id : user.defaultPaymentId
    };
    
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const setDefaultPayment = (id: string) => {
    if (!user) return;
    
    const updatedPaymentMethods = user.paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === id
    }));
    
    const updatedUser = {
      ...user,
      paymentMethods: updatedPaymentMethods,
      defaultPaymentId: id
    };
    
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const removePaymentMethod = (id: string) => {
    if (!user) return;
    
    const updatedPaymentMethods = user.paymentMethods.filter(method => method.id !== id);
    let updatedDefaultId = user.defaultPaymentId;
    
    // If we removed the default payment method, set a new default if available
    if (id === user.defaultPaymentId && updatedPaymentMethods.length > 0) {
      updatedDefaultId = updatedPaymentMethods[0].id;
      updatedPaymentMethods[0].isDefault = true;
    }
    
    const updatedUser = {
      ...user,
      paymentMethods: updatedPaymentMethods,
      defaultPaymentId: updatedPaymentMethods.length > 0 ? updatedDefaultId : undefined
    };
    
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <UserContext.Provider 
      value={{ 
        user, 
        isAuthenticated, 
        login, 
        logout, 
        register, 
        rideHistory, 
        addPaymentMethod,
        setDefaultPayment,
        removePaymentMethod
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
