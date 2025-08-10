"use server";

import { suggestRelatedItems } from "@/ai/flows/suggest-related-items";
import type { SuggestRelatedItemsInput } from "@/ai/flows/suggest-related-items";

export async function getSuggestedItems(input: SuggestRelatedItemsInput) {
    try {
        const result = await suggestRelatedItems(input);
        return result.relatedItems;
    } catch (error) {
        console.error("Error fetching related items:", error);
        return [];
    }
}
