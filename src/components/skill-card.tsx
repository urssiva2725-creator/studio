"use client";

import type { User } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { RatingStars } from "./rating-stars";
import { useToast } from "@/hooks/use-toast";

type SkillCardProps = {
  skill: string;
  user: User;
};

export function SkillCard({ skill, user }: SkillCardProps) {
  const { toast } = useToast();

  const handleRequest = () => {
    toast({
      title: "Swap Requested!",
      description: `Your request for ${skill} has been sent to ${user.name}.`,
    });
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center gap-4 p-4">
        <Avatar>
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{user.name}</p>
          <RatingStars rating={user.rating} />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 pt-0">
        <h3 className="font-headline text-lg font-bold">{skill}</h3>
        <div className="flex items-center text-sm text-muted-foreground mt-2">
          <MapPin className="h-4 w-4 mr-1.5" />
          {user.distance} miles away
        </div>
      </CardContent>
      <CardFooter className="p-4">
        <Button onClick={handleRequest} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Request Swap</Button>
      </CardFooter>
    </Card>
  );
}
