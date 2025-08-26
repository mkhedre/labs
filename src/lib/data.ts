import type { Patient } from './types';

// Mock data to simulate a database
let patients: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    accessCode: 'JDOE831A',
    resultUrl: '/results/sample.pdf',
    resultType: 'pdf',
    uploadedAt: new Date('2024-07-20T10:00:00Z'),
    availabilityDate: new Date('2024-07-21T17:00:00Z'),
  },
  {
    id: '2',
    name: 'Jane Smith',
    accessCode: 'SJAN295B',
    resultUrl: 'https://picsum.photos/800/1100',
    resultType: 'image',
    uploadedAt: new Date('2024-07-19T14:30:00Z'),
    availabilityDate: new Date(), // Available now
  },
    {
    id: '3',
    name: 'Peter Jones',
    accessCode: 'PJON112C',
    resultUrl: '',
    resultType: 'text',
    resultText: 'Blood Type: O+\nCholesterol: 180 mg/dL\nGlucose: 95 mg/dL',
    uploadedAt: new Date('2024-07-21T09:00:00Z'),
    availabilityDate: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // Available tomorrow
  },
];

export async function getPatients(): Promise<Patient[]> {
  // In a real app, you'd fetch this from a database
  return Promise.resolve(patients);
}

export async function getPatientByCode(accessCode: string): Promise<Patient | undefined> {
  return Promise.resolve(patients.find(p => p.accessCode.toLowerCase() === accessCode.toLowerCase()));
}

export async function addPatient(patient: Omit<Patient, 'id' | 'uploadedAt'>): Promise<Patient> {
    const newPatient: Patient = {
        ...patient,
        id: (patients.length + 1).toString(),
        uploadedAt: new Date(),
    };
    patients.push(newPatient);
    return Promise.resolve(newPatient);
}
