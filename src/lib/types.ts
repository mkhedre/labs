export type ResultFile = {
  id: string;
  name: string;
  url: string;
  uploadedAt: Date;
};

export type Patient = {
  id: string;
  name: string;
  accessCode: string;
  resultUrl: string; // This can be a link to the primary result or be deprecated
  resultType: 'pdf' | 'image' | 'text' | 'files'; // 'files' indicates multiple results
  resultText?: string;
  notes?: string;
  files?: ResultFile[];
  uploadedAt: Date;
  availabilityDate: Date;
};

    