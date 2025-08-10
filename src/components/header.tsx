

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import { Home, Car, Waves, Search, ShoppingCart, User, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#villas", label: "Villas", icon: Home },
  { href: "/#cars", label: "Cars", icon: Car },
  { href: "/#boards", label: "Boards", icon: Waves },
  { href: "/admin", label: "Admin", icon: User },
];

export function Header() {
  const { getItemCount, items, getCartTotal, removeItem } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            <span className="font-bold">RentalSpot</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname === link.href ? "text-foreground" : "text-foreground/60"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <SheetHeader>
                   <Link href="/" className="flex items-center space-x-2">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                     <span className="font-bold">RentalSpot</span>
                   </Link>
                </SheetHeader>
                <nav className="mt-8 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                            "flex items-center gap-2 rounded-md p-2 text-base font-medium",
                            pathname === link.href ? "bg-accent text-accent-foreground" : "hover:bg-accent/80"
                        )}
                    >
                        <link.icon className="h-5 w-5" />
                        {link.label}
                    </Link>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>


        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <form>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search..." className="pl-8 sm:w-40 md:w-56" />
              </div>
            </form>
          </div>
          <nav className="flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <div className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {getItemCount() > 0 && (
                      <Badge variant="destructive" className="absolute -right-2 -top-2 h-4 w-4 justify-center rounded-full p-0">{getItemCount()}</Badge>
                    )}
                  </div>
                  <span className="sr-only">Shopping Cart</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Your Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-4">
                  {items.length === 0 ? (
                    <p>Your cart is empty.</p>
                  ) : (
                    <div className="flex h-full flex-col justify-between">
                       <ul className="space-y-4">
                        {items.map((item) => (
                          <li key={item.id} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {item.type === 'add-on' ? `$${item.price} x ${item.quantity}`: 'Booking'}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                               <p className="font-semibold">${(item.price).toFixed(2)}</p>
                               <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeItem(item.id)}>
                                <X className="h-4 w-4"/>
                               </Button>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 border-t pt-4">
                        <div className="flex justify-between font-bold">
                            <span>Total</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                         <Button asChild className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                           <Link href="/cart">Proceed to Checkout</Link>
                         </Button>
                      </div>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
            <Link href="/login">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">Login</span>
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
