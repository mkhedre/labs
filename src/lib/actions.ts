'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addPatient as dbAddPatient, addResultFile } from '@/lib/data';
import { generateUniqueCode } from '@/ai/flows/generate-unique-code';
import type { PatientData, UserRole } from './types';
import { createUserProfile, setUserRole } from './auth';
import { auth as adminAuth } from './firebase-admin';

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
  patientEmail: z.string().email('بريد إلكتروني صالح مطلوب.'),
  accessCode: z.string().min(6, 'مطلوب رمز وصول صالح.'),
  availabilityDate: z.string().min(1, 'تاريخ التوفر مطلوب.'),
});

export async function createPatientAction(prevState: any, formData: FormData) {
    // Note: In a real app, you'd get the doctor's UID from their session/token.
    const doctorId = "dummyDoctorId"; // Placeholder
    
    const validatedFields = AddPatientSchema.safeParse({
        name: formData.get('name'),
        patientEmail: formData.get('patientEmail'),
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

    const { name, accessCode, availabilityDate, patientEmail } = validatedFields.data;

    const newPatientData: PatientData = {
        name,
        patientEmail,
        accessCode,
        availabilityDate: new Date(availabilityDate),
        resultUrl: '',
        resultType: 'text', // Default to text if no file
        files: [],
        notes: '',
    };

    try {
        const newPatient = await dbAddPatient(newPatientData, doctorId);
        const newPatientId = newPatient.id;

        const file = formData.get('resultFile') as File;
        if (file && file.size > 0 && newPatientId) {
            await addResultFile(newPatientId, file);
        }

        revalidatePath('/dashboard');
        
        return {
            success: true,
            message: `تم إنشاء المريض ${name} بنجاح!`,
        };
        
    } catch(e: any) {
        console.error(e);
        return { message: "خطأ في قاعدة البيانات: فشل في إنشاء المريض.", success: false };
    }
}


const SignupSchema = z.object({
  uid: z.string(),
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(['patient', 'doctor']),
});

export async function signupAction(data: z.infer<typeof SignupSchema>) {
    const validatedData = SignupSchema.safeParse(data);
    if(!validatedData.success) {
        return { success: false, message: 'البيانات غير صالحة.' };
    }

    const { uid, email, name, role } = validatedData.data;

    try {
        await setUserRole(uid, role);
        await createUserProfile(uid, email, role, name);
        return { success: true, message: 'تم إنشاء المستخدم بنجاح.' };
    } catch (error) {
        console.error(error);
        return { success: false, message: 'فشل في عملية إنشاء المستخدم.' };
    }
}
