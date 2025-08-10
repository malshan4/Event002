
"use client";

import { useCart } from "@/context/cart-context";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { Badge } from "../ui/badge";

export function BookingsTable() {
    const { items } = useCart();
    const rentalItems = items.filter(item => item.type === 'rental');

  return (
    <>
    {rentalItems.length === 0 ? (
        <div className="text-center p-8">
            <p className="text-lg font-semibold">No bookings yet</p>
            <p className="text-muted-foreground mt-2">When users make a booking, it will appear here.</p>
        </div>
    ) : (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Listing</TableHead>
          <TableHead>Guest</TableHead>
          <TableHead>Contact</TableHead>
          <TableHead>Address</TableHead>
          <TableHead>Dates</TableHead>
          <TableHead>Notes</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rentalItems.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <div className="font-medium">{item.name}</div>
            </TableCell>
            <TableCell>{item.guestDetails?.name ?? 'N/A'}</TableCell>
            <TableCell>{item.guestDetails?.contactNumber ?? 'N/A'}</TableCell>
            <TableCell>{item.guestDetails?.address ?? 'N/A'}</TableCell>
            <TableCell>
              {item.startDate && item.endDate ? (
                <>
                  <Badge variant="outline">{format(item.startDate, "MMM d")}</Badge> - <Badge variant="outline">{format(item.endDate, "MMM d, yyyy")}</Badge>
                </>
              ) : (
                "N/A"
              )}
            </TableCell>
            <TableCell className="max-w-[200px] truncate">{item.guestDetails?.notes ?? 'None'}</TableCell>
            <TableCell className="text-right font-medium">${item.price.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    )}
    </>
  );
}
