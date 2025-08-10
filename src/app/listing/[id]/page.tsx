
'use client';

import { rentalListings } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShoppingCart } from "lucide-react";
import { SuggestedItems } from "@/components/suggested-items";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/context/cart-context";
import { toast } from "@/hooks/use-toast";
import type { CartItem, GuestDetails } from "@/lib/types";
import React from "react";
import type { DateRange } from "react-day-picker";
import { differenceInDays } from "date-fns";
import { BookingForm, bookingSchema } from "@/components/booking-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { z } from "zod";


export default function ListingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem } = useCart();
  const listing = rentalListings.find(l => l.id === id);
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(undefined);
  const [isBookingFormOpen, setIsBookingFormOpen] = React.useState(false);


  if (!listing) {
    notFound();
  }
  
  const numberOfNights = dateRange?.from && dateRange?.to ? differenceInDays(dateRange.to, dateRange.from) : 0;
  const totalPrice = numberOfNights * listing.pricePerNight;


  const handleBookingSubmit = (values: z.infer<typeof bookingSchema>) => {
    if (!dateRange || !dateRange.from || !dateRange.to || !totalPrice) {
      toast({
        title: "Invalid selection",
        description: "Please select a valid date range.",
        variant: "destructive"
      });
      return;
    }

    const item: Omit<CartItem, 'quantity'> = {
        id: `${listing.id}-${dateRange.from.toISOString()}`,
        name: listing.name,
        price: totalPrice,
        type: 'rental',
        startDate: dateRange.from,
        endDate: dateRange.to,
        guestDetails: values,
    };
    addItem(item);
    toast({
        title: "Added to cart",
        description: `${listing.name} has been added to your cart.`,
    });
    setIsBookingFormOpen(false);
  };

  return (
    <div className="container py-8">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {/* Image Carousel */}
          <Carousel className="w-full rounded-lg overflow-hidden shadow-lg mb-6">
            <CarouselContent>
              {listing.images.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-video relative">
                    <Image src={src} alt={`${listing.name} image ${index + 1}`} fill className="object-cover" data-ai-hint={`${listing.type.toLowerCase()} interior`}/>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
          
          {/* Listing Info */}
          <h1 className="text-4xl font-bold font-headline">{listing.name}</h1>
          <p className="text-lg text-muted-foreground mt-2">{listing.description}</p>
          
          <div className="mt-6">
             <h2 className="text-2xl font-semibold mb-4">Features</h2>
             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {listing.features.map(feature => (
                    <div key={feature} className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary"/>
                        <span>{feature}</span>
                    </div>
                ))}
             </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardContent className="p-6">
                    <div className="flex justify-between items-baseline mb-4">
                        <div>
                            <span className="text-3xl font-bold text-primary">${listing.pricePerNight}</span>
                            <span className="text-muted-foreground">/ night</span>
                        </div>
                         {numberOfNights > 0 && (
                            <div className="text-right">
                                <p className="font-bold text-xl">${totalPrice}</p>
                                <p className="text-xs text-muted-foreground">for {numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'}</p>
                            </div>
                        )}
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-2">Select your dates</h3>
                        <Calendar
                            mode="range"
                            selected={dateRange}
                            onSelect={setDateRange}
                            className="rounded-md border w-full"
                            disabled={{ before: new Date() }}
                            numberOfMonths={1}
                        />
                    </div>
                    
                    <Dialog open={isBookingFormOpen} onOpenChange={setIsBookingFormOpen}>
                      <DialogTrigger asChild>
                        <Button size="lg" className="w-full mt-6" disabled={!dateRange || !dateRange.from || !dateRange.to}>
                            <ShoppingCart className="mr-2 h-5 w-5"/> Book Now
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Confirm Your Booking</DialogTitle>
                        </DialogHeader>
                        <BookingForm listing={listing} dateRange={dateRange} onSubmit={handleBookingSubmit} />
                      </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>

            <SuggestedItems listing={listing} />
        </div>
      </div>
    </div>
  );
}
