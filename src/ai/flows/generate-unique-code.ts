'use server';

/**
 * @fileOverview AI-powered unique code generator for patient access.
 *
 * - generateUniqueCode - A function to generate unique access codes for patients.
 * - GenerateUniqueCodeInput - The input type for the generateUniqueCode function.
 * - GenerateUniqueCodeOutput - The return type for the generateUniqueCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUniqueCodeInputSchema = z.object({
  patientName: z.string().describe('The name of the patient.'),
  patientId: z.string().describe('The ID of the patient.'),
});
export type GenerateUniqueCodeInput = z.infer<typeof GenerateUniqueCodeInputSchema>;

const GenerateUniqueCodeOutputSchema = z.object({
  accessCode: z
    .string()
    .describe(
      'A unique, secure, and easily distinguishable code for the patient to access their results.'
    ),
});
export type GenerateUniqueCodeOutput = z.infer<typeof GenerateUniqueCodeOutputSchema>;

export async function generateUniqueCode(input: GenerateUniqueCodeInput): Promise<GenerateUniqueCodeOutput> {
  return generateUniqueCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateUniqueCodePrompt',
  input: {schema: GenerateUniqueCodeInputSchema},
  output: {schema: GenerateUniqueCodeOutputSchema},
  prompt: `You are a medical code generator. Generate a unique access code for the patient.

  The code should be easy to read and not be easily guessable. Incorporate information about the patient, but do not make it obvious.

  Patient Name: {{{patientName}}}
  Patient ID: {{{patientId}}}

  Ensure the access code contains both letters and numbers to enhance security and distinguishability.
  DO NOT output anything other than the access code.
  `,
});

const generateUniqueCodeFlow = ai.defineFlow(
  {
    name: 'generateUniqueCodeFlow',
    inputSchema: GenerateUniqueCodeInputSchema,
    outputSchema: GenerateUniqueCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
