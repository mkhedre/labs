'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addPatient as dbAddPatient } from '@/lib/data';
import { generateUniqueCode } from '@/ai/flows/generate-unique-code';
import type { Patient } from './types';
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

    const file = formData.get('resultFile') as File;
    let initialFiles = [];

    // Here you would handle file upload to a service like S3 and get the URL
    // For this example, we'll use a placeholder.
    if (file && file.size > 0) {
        initialFiles.push({
            id: `file-${Date.now()}`,
            name: file.name,
            url: '/results/sample.pdf', // Placeholder URL
            uploadedAt: new Date(),
        })
    }


    const newPatientData: Omit<Patient, 'id' | 'uploadedAt'> = {
        name,
        accessCode,
        availabilityDate: new Date(availabilityDate),
        resultUrl: initialFiles.length > 0 ? initialFiles[0].url : '',
        resultType: initialFiles.length > 0 ? 'files' : 'text', // Default to text if no file
        files: initialFiles,
        notes: '',
    };

    let newPatientId: string | undefined = undefined;
    try {
        const newPatient = await dbAddPatient(newPatientData);
        newPatientId = newPatient.id;
        revalidatePath('/dashboard');
        
    } catch(e) {
        return { message: "خطأ في قاعدة البيانات: فشل في إنشاء المريض.", success: false };
    }
    
    // We will no longer redirect to avoid 404s with the mock database.
    // In a real application with a persistent database, redirecting would be the correct approach.
    // if (newPatientId) {
    //     redirect(`/dashboard/patient/${newPatientId}`);
    // }
    
    // Instead, we will return a success message. The component will need to handle this.
    return {
        success: true,
        message: `تم إنشاء المريض ${name} بنجاح! يمكنك الآن تعديله من القائمة.`,
    };
}
