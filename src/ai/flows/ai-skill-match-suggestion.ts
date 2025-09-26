'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting skill matches between users based on their profiles.
 *
 * - aiSkillMatchSuggestion - A function that triggers the skill match suggestion flow.
 * - SkillMatchInput - The input type for the aiSkillMatchSuggestion function, representing user profile data.
 * - SkillMatchOutput - The output type for the aiSkillMatchSuggestion function, listing potential skill matches.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillMatchInputSchema = z.object({
  offeredSkills: z.array(z.string()).describe('Skills the user offers.'),
  neededSkills: z.array(z.string()).describe('Skills the user needs.'),
  userName: z.string().describe('The name of the user.'),
});
export type SkillMatchInput = z.infer<typeof SkillMatchInputSchema>;

const SkillMatchOutputSchema = z.object({
  suggestedMatches: z.array(z.object({
    userName: z.string().describe('Name of the user offering a matching skill.'),
    skill: z.string().describe('The skill that matches the user\'s needs.'),
  })).describe('A list of suggested skill matches.'),
});
export type SkillMatchOutput = z.infer<typeof SkillMatchOutputSchema>;

export async function aiSkillMatchSuggestion(input: SkillMatchInput): Promise<SkillMatchOutput> {
  return aiSkillMatchSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillMatchPrompt',
  input: {schema: SkillMatchInputSchema},
  output: {schema: SkillMatchOutputSchema},
  prompt: `You are an AI assistant designed to suggest skill matches between users in a neighborhood skill swap app.

  Given a user's profile with the skills they offer and the skills they need, identify potential skill matches with other users.
  Consider the following user profile:

  User Name: {{{userName}}}
  Offered Skills: {{#each offeredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Needed Skills: {{#each neededSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Suggest potential matches based on the user\'s needs and the skills offered by others in the community. Return results in JSON format.
  Do not suggest the same user as a match.
  Do not include any additional explanation other than the JSON output.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const aiSkillMatchSuggestionFlow = ai.defineFlow(
  {
    name: 'aiSkillMatchSuggestionFlow',
    inputSchema: SkillMatchInputSchema,
    outputSchema: SkillMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
