"use client";

import { rentalListings } from "@/lib/data";
import type { RentalListing } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";

export function ListingsTable() {

  const handleDelete = (id: string) => {
    toast({
        title: "Listing Deleted",
        description: `Listing with ID: ${id} has been deleted. (This is a mock action)`,
        variant: "destructive",
    })
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Listing</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Price/Night</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rentalListings.map((listing: RentalListing) => (
          <TableRow key={listing.id}>
            <TableCell>
              <div className="flex items-center gap-4">
                <Image src={listing.images[0]} alt={listing.name} width={64} height={48} className="rounded-md object-cover w-16 h-12" data-ai-hint={`${listing.type.toLowerCase()}`}/>
                <span className="font-medium">{listing.name}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="secondary">{listing.type}</Badge>
            </TableCell>
            <TableCell>${listing.pricePerNight.toFixed(2)}</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Actions</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/admin/edit/${listing.id}`} className="flex items-center gap-2 cursor-pointer">
                      <Pencil className="h-4 w-4" /> Edit
                    </Link>
                  </DropdownMenuItem>
                   <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <div className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-destructive hover:!text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </div>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the listing.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(listing.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
