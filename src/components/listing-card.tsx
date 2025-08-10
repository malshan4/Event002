import type { RentalListing } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ArrowRight, Car, Home, Waves } from "lucide-react";

const typeIcons = {
  Villa: <Home className="w-4 h-4" />,
  Car: <Car className="w-4 h-4" />,
  Board: <Waves className="w-4 h-4" />,
};

interface ListingCardProps {
  listing: RentalListing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/listing/${listing.id}`}>
          <div className="relative aspect-video">
            <Image
              src={listing.images[0]}
              alt={listing.name}
              fill
              className="object-cover"
              data-ai-hint={`${listing.type.toLowerCase()}`}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-start">
            <Badge variant="secondary" className="gap-1.5 pr-2">
                {typeIcons[listing.type]}
                {listing.type}
            </Badge>
            <div className="text-right">
                <p className="font-bold text-xl text-primary">${listing.pricePerNight}</p>
                <p className="text-xs text-muted-foreground">/ night</p>
            </div>
        </div>
        <CardTitle className="mt-2 text-lg font-semibold leading-snug">
          <Link href={`/listing/${listing.id}`}>{listing.name}</Link>
        </CardTitle>
        <CardDescription className="mt-1 text-sm line-clamp-2">
            {listing.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="outline">
          <Link href={`/listing/${listing.id}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
