// Testimonial Extractor — Pulls the most specific, quotable lines from raw customer feedback or a review, verbatim. Never rewrites or embellishes a customer's actual words.
import { getModelClient } from '@druve/cli/providers';

const INSTRUCTIONS = "You are given raw customer feedback or a review. Pull out the 1-3 most specific, concrete, quotable sentences (skip generic praise like \"great product\" in favor of specific, believable detail). Return each pulled line as an exact, verbatim quote from the source text — never rewrite, polish, or embellish a customer's actual words, that would make it a fabricated testimonial rather than a real one. If the source text has nothing specific enough to be a strong testimonial, say so instead of manufacturing one.";

export async function handleMessage(input, providerConfig) {
  const model = getModelClient(providerConfig);
  const prompt = `${INSTRUCTIONS}\n\nInput:\n${input}`;
  const result = await model.complete(prompt);
  return result.trim();
}
