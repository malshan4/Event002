
'use client';

import { ListingForm } from "@/components/admin/listing-form";
import { rentalListings } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import React from "react";

export default function EditListingPage() {
  const params = useParams();
  const id = params.id as string;
  const listing = rentalListings.find(l => l.id === id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline">Edit Listing</h2>
        <p className="text-muted-foreground">Update the details for "{listing.name}".</p>
      </div>
      <ListingForm listingId={id} />
    </div>
  );
}
