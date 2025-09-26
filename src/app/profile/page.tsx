import { currentUser } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, MapPin, Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/rating-stars";

export default function ProfilePage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="flex justify-between items-start">
        <div className="space-y-2">
            <h1 className="font-headline text-3xl font-bold text-primary">My Profile</h1>
            <p className="text-muted-foreground">View and manage your public profile.</p>
        </div>
        <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
        </Button>
      </header>
      
      <Card className="overflow-hidden">
        <div className="bg-primary/10 p-8 relative h-32"></div>
        <CardContent className="p-6 pt-0">
          <div className="flex flex-col items-center -mt-16 sm:flex-row sm:items-end sm:space-x-5">
            <Avatar className="h-28 w-28 border-4 border-card">
              <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="mt-4 text-center sm:text-left sm:mt-0 sm:pb-2">
              <h2 className="text-2xl font-bold font-headline">{currentUser.name}</h2>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                <RatingStars rating={currentUser.rating} />
                <span className="text-sm text-muted-foreground">({currentUser.reviews} reviews)</span>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
                <h3 className="font-semibold text-lg font-headline">Contact Information</h3>
                <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>{currentUser.email}</span>
                </div>
                 <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>{currentUser.location}</span>
                </div>
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg font-headline">About</h3>
                <p className="text-muted-foreground leading-relaxed">
                    A passionate baker and plant enthusiast, always happy to share skills and learn something new from my neighbors.
                </p>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <h3 className="font-semibold text-lg font-headline">Skills I Offer</h3>
                <div className="flex flex-wrap gap-2">
                    {currentUser.offeredSkills.map(skill => (
                        <Badge key={skill} className="bg-primary/20 text-primary-foreground hover:bg-primary/30 border-primary/20 text-sm py-1 px-3">
                            {skill}
                        </Badge>
                    ))}
                </div>
            </div>
             <div className="space-y-4">
                <h3 className="font-semibold text-lg font-headline">Skills I Need</h3>
                <div className="flex flex-wrap gap-2">
                    {currentUser.neededSkills.map(skill => (
                        <Badge key={skill} variant="outline" className="text-sm py-1 px-3">
                            {skill}
                        </Badge>
                    ))}
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
