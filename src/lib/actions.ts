'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addPatient as dbAddPatient } from '@/lib/data';
import { generateUniqueCode } from '@/ai/flows/generate-unique-code';
import type { Patient } from './types';

export async function handleGenerateCode(patientName: string) {
  'use server';
  try {
    if (!patientName || patientName.trim().length < 3) {
      return { error: 'Patient name must be at least 3 characters long.' };
    }
    const patientId = new Date().getTime().toString(); // Simple unique ID for now
    const result = await generateUniqueCode({ patientName, patientId });
    return { success: result.accessCode };
  } catch (error) {
    console.error('Error generating code:', error);
    return { error: 'Failed to generate access code.' };
  }
}

const AddPatientSchema = z.object({
  name: z.string().min(3, 'Patient name is required.'),
  accessCode: z.string().min(6, 'A valid access code is required.'),
  availabilityDate: z.string().min(1, 'Availability date is required.'),
});

export async function createPatientAction(prevState: any, formData: FormData) {
    const validatedFields = AddPatientSchema.safeParse({
        name: formData.get('name'),
        accessCode: formData.get('accessCode'),
        availabilityDate: formData.get('availabilityDate'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to Create Patient.',
        };
    }

    const { name, accessCode, availabilityDate } = validatedFields.data;

    // Here you would handle file upload to a service like S3 and get the URL
    // For this example, we'll use a placeholder.
    const newPatientData: Omit<Patient, 'id' | 'uploadedAt'> = {
        name,
        accessCode,
        availabilityDate: new Date(availabilityDate),
        resultUrl: '/results/sample.pdf',
        resultType: 'pdf', // Assuming PDF for now
    };

    try {
        await dbAddPatient(newPatientData);
    } catch(e) {
        return { message: "Database Error: Failed to create patient." };
    }

    revalidatePath('/dashboard');
    return { message: `Successfully added patient ${name}.`, success: true, errors: {} };
}
