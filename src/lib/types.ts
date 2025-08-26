export type ResultFile = {
  id: string;
  name: string;
  url: string;
  uploadedAt: any; // Stored as Timestamp in Firestore
};

export interface PatientData {
  name: string;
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
};
