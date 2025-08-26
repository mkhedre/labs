export type Patient = {
  id: string;
  name: string;
  accessCode: string;
  resultUrl: string;
  resultType: 'pdf' | 'image' | 'text';
  resultText?: string;
  uploadedAt: Date;
  availabilityDate: Date;
};
