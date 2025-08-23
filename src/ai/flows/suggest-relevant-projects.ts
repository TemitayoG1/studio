'use server';

/**
 * @fileOverview An AI agent that suggests relevant green projects based on user profile and preferences.
 *
 * - suggestRelevantProjects - A function that handles the project suggestion process.
 * - SuggestRelevantProjectsInput - The input type for the suggestRelevantProjects function.
 * - SuggestRelevantProjectsOutput - The return type for the suggestRelevantProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantProjectsInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The user profile, including their interests and preferences.'),
  availableProjects: z
    .string()
    .describe('A list of available green projects with their descriptions.'),
  previousPreferences: z
    .string()
    .optional()
    .describe('The users previous preferences, if any'),
});
export type SuggestRelevantProjectsInput = z.infer<
  typeof SuggestRelevantProjectsInputSchema
>;

const SuggestRelevantProjectsOutputSchema = z.object({
  suggestedProjects: z
    .string()
    .describe('A list of suggested green projects that align with the user profile and preferences.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the project suggestions.'),
});
export type SuggestRelevantProjectsOutput = z.infer<
  typeof SuggestRelevantProjectsOutputSchema
>;

export async function suggestRelevantProjects(
  input: SuggestRelevantProjectsInput
): Promise<SuggestRelevantProjectsOutput> {
  return suggestRelevantProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelevantProjectsPrompt',
  input: {schema: SuggestRelevantProjectsInputSchema},
  output: {schema: SuggestRelevantProjectsOutputSchema},
  prompt: `You are an AI assistant that suggests relevant green projects to users based on their profiles and preferences.

  Consider the user's profile, available projects, and previous preferences (if any) to provide personalized recommendations.
  Explain your reasoning for suggesting these projects, highlighting how they align with the user's interests and contribute to environmental sustainability.

  User Profile: {{{userProfile}}}
  Available Projects: {{{availableProjects}}}
  Previous Preferences: {{#if previousPreferences}}{{{previousPreferences}}}{{else}}No previous preferences.{{/if}}
  `,
});

const suggestRelevantProjectsFlow = ai.defineFlow(
  {
    name: 'suggestRelevantProjectsFlow',
    inputSchema: SuggestRelevantProjectsInputSchema,
    outputSchema: SuggestRelevantProjectsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
