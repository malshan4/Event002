import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-radix";
import Link from "next/link";
import { ListingsTable } from "@/components/admin/listings-table";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
        <div className="flex justify-between items-start">
            <div>
                <h2 className="text-3xl font-bold font-headline">Manage Listings</h2>
                <p className="text-muted-foreground">Here you can create, edit, and delete rental listings.</p>
            </div>
            <Button asChild>
                <Link href="/admin/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Listing
                </Link>
            </Button>
        </div>
        <Card>
            <CardContent className="p-0">
                <ListingsTable />
            </CardContent>
        </Card>
    </div>
  );
}
