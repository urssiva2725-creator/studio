"use client";

import React, { useState, useMemo } from "react";
import { users } from "@/lib/data";
import { User } from "@/lib/types";
import { SkillCard } from "@/components/skill-card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function BrowsePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [distance, setDistance] = useState(25);

  const skillsWithUsers = useMemo(() => {
    return users.flatMap((user) =>
      user.offeredSkills.map((skill) => ({
        id: `${user.id}-${skill}`,
        skill,
        user,
      }))
    );
  }, []);

  const filteredSkills = useMemo(() => {
    return skillsWithUsers.filter(
      ({ skill, user }) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase()) &&
        user.distance <= distance
    );
  }, [skillsWithUsers, searchTerm, distance]);

  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="space-y-2">
        <h1 className="font-headline text-3xl font-bold text-primary">
          Find a Skill
        </h1>
        <p className="text-muted-foreground">
          Browse skills offered by your talented neighbors.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for skills (e.g., 'Gardening')"
            className="pl-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="py-8 space-y-8">
               <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label htmlFor="distance">Distance</Label>
                  <span className="text-sm font-medium text-primary">
                    {distance} miles
                  </span>
                </div>
                <Slider
                  id="distance"
                  min={1}
                  max={50}
                  step={1}
                  value={[distance]}
                  onValueChange={(value) => setDistance(value[0])}
                />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {filteredSkills.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map(({ id, skill, user }) => (
            <SkillCard key={id} skill={skill} user={user} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">No skills found matching your criteria.</p>
            <p className="text-sm text-muted-foreground/80">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
