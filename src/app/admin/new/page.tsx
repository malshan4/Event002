import { ListingForm } from "@/components/admin/listing-form";

export default function NewListingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline">Create New Listing</h2>
        <p className="text-muted-foreground">Fill out the form below to add a new rental to the platform.</p>
      </div>
      <ListingForm />
    </div>
  );
}
