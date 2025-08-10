
"use client";

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { X, ArrowRight, User, Phone, Home, MessageSquare } from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function CartPage() {
  const { items, removeItem, getCartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    toast({
        title: "Checkout Successful!",
        description: "Your booking has been confirmed. Thank you!",
    });
    clearCart();
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold text-center mb-8 font-headline">Your Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Your cart is currently empty.</p>
          <Button asChild className="mt-4">
            <Link href="/">Start Browsing</Link>
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Your Items</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.type === 'rental' ? 'Rental Booking' : `Add-on (x${item.quantity})`}
                          </p>
                          {item.type === 'rental' && item.startDate && item.endDate && (
                             <p className="text-sm text-muted-foreground">
                               {format(item.startDate, "LLL dd, y")} - {format(item.endDate, "LLL dd, y")}
                             </p>
                          )}
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-semibold">${(item.price).toFixed(2)}</span>
                          <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                            <X className="h-4 w-4" />
                            <span className="sr-only">Remove item</span>
                          </Button>
                        </div>
                      </div>
                      {item.type === 'rental' && item.guestDetails && (
                        <Accordion type="single" collapsible className="w-full mt-2">
                          <AccordionItem value="item-1">
                            <AccordionTrigger>View Guest Details</AccordionTrigger>
                            <AccordionContent>
                               <div className="space-y-2 text-sm text-muted-foreground">
                                <p className="flex items-center gap-2"><User className="h-4 w-4"/> {item.guestDetails.name}</p>
                                <p className="flex items-center gap-2"><Phone className="h-4 w-4"/> {item.guestDetails.contactNumber}</p>
                                <p className="flex items-center gap-2"><Home className="h-4 w-4"/> {item.guestDetails.address}</p>
                                {item.guestDetails.notes && <p className="flex items-start gap-2"><MessageSquare className="h-4 w-4 mt-0.5"/> {item.guestDetails.notes}</p>}
                               </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Fees</span>
                  <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" onClick={handleCheckout}>
                  Complete Checkout <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
