import { BookingsTable } from "@/components/admin/bookings-table";
import { Card, CardContent } from "@/components/ui/card";

export default function BookingsPage() {
  return (
    <div className="space-y-8">
        <div>
            <h2 className="text-3xl font-bold font-headline">Manage Bookings</h2>
            <p className="text-muted-foreground">Here you can view and manage all rental bookings.</p>
        </div>
        <Card>
            <CardContent className="p-0">
                <BookingsTable />
            </CardContent>
        </Card>
    </div>
  );
}
