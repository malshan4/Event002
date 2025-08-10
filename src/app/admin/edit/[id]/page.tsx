import { ListingForm } from "@/components/admin/listing-form";
import { rentalListings } from "@/lib/data";
import { notFound } from "next/navigation";

export default function EditListingPage({ params }: { params: { id: string } }) {
  const listing = rentalListings.find(l => l.id === params.id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline">Edit Listing</h2>
        <p className="text-muted-foreground">Update the details for "{listing.name}".</p>
      </div>
      <ListingForm listingId={params.id} />
    </div>
  );
}
