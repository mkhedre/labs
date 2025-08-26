import { db, storage } from '@/lib/firebase';
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  addDoc,
  updateDoc,
  arrayUnion,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import type { Patient, ResultFile, PatientData } from './types';
import { v4 as uuidv4 } from 'uuid';


function patientFromDoc(doc: any): Patient {
    const data = doc.data();
    return {
        id: doc.id,
        ...data,
        uploadedAt: data.uploadedAt instanceof Timestamp ? data.uploadedAt.toDate() : new Date(data.uploadedAt),
        availabilityDate: data.availabilityDate instanceof Timestamp ? data.availabilityDate.toDate() : new Date(data.availabilityDate),
        files: (data.files || []).map((file: any) => ({
            ...file,
            uploadedAt: file.uploadedAt instanceof Timestamp ? file.uploadedAt.toDate() : new Date(file.uploadedAt),
        }))
    };
}


export async function getPatients(): Promise<Patient[]> {
  const patientsCol = collection(db, 'patients');
  const q = query(patientsCol, orderBy('uploadedAt', 'desc'));
  const patientSnapshot = await getDocs(q);
  const patientList = patientSnapshot.docs.map(doc => patientFromDoc(doc));
  return patientList;
}

export async function getPatientById(id: string): Promise<Patient | null> {
    const patientDocRef = doc(db, 'patients', id);
    const patientDoc = await getDoc(patientDocRef);

    if (patientDoc.exists()) {
        return patientFromDoc(patientDoc);
    } else {
        return null;
    }
}

export async function getPatientByCode(accessCode: string): Promise<Patient | undefined> {
  const patientsCol = collection(db, 'patients');
  const q = query(patientsCol, where('accessCode', '==', accessCode));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    const patientDoc = querySnapshot.docs[0];
    return patientFromDoc(patientDoc);
  }
  return undefined;
}


export async function getPatientRecordsByEmail(email: string): Promise<Patient[]> {
    const patientsCol = collection(db, 'patients');
    const q = query(patientsCol, where('patientEmail', '==', email), orderBy('uploadedAt', 'desc'));
    const patientSnapshot = await getDocs(q);
    const patientList = patientSnapshot.docs.map(doc => patientFromDoc(doc));
    return patientList;
}

export async function addPatient(patientData: PatientData, doctorId: string): Promise<Patient> {
    const patientCollection = collection(db, 'patients');
    const docRef = await addDoc(patientCollection, {
        ...patientData,
        doctorId: doctorId,
        uploadedAt: new Date(),
    });
    return {
        id: docRef.id,
        doctorId: doctorId,
        ...patientData,
        uploadedAt: new Date(),
    };
}


export async function updatePatient(id: string, updates: Partial<Pick<Patient, 'name' | 'notes' | 'availabilityDate'>>): Promise<Patient> {
    const patientDocRef = doc(db, 'patients', id);
    await updateDoc(patientDocRef, updates);
    const updatedDoc = await getDoc(patientDocRef);
    return patientFromDoc(updatedDoc);
}


export async function addResultFile(patientId: string, file: File): Promise<Patient> {
    if (!file) {
        throw new Error('No file provided');
    }

    // 1. Upload file to Firebase Storage
    const storageRef = ref(storage, `results/${patientId}/${uuidv4()}-${file.name}`);
    await uploadBytes(storageRef, file);
    
    // 2. Get the full, public download URL with access token
    const downloadURL = await getDownloadURL(storageRef);

    // 3. Create a new file object for Firestore
    const newResultFile: ResultFile = {
        id: uuidv4(),
        name: file.name,
        url: downloadURL,
        uploadedAt: new Date(),
    };

    // 4. Update patient document in Firestore
    const patientDocRef = doc(db, 'patients', patientId);
    await updateDoc(patientDocRef, {
        files: arrayUnion(newResultFile),
        // If this is the first file, update the resultType
        resultType: 'files'
    });
    
    const updatedPatientDoc = await getDoc(patientDocRef);
    return patientFromDoc(updatedPatientDoc);
}
