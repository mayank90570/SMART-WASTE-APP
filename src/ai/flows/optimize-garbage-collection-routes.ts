'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing garbage collection routes.
 *
 * The flow takes in the current fill levels and locations of smart dustbins
 * and suggests an optimized route for garbage collection trucks.
 *
 * @interface OptimizeRoutesInput - Defines the input schema for the optimizeRoutes function.
 * @interface OptimizeRoutesOutput - Defines the output schema for the optimizeRoutes function.
 *
 * @function optimizeGarbageCollectionRoutes - The main function that triggers the route optimization flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeRoutesInputSchema = z.object({
  dustbins: z.array(
    z.object({
      dustbinId: z.string().describe('The unique identifier of the dustbin.'),
      fillPercentage: z
        .number()
        .min(0)
        .max(100)
        .describe('The current fill percentage of the dustbin.'),
      latitude: z.number().describe('The latitude coordinate of the dustbin.'),
      longitude: z.number().describe('The longitude coordinate of the dustbin.'),
    })
  ).describe('An array of dustbin objects with their fill levels and locations.'),
  truckCapacity: z
    .number()
    .min(1)
    .describe('The capacity of the garbage collection truck.'),
  currentTruckLocationLat: z.number().describe('The current latitude of the truck'),
  currentTruckLocationLon: z.number().describe('The current longitude of the truck'),
});
export type OptimizeRoutesInput = z.infer<typeof OptimizeRoutesInputSchema>;

const OptimizeRoutesOutputSchema = z.object({
  optimizedRoute: z.array(
    z.object({
      dustbinId: z.string().describe('The ID of the dustbin to visit.'),
      latitude: z.number().describe('The latitude coordinate of the dustbin.'),
      longitude: z.number().describe('The longitude coordinate of the dustbin.'),
      fillPercentage: z
        .number()
        .min(0)
        .max(100)
        .describe('The current fill percentage of the dustbin.'),
    })
  ).describe('An ordered list of dustbins to visit for optimal collection.'),
  totalWasteCollected: z
    .number()
    .describe('The total amount of waste collected along the optimized route.'),
  estimatedTime: z.string().describe('Estimated time to complete the route'),
});
export type OptimizeRoutesOutput = z.infer<typeof OptimizeRoutesOutputSchema>;

export async function optimizeGarbageCollectionRoutes(
  input: OptimizeRoutesInput
): Promise<OptimizeRoutesOutput> {
  return optimizeRoutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeRoutesPrompt',
  input: {schema: OptimizeRoutesInputSchema},
  output: {schema: OptimizeRoutesOutputSchema},
  prompt: `You are an AI assistant specialized in optimizing garbage collection routes.

  Given the current fill levels and locations of smart dustbins, and the truck's capacity,
  suggest an optimized route for the garbage collection truck to take.

  Consider factors such as distance, fill level, and truck capacity to minimize travel time
  and maximize the amount of waste collected.

  Current truck location is {{{currentTruckLocationLat}}}, {{{currentTruckLocationLon}}}

  Prioritize dustbins with higher fill percentages and those that are geographically close to each other.

  Dustbin Data:
  {{#each dustbins}}
  - Dustbin ID: {{this.dustbinId}}, Fill Percentage: {{this.fillPercentage}}%, Latitude: {{this.latitude}}, Longitude: {{this.longitude}}
  {{/each}}

  Truck Capacity: {{truckCapacity}}

  Provide the optimized route as an ordered list of dustbin IDs to visit, along with the total
  amount of waste collected along the route, the latitude/longitude, and the estimated time it will take to complete the route.
  The route must start from the current truck location.
  Ensure that the truck's capacity is not exceeded.
  `,
});

const optimizeRoutesFlow = ai.defineFlow(
  {
    name: 'optimizeRoutesFlow',
    inputSchema: OptimizeRoutesInputSchema,
    outputSchema: OptimizeRoutesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
