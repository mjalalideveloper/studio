'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing website performance and providing insights.
 *
 * It includes:
 * - analyzeWebsitePerformance - A function to trigger the analysis.
 * - AnalyzeWebsitePerformanceInput - The input type for the analysis, defining the analytics data format.
 * - AnalyzeWebsitePerformanceOutput - The output type, providing a summary and suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeWebsitePerformanceInputSchema = z.object({
  visits: z.number().describe('The number of visits to the website.'),
  timeOnSite: z.number().describe('The average time spent on the website (in seconds).'),
  bounceRate: z.number().describe('The bounce rate of the website (as a percentage).'),
  mostViewedSections: z.array(z.string()).describe('The most viewed sections of the website.'),
});
export type AnalyzeWebsitePerformanceInput = z.infer<
  typeof AnalyzeWebsitePerformanceInputSchema
>;

const AnalyzeWebsitePerformanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the website performance.'),
  suggestions: z.array(z.string()).describe('Actionable suggestions to improve the website.'),
});
export type AnalyzeWebsitePerformanceOutput = z.infer<
  typeof AnalyzeWebsitePerformanceOutputSchema
>;

export async function analyzeWebsitePerformance(
  input: AnalyzeWebsitePerformanceInput
): Promise<AnalyzeWebsitePerformanceOutput> {
  return analyzeWebsitePerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeWebsitePerformancePrompt',
  input: {schema: AnalyzeWebsitePerformanceInputSchema},
  output: {schema: AnalyzeWebsitePerformanceOutputSchema},
  prompt: `You are an expert web analytics consultant. Analyze the following website performance data and provide a summary of the performance and actionable suggestions to improve the website.

Data:
Visits: {{visits}}
Time on Site: {{timeOnSite}} seconds
Bounce Rate: {{bounceRate}}%
Most Viewed Sections: {{#each mostViewedSections}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Summary:

Suggestions:`,
});

const analyzeWebsitePerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeWebsitePerformanceFlow',
    inputSchema: AnalyzeWebsitePerformanceInputSchema,
    outputSchema: AnalyzeWebsitePerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
