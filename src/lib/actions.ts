'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addPatient as dbAddPatient, addResultFile } from '@/lib/data';
import { generateUniqueCode } from '@/ai/flows/generate-unique-code';
import type { Patient, PatientData } from './types';
import { redirect } from 'next/navigation';

export async function handleGenerateCode(patientName: string) {
  'use server';
  try {
    if (!patientName || patientName.trim().length < 3) {
      return { error: 'يجب أن يتكون اسم المريض من 3 أحرف على الأقل.' };
    }
    const patientId = new Date().getTime().toString(); // Simple unique ID for now
    const result = await generateUniqueCode({ patientName, patientId });
    return { success: result.accessCode };
  } catch (error) {
    console.error('Error generating code:', error);
    return { error: 'فشل في إنشاء رمز الوصول.' };
  }
}

const AddPatientSchema = z.object({
  name: z.string().min(3, 'اسم المريض مطلوب.'),
  accessCode: z.string().min(6, 'مطلوب رمز وصول صالح.'),
  availabilityDate: z.string().min(1, 'تاريخ التوفر مطلوب.'),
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
            message: 'الحقول ناقصة. فشل في إنشاء المريض.',
            success: false,
        };
    }

    const { name, accessCode, availabilityDate } = validatedFields.data;

    const newPatientData: PatientData = {
        name,
        accessCode,
        availabilityDate: new Date(availabilityDate),
        resultUrl: '',
        resultType: 'text', // Default to text if no file
        files: [],
        notes: '',
    };

    let newPatientId: string | undefined = undefined;
    try {
        const newPatient = await dbAddPatient(newPatientData);
        newPatientId = newPatient.id;

        const file = formData.get('resultFile') as File;
        if (file && file.size > 0 && newPatientId) {
            await addResultFile(newPatientId, file);
        }

        revalidatePath('/dashboard');
        
    } catch(e: any) {
        console.error(e);
        return { message: "خطأ في قاعدة البيانات: فشل في إنشاء المريض.", success: false };
    }
    
    if (newPatientId) {
        redirect(`/dashboard/patient/${newPatientId}`);
    }
    
    // This part will not be reached due to redirect, but it's good practice.
    return {
        success: true,
        message: `تم إنشاء المريض ${name} بنجاح!`,
    };
}
