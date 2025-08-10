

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
import type { CartItem } from "@/lib/types";
import React from "react";

export default function ListingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem } = useCart();
  const listing = rentalListings.find(l => l.id === id);

  if (!listing) {
    notFound();
  }

  const handleAddToCart = () => {
    const item: Omit<CartItem, 'quantity'> = {
        id: listing.id,
        name: listing.name,
        price: listing.pricePerNight,
        type: 'rental',
    };
    addItem(item);
    toast({
        title: "Added to cart",
        description: `${listing.name} has been added to your cart.`,
    });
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
                        <span className="text-3xl font-bold text-primary">${listing.pricePerNight}</span>
                        <span className="text-muted-foreground">/ night</span>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-2">Select your dates</h3>
                        <Calendar
                            mode="range"
                            className="rounded-md border w-full"
                        />
                    </div>
                    
                    <Button size="lg" className="w-full mt-6" onClick={handleAddToCart}>
                        <ShoppingCart className="mr-2 h-5 w-5"/> Book Now
                    </Button>
                </CardContent>
            </Card>

            <SuggestedItems listing={listing} />
        </div>
      </div>
    </div>
  );
}
