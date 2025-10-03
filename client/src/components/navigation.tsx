import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Heart, Search, ShoppingCart, Bell, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ShoppingCartComponent from "@/components/shopping-cart";

export default function Navigation() {
  const [location] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/marketplace", label: "Marketplace" },
    { href: "/reminders", label: "Reminders" },
    { href: "/donations", label: "Donate" },
    { href: "/food-tracker", label: "Food Tracker" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-card shadow-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" data-testid="logo-link">
              <div className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-primary" data-testid="logo-icon" />
                <span className="text-2xl font-bold text-primary" data-testid="logo-text">
                  MediCare Hub
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}>
                  <span
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      location === item.href
                        ? "text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                  data-testid="search-input"
                />
              </div>

              {/* Cart */}
              <Button
                variant="ghost"
                size="sm"
                className="relative"
                onClick={() => setIsCartOpen(true)}
                data-testid="cart-button"
              >
                <ShoppingCart className="h-5 w-5" />
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="cart-badge"
                >
                  3
                </Badge>
              </Button>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative" data-testid="notifications-button">
                <Bell className="h-5 w-5" />
                <Badge
                  variant="secondary"
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-warning text-warning-foreground"
                  data-testid="notifications-badge"
                >
                  5
                </Badge>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2" data-testid="user-menu-trigger">
                    <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
                      JD
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem data-testid="menu-profile">Profile</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-orders">Order History</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-settings">Settings</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-logout">Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="md:hidden" data-testid="mobile-menu-trigger">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col space-y-4 mt-4">
                    {/* Mobile Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Search medicines..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                        data-testid="mobile-search-input"
                      />
                    </div>

                    {/* Mobile Navigation */}
                    {navItems.map((item) => (
                      <Link key={item.href} href={item.href} data-testid={`mobile-nav-${item.label.toLowerCase().replace(' ', '-')}`}>
                        <span
                          className={`block text-lg font-medium py-2 transition-colors hover:text-primary ${
                            location === item.href
                              ? "text-primary"
                              : "text-foreground"
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Shopping Cart Sidebar */}
      <ShoppingCartComponent isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
