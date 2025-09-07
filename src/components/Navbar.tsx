import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, User, BarChart3, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const cartItemCount = 0; // This would come from cart state

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gradient-primary rounded-xl shadow-soft group-hover:scale-105 transition-smooth">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">SkinConfidence</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <Button
              variant={isActive('/dashboard') ? 'secondary' : 'ghost'}
              size="sm"
              asChild
            >
              <Link to="/dashboard" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            
            <Button
              variant={isActive('/progress') ? 'secondary' : 'ghost'}
              size="sm"
              asChild
            >
              <Link to="/progress" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Progress
              </Link>
            </Button>

            <Button
              variant={isActive('/products') ? 'secondary' : 'ghost'}
              size="sm"
              asChild
            >
              <Link to="/products">
                Products
              </Link>
            </Button>
          </div>

          {/* Cart */}
          <Button
            variant={isActive('/cart') ? 'secondary' : 'ghost'}
            size="sm"
            asChild
            className="relative"
          >
            <Link to="/cart" className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemCount > 0 && (
                <Badge variant="secondary" className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                  {cartItemCount}
                </Badge>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;