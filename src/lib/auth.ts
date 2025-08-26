'use server';
import { auth, db } from '@/lib/firebase-admin';
import { collection, doc, getDoc, setDoc } from 'firebase/firestore/lite';
import type { UserProfile, UserRole } from './types';

// This file is intended to be used on the server side.

/**
 * Creates a user profile in Firestore.
 */
export async function createUserProfile(uid: string, email: string, role: UserRole, name?: string) {
  const userProfile: UserProfile = { uid, email, role, name: name || email };
  try {
    await setDoc(doc(db, "users", uid), userProfile);
    console.log("User profile created for:", uid);
    return userProfile;
  } catch (error) {
    console.error("Error creating user profile:", error);
    throw new Error("Failed to create user profile in database.");
  }
}

/**
 * Gets a user profile from Firestore by UID.
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
      return userDoc.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }
}

/**
 * Sets a custom claim on a user account to define their role.
 */
export async function setUserRole(uid: string, role: UserRole) {
  try {
    await auth.setCustomUserClaims(uid, { role });
    console.log(`Custom claim set for ${uid}: { role: '${role}' }`);
    
    // Also update the role in the user's Firestore profile
    const userDocRef = doc(db, 'users', uid);
    await setDoc(userDocRef, { role }, { merge: true });

  } catch (error) {
    console.error("Error setting custom claim:", error);
    throw new Error("Failed to set user role.");
  }
}
