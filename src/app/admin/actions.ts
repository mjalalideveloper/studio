'use server';

import {
  analyzeWebsitePerformance,
  type AnalyzeWebsitePerformanceInput,
} from '@/ai/flows/analyze-website-performance';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const performanceSchema = z.object({
  visits: z.coerce.number().min(0),
  timeOnSite: z.coerce.number().min(0),
  bounceRate: z.coerce.number().min(0).max(100),
  mostViewedSections: z.string().transform((val) => val.split(',').map(s => s.trim()).filter(Boolean)),
});

export async function getPerformanceAnalysis(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const validatedFields = performanceSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  try {
    const analysis = await analyzeWebsitePerformance(validatedFields.data as AnalyzeWebsitePerformanceInput);
    return { success: true, data: analysis };
  } catch (error) {
    console.error('Error analyzing performance:', error);
    return { success: false, error: 'Failed to get analysis from AI.' };
  }
}

export const projectSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Project name is required'),
  description: z.string().min(1, 'Description is required'),
  stack: z.string().transform((val) => val.split(',').map(s => s.trim())),
  link: z.string().url('Must be a valid URL'),
});


export async function updateProject(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const validatedFields = projectSchema.safeParse(rawData);

  if (!validatedFields.success) {
      console.log(validatedFields.error.flatten().fieldErrors)
    return { success: false, error: 'Invalid data for project.' };
  }
  
  // In a real app, you would save this to a database.
  console.log('Updated project data:', validatedFields.data);

  // Revalidate the home page to show updated content
  revalidatePath('/');

  return { success: true, message: `Project "${validatedFields.data.name}" updated successfully.` };
}
