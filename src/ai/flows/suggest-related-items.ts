'use server';

/**
 * @fileOverview AI-powered related items suggestion flow.
 *
 * - suggestRelatedItems - A function that suggests related items for a given rental listing.
 * - SuggestRelatedItemsInput - The input type for the suggestRelatedItems function.
 * - SuggestRelatedItemsOutput - The return type for the suggestRelatedItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedItemsInputSchema = z.object({
  listingType: z.string().describe('The type of the rental listing (e.g., villa, car, board).'),
  listingFeatures: z.array(z.string()).describe('A list of features included in the rental listing.'),
  userPreferences: z.string().optional().describe('Optional: The user preferences.'),
});

export type SuggestRelatedItemsInput = z.infer<typeof SuggestRelatedItemsInputSchema>;

const SuggestRelatedItemsOutputSchema = z.object({
  relatedItems: z.array(z.string()).describe('A list of suggested related items (e.g., rental insurance, accessories).'),
});

export type SuggestRelatedItemsOutput = z.infer<typeof SuggestRelatedItemsOutputSchema>;

export async function suggestRelatedItems(input: SuggestRelatedItemsInput): Promise<SuggestRelatedItemsOutput> {
  return suggestRelatedItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedItemsPrompt',
  input: {schema: SuggestRelatedItemsInputSchema},
  output: {schema: SuggestRelatedItemsOutputSchema},
  prompt: `You are an AI assistant that suggests related items for rental listings.

  Given the following rental listing type and features, suggest related items that the user might want to add to their cart.
  Consider common add-ons, accessories, and insurance options relevant to the listing.

  Listing Type: {{{listingType}}}
  Listing Features: {{#each listingFeatures}}{{{this}}}, {{/each}}
  User Preferences: {{userPreferences}}

  Suggest a list of related items:
  `,
});

const suggestRelatedItemsFlow = ai.defineFlow(
  {
    name: 'suggestRelatedItemsFlow',
    inputSchema: SuggestRelatedItemsInputSchema,
    outputSchema: SuggestRelatedItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
