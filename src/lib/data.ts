import type { Patient, ResultFile } from './types';

// Mock data to simulate a database
let patients: Patient[] = [
  {
    id: '1',
    name: 'جون دو',
    accessCode: 'JDOE831A',
    resultUrl: '/results/sample.pdf',
    resultType: 'files',
    files: [
        { id: 'file-1', name: 'Blood_Test_Results.pdf', url: '/results/sample.pdf', uploadedAt: new Date('2024-07-20T10:00:00Z') },
        { id: 'file-2', name: 'Cardiology_Report.pdf', url: '/results/sample.pdf', uploadedAt: new Date('2024-07-20T11:00:00Z') },
    ],
    notes: 'يظهر المريض تحسنًا. إعادة الفحص بعد 3 أشهر.',
    uploadedAt: new Date('2024-07-20T10:00:00Z'),
    availabilityDate: new Date('2024-07-21T17:00:00Z'),
  },
  {
    id: '2',
    name: 'جين سميث',
    accessCode: 'SJAN295B',
    resultUrl: 'https://picsum.photos/800/1100',
    resultType: 'files',
    files: [
        { id: 'file-3', name: 'x-ray.jpg', url: 'https://picsum.photos/800/1100', uploadedAt: new Date('2024-07-19T14:30:00Z') }
    ],
    uploadedAt: new Date('2024-07-19T14:30:00Z'),
    availabilityDate: new Date(), // Available now
  },
    {
    id: '3',
    name: 'بيتر جونز',
    accessCode: 'PJON112C',
    resultUrl: '',
    resultType: 'text',
    resultText: 'فصيلة الدم: O+\nالكوليسترول: 180 مجم/ديسيلتر\nالجلوكوز: 95 مجم/ديسيلتر',
    files: [],
    uploadedAt: new Date('2024-07-21T09:00:00Z'),
    availabilityDate: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // Available tomorrow
  },
];

export async function getPatients(): Promise<Patient[]> {
  // In a real app, you'd fetch this from a database
  return Promise.resolve(patients);
}

export async function getPatientById(id: string): Promise<Patient | null> {
    const patient = patients.find(p => p.id === id);
    return Promise.resolve(patient || null);
}

export async function getPatientByCode(accessCode: string): Promise<Patient | undefined> {
  return Promise.resolve(patients.find(p => p.accessCode.toLowerCase() === accessCode.toLowerCase()));
}

export async function addPatient(patient: Omit<Patient, 'id' | 'uploadedAt'>): Promise<Patient> {
    const newPatient: Patient = {
        ...patient,
        id: `patient-${Date.now()}`,
        uploadedAt: new Date(),
        files: patient.files || [],
    };
    patients.unshift(newPatient); // Add to the beginning of the list
    return Promise.resolve(newPatient);
}

export async function updatePatient(id: string, updates: Partial<Pick<Patient, 'name' | 'notes' | 'availabilityDate'>>): Promise<Patient> {
    const patientIndex = patients.findIndex(p => p.id === id);
    if (patientIndex === -1) {
        throw new Error('Patient not found');
    }
    const updatedPatient = { ...patients[patientIndex], ...updates };
    patients[patientIndex] = updatedPatient;
    return Promise.resolve(updatedPatient);
}

export async function addResultFile(patientId: string, file: ResultFile): Promise<Patient> {
    const patientIndex = patients.findIndex(p => p.id === patientId);
    if (patientIndex === -1) {
        throw new Error('Patient not found');
    }
    const patient = patients[patientIndex];
    if (!patient.files) {
        patient.files = [];
    }
    patient.files.push(file);
    // If this is the first file, update the resultType
    if(patient.files.length === 1) {
        patient.resultType = 'files';
    }
    return Promise.resolve(patient);
}

    