
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, LogOut, Moon, ExternalLink, Shield, MapPin, Globe } from 'lucide-react';
import AnimatedTransition from '@/components/AnimatedTransition';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Navbar from '@/components/Navbar';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const { logout } = useUser();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Settings state
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [locationTracking, setLocationTracking] = useState(true);
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('GMD');
  
  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged out',
      description: 'You have been successfully logged out.',
    });
    navigate('/login');
  };
  
  const handleSaveChanges = () => {
    toast({
      title: 'Settings saved',
      description: 'Your settings have been updated successfully.',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
      <Navbar title="Settings" />
      
      <div className="flex-1 container mx-auto px-4 py-6">
        <AnimatedTransition>
          <div className="mb-4">
            <Link 
              to="/profile"
              className="inline-flex items-center text-gray-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Profile
            </Link>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-appBlue">Settings</h1>
            <p className="text-gray-500">Manage your app preferences</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-6 rounded-xl shadow-lg mb-6">
              <h2 className="text-xl font-semibold mb-6">App Preferences</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Moon className="h-5 w-5 text-gray-600 mr-3" />
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-sm text-gray-500">Switch to dark theme</p>
                    </div>
                  </div>
                  <Switch 
                    checked={darkMode} 
                    onCheckedChange={setDarkMode} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 text-gray-600 mr-3" />
                    <div>
                      <p className="font-medium">Language</p>
                      <p className="text-sm text-gray-500">Select your preferred language</p>
                    </div>
                  </div>
                  <div className="w-32">
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="ar">Arabic</SelectItem>
                        <SelectItem value="wo">Wolof</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-5 w-5 text-gray-600 mr-3 flex items-center justify-center">
                      <span className="font-bold text-sm">D</span>
                    </div>
                    <div>
                      <p className="font-medium">Currency</p>
                      <p className="text-sm text-gray-500">Set your preferred currency</p>
                    </div>
                  </div>
                  <div className="w-32">
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GMD">Gambian Dalasi</SelectItem>
                        <SelectItem value="USD">US Dollar</SelectItem>
                        <SelectItem value="EUR">Euro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              
              <div className="border-t my-6 pt-6">
                <h2 className="text-xl font-semibold mb-6">Notifications</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Bell className="h-5 w-5 text-gray-600 mr-3" />
                      <div>
                        <p className="font-medium">Push Notifications</p>
                        <p className="text-sm text-gray-500">Receive notifications about your rides</p>
                      </div>
                    </div>
                    <Switch 
                      checked={pushNotifications} 
                      onCheckedChange={setPushNotifications} 
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 mr-3">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-gray-500">Receive ride receipts and updates</p>
                      </div>
                    </div>
                    <Switch 
                      checked={emailNotifications} 
                      onCheckedChange={setEmailNotifications} 
                    />
                  </div>
                </div>
              </div>
              
              <div className="border-t my-6 pt-6">
                <h2 className="text-xl font-semibold mb-6">Privacy & Security</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-gray-600 mr-3" />
                      <div>
                        <p className="font-medium">Location Tracking</p>
                        <p className="text-sm text-gray-500">Allow app to access your location</p>
                      </div>
                    </div>
                    <Switch 
                      checked={locationTracking} 
                      onCheckedChange={setLocationTracking} 
                    />
                  </div>
                  
                  <div>
                    <Link to="/privacy-policy" className="flex items-center justify-between p-2 -mx-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <Shield className="h-5 w-5 text-gray-600 mr-3" />
                        <p className="font-medium">Privacy Policy</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </Link>
                  </div>
                  
                  <div>
                    <Link to="/terms-of-service" className="flex items-center justify-between p-2 -mx-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 mr-3">
                          <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                          <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
                          <path d="M9 9h1" />
                          <path d="M9 13h6" />
                          <path d="M9 17h6" />
                        </svg>
                        <p className="font-medium">Terms of Service</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </Link>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={handleLogout} className="flex items-center">
                  <LogOut className="h-4 w-4 mr-2" />
                  Log Out
                </Button>
                
                <Button onClick={handleSaveChanges}>
                  Save Changes
                </Button>
              </div>
            </div>
            
            
          </div>
        </AnimatedTransition>
      </div>
      
      <footer className="mt-auto py-6 bg-gray-50">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          © 2025 Alan Tucker.
        </div>
      </footer>
    </div>
  );
};

export default Settings;
