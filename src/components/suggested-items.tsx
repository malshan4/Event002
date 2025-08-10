"use client";

import { useEffect, useState } from "react";
import { getSuggestedItems } from "@/actions/suggest";
import { Button } from "./ui/button";
import { useCart } from "@/context/cart-context";
import { toast } from "@/hooks/use-toast";
import { Loader2, Plus, Wand2 } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import type { RentalListing } from "@/lib/types";

interface SuggestedItemsProps {
  listing: RentalListing;
}

const suggestedItemPrices: { [key: string]: number } = {
  "Rental Insurance": 50,
  "GPS Navigation": 10,
  "Child Seat": 15,
  "Surf Wax": 2,
  "Roof Rack": 20,
  "Private Chef": 300,
  "Airport Transfer": 75,
};

export function SuggestedItems({ listing }: SuggestedItemsProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchSuggestions = async () => {
      setLoading(true);
      const items = await getSuggestedItems({
        listingType: listing.type,
        listingFeatures: listing.features,
      });
      setSuggestions(items);
      setLoading(false);
    };
    fetchSuggestions();
  }, [listing.type, listing.features]);

  const handleAddToCart = (item: string) => {
    const price = suggestedItemPrices[item] ?? 25; // Default price if not found
    addItem({
      id: `addon-${item.toLowerCase().replace(/\s+/g, '-')}`,
      name: item,
      price: price,
      type: "add-on",
      rentalId: listing.id,
    });
    toast({
      title: "Added to cart",
      description: `${item} has been added to your cart.`,
    });
  };

  return (
    <div className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
      <h3 className="text-xl font-semibold flex items-center gap-2 mb-4">
        <Wand2 className="text-primary"/>
        Suggested Add-ons
      </h3>
      {loading ? (
        <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-9 w-24" />
                </div>
            ))}
        </div>
      ) : (
        <ul className="space-y-3">
          {suggestions.map((item) => (
            <li key={item} className="flex items-center justify-between">
              <div>
                <p className="font-medium">{item}</p>
                <p className="text-sm text-muted-foreground">${suggestedItemPrices[item] ?? 25}</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => handleAddToCart(item)}>
                <Plus className="h-4 w-4 mr-2" /> Add
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
