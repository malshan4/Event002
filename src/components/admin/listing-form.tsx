"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { rentalListings } from "@/lib/data";
import type { RentalListing } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const listingSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
  type: z.enum(["Villa", "Car", "Board"]),
  pricePerNight: z.coerce.number().min(1, "Price must be at least 1"),
  description: z.string().min(10, "Description must be at least 10 characters long"),
  features: z.string().min(1, "Please list at least one feature"),
});

type ListingFormValues = z.infer<typeof listingSchema>;

interface ListingFormProps {
  listingId?: string;
}

export function ListingForm({ listingId }: ListingFormProps) {
  const router = useRouter();
  const isEditing = !!listingId;
  const existingListing = isEditing ? rentalListings.find(l => l.id === listingId) : undefined;

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      name: existingListing?.name ?? "",
      type: existingListing?.type ?? "Villa",
      pricePerNight: existingListing?.pricePerNight ?? 0,
      description: existingListing?.description ?? "",
      features: existingListing?.features.join(", ") ?? "",
    },
  });

  function onSubmit(data: ListingFormValues) {
    toast({
      title: isEditing ? "Listing Updated!" : "Listing Created!",
      description: `The listing "${data.name}" has been saved. (This is a mock action)`,
    });
    router.push("/admin");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardContent className="p-6 grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Listing Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Seaside Luxury Villa" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a rental type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Car">Car</SelectItem>
                      <SelectItem value="Board">Board</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pricePerNight"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price per night ($)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g. 550" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the rental..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="features"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Features (comma-separated)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 5 Bedrooms, Infinity Pool, Wi-Fi" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit">{isEditing ? "Save Changes" : "Create Listing"}</Button>
        </div>
      </form>
    </Form>
  );
}
