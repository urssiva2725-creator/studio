"use client";

import { useState, useEffect } from 'react';
import { aiSkillMatchSuggestion } from '@/ai/flows/ai-skill-match-suggestion';
import type { SkillMatchOutput } from '@/ai/flows/ai-skill-match-suggestion';
import { currentUser, users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export function AISuggestions() {
  const [suggestions, setSuggestions] = useState<SkillMatchOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function getSuggestions() {
      try {
        const otherUsers = users.filter(u => u.id !== currentUser.id);
        const input = {
          userName: currentUser.name,
          offeredSkills: otherUsers.flatMap(u => u.offeredSkills.map(skill => `${u.name} offers ${skill}`)),
          neededSkills: currentUser.neededSkills,
        };
        const result = await aiSkillMatchSuggestion(input);
        
        const validSuggestions = result.suggestedMatches.filter(match => {
            const matchedUser = users.find(u => u.name === match.userName);
            return matchedUser && currentUser.neededSkills.includes(match.skill) && matchedUser.offeredSkills.includes(match.skill);
        });

        if (validSuggestions.length > 0) {
          setSuggestions({ suggestedMatches: validSuggestions.slice(0, 3) });
        } else {
          setSuggestions(null);
        }

      } catch (error) {
        console.error("Failed to get AI suggestions:", error);
        setSuggestions(null);
      } finally {
        setLoading(false);
      }
    }
    getSuggestions();
  }, []);

  const handleRequest = (skill: string) => {
    toast({
      title: "Swap Requested!",
      description: `Your request for ${skill} has been sent.`,
    });
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-accent" />
            <span>Skill Match Suggestions</span>
          </CardTitle>
          <CardDescription>AI-powered recommendations just for you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!suggestions || suggestions.suggestedMatches.length === 0) {
    return null; // Don't show the card if there are no suggestions
  }

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-transparent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-accent" />
          <span>Skill Match Suggestions</span>
        </CardTitle>
        <CardDescription>AI-powered recommendations based on your needs.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.suggestedMatches.map((match, index) => {
          const matchedUser = users.find(u => u.name === match.userName);
          if (!matchedUser) return null;

          return (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={matchedUser.avatarUrl} alt={matchedUser.name} />
                  <AvatarFallback>{matchedUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">
                    {match.userName} can help with <span className="text-primary">{match.skill}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {matchedUser.location} &middot; {matchedUser.distance} miles away
                  </p>
                </div>
              </div>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleRequest(match.skill)}>
                Request Swap <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
