
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, User, X, LogIn, History, Settings, LogOut } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  title?: string;
}

const Navbar: React.FC<NavbarProps> = ({ title = "Gambia Ride" }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useUser();
  const navigate = useNavigate();
  const { toast } = useToast();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged out',
      description: 'You have been successfully logged out.',
    });
    navigate('/login');
  };

  return (
    <nav className="w-full py-4 px-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold text-appBlue flex items-center">
            {title}
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLink to="/" active={location.pathname === "/"}>Home</NavLink>
          
          {isAuthenticated ? (
            <>
              <NavLink 
                to="/ride-history" 
                active={location.pathname.includes("/ride-history")}
              >
                My Rides
              </NavLink>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center justify-center">
                    {user?.avatar ? (
                      <Avatar className="h-9 w-9">
                        <img src={user.avatar} alt={user.name} className="object-cover" />
                      </Avatar>
                    ) : (
                      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                        <User size={18} className="text-appBlue" />
                      </div>
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="p-2 border-b">
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/ride-history')}>
                    <History className="mr-2 h-4 w-4" />
                    <span>Ride History</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/settings')}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <NavLink to="/login" active={location.pathname === "/login"}>
                Log In
              </NavLink>
              <Button size="sm" onClick={() => navigate('/register')}>
                Sign Up
              </Button>
            </>
          )}
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden">
          <button 
            onClick={toggleMenu}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            {isMenuOpen ? (
              <X size={20} className="text-appBlue" />
            ) : (
              <Menu size={20} className="text-appBlue" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white z-50 shadow-lg animate-slide-up">
          <div className="container mx-auto py-4 px-4 flex flex-col space-y-2">
            <MobileNavLink to="/" active={location.pathname === "/"} onClick={() => setIsMenuOpen(false)}>
              Home
            </MobileNavLink>
            
            {isAuthenticated ? (
              <>
                <MobileNavLink 
                  to="/ride-history" 
                  active={location.pathname.includes("/ride-history")} 
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Rides
                </MobileNavLink>
                <MobileNavLink 
                  to="/profile" 
                  active={location.pathname.includes("/profile")} 
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </MobileNavLink>
                <MobileNavLink 
                  to="/settings" 
                  active={location.pathname.includes("/settings")} 
                  onClick={() => setIsMenuOpen(false)}
                >
                  Settings
                </MobileNavLink>
                <div className="pt-2 mt-2 border-t">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start" 
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log Out
                  </Button>
                </div>
              </>
            ) : (
              <>
                <MobileNavLink 
                  to="/login" 
                  active={location.pathname === "/login"} 
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LogIn className="mr-2 h-4 w-4" />
                  Log In
                </MobileNavLink>
                <div className="pt-2">
                  <Button 
                    className="w-full" 
                    onClick={() => {
                      navigate('/register');
                      setIsMenuOpen(false);
                    }}
                  >
                    Sign Up
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

interface NavLinkProps {
  to: string;
  active: boolean;
  children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ to, active, children }) => {
  return (
    <Link 
      to={to} 
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        active ? "text-primary" : "text-gray-600"
      )}
    >
      {children}
    </Link>
  );
};

interface MobileNavLinkProps extends NavLinkProps {
  onClick: () => void;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ to, active, children, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "px-4 py-3 text-sm font-medium rounded-md transition-colors flex items-center",
        active ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-gray-100"
      )}
    >
      {children}
    </Link>
  );
};

export default Navbar;
