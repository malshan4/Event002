"use client";

import { useState, useMemo } from 'react';
import { rentalListings } from '@/lib/data';
import type { RentalListing, RentalType } from '@/lib/types';
import { ListingCard } from '@/components/listing-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Car, Home, Waves } from 'lucide-react';

const rentalTypes: RentalType[] = ['Villa', 'Car', 'Board'];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<RentalType | 'all'>('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const filteredListings = useMemo(() => {
    return rentalListings.filter((listing) => {
      const matchesSearch = listing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            listing.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'all' || listing.type === selectedType;
      const matchesPrice = listing.pricePerNight >= priceRange[0] && listing.pricePerNight <= priceRange[1];

      return matchesSearch && matchesType && matchesPrice;
    });
  }, [searchTerm, selectedType, priceRange]);

  const listingsByType = (type: RentalType) => filteredListings.filter(l => l.type === type);

  return (
    <div className="container py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl font-headline">Find Your Next Rental</h1>
        <p className="mt-4 text-lg text-muted-foreground">Luxury villas, premium cars, and quality boards for your next adventure.</p>
      </header>

      <div className="sticky top-16 bg-background/90 z-40 py-4 mb-8 border-b">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
          <Input
            placeholder="Search for rentals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          <Select value={selectedType} onValueChange={(value) => setSelectedType(value as RentalType | 'all')}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {rentalTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span>Price Range:</span>
                <span className="font-semibold">${priceRange[0]} - ${priceRange[1]}</span>
            </div>
            <Slider
                min={0}
                max={1000}
                step={10}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value)}
            />
          </div>
        </div>
      </div>
      
      {filteredListings.length === 0 ? (
        <div className="text-center py-16">
            <p className="text-xl font-semibold">No listings found</p>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      ) : (
          <>
            <section id="villas" className="mb-12">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Home/> Villas</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listingsByType('Villa').map(listing => (
                    <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            </section>
            <section id="cars" className="mb-12">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Car/> Cars</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listingsByType('Car').map(listing => (
                    <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            </section>
            <section id="boards" className="mb-12">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Waves/> Boards</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listingsByType('Board').map(listing => (
                    <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            </section>
        </>
      )}
    </div>
  );
}
