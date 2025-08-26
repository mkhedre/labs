export type ResultFile = {
  id: string;
  name: string;
  url: string;
  uploadedAt: any; // Stored as Timestamp in Firestore
};

export interface PatientData {
  name: string;
  // A patient may not have an account yet, so email is used to link
  patientEmail: string; 
  accessCode: string;
  resultUrl: string;
  resultType: 'pdf' | 'image' | 'text' | 'files';
  resultText?: string;
  notes?: string;
  files: ResultFile[];
  availabilityDate: any; // Stored as Timestamp in Firestore
}

export type Patient = PatientData & {
  id: string;
  uploadedAt: any; // Stored as Timestamp in Firestore
  // UID of the doctor who created this record
  doctorId: string; 
};

export type UserRole = 'doctor' | 'patient';

export interface UserProfile {
    uid: string;
    email: string;
    role: UserRole;
    name?: string;
}
