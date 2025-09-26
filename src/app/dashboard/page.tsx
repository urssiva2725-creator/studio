import { currentUser, swaps, users } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AISuggestions } from "@/components/ai-suggestions";
import { RatingStars } from "@/components/rating-stars";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function DashboardPage() {
  const userSwaps = swaps.filter(
    (swap) =>
      swap.provider.id === currentUser.id ||
      swap.requester.id === currentUser.id
  );

  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="space-y-2">
        <h1 className="font-headline text-3xl font-bold text-primary">
          Welcome, {currentUser.name}!
        </h1>
        <p className="text-muted-foreground">Here's what's happening in your neighborhood.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <AISuggestions />
          
          <Card>
            <CardHeader>
              <CardTitle>Your Swap History</CardTitle>
              <CardDescription>
                A log of all your completed and pending skill swaps.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {userSwaps.length > 0 ? (
                 <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Skill</TableHead>
                      <TableHead>With</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userSwaps.map((swap) => (
                      <TableRow key={swap.id}>
                        <TableCell className="font-medium">{swap.skill}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={swap.provider.id === currentUser.id ? swap.requester.avatarUrl : swap.provider.avatarUrl} />
                              <AvatarFallback>{(swap.provider.id === currentUser.id ? swap.requester.name : swap.provider.name).charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{swap.provider.id === currentUser.id ? swap.requester.name : swap.provider.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={swap.status === 'completed' ? 'default' : 'secondary'} className="capitalize">{swap.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {swap.status === 'completed' && !swap.rating && (
                            <Button variant="outline" size="sm">
                              <Star className="mr-2 h-4 w-4" /> Rate
                            </Button>
                          )}
                           {swap.status === 'completed' && swap.rating && (
                            <div className="flex justify-end">
                                <RatingStars rating={swap.rating} />
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                    You haven't made any swaps yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Skills You Offer</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {currentUser.offeredSkills.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Skills You Need</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {currentUser.neededSkills.map((skill) => (
                <Badge key={skill} variant="outline">{skill}</Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
