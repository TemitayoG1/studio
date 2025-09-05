
"use server";

import { db } from '@/lib/firebase';
import type { SurveyFormData } from '@/lib/schema';
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from "firebase/firestore";

export async function submitSurvey(
    formData: SurveyFormData
): Promise<{ success: boolean; error?: string }> {
    try {
        await addDoc(collection(db, "surveySubmissions"), {
            ...formData,
            submittedAt: Timestamp.now(),
        });

        return { success: true };
    } catch (error) {
        console.error("DB error:", error);
        return { success: false, error: 'Failed to save submission.' };
    }
}


export async function getSurveySubmissions({ includePII = true } = {}): Promise<{ success: boolean; data?: (Partial<SurveyFormData> & {id: string, submittedAt: string})[]; error?: string }> {
    try {
        const q = query(
            collection(db, "surveySubmissions"),
            orderBy("submittedAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const submissions = querySnapshot.docs.map(doc => {
            const data = doc.data();
            const { submittedAt, ...restData } = data;

            const submissionData: Partial<SurveyFormData> & {id: string, submittedAt: string} = {
                id: doc.id,
                ...restData,
                submittedAt: (submittedAt as Timestamp).toDate().toLocaleString(),
            };

            if (!includePII) {
                delete submissionData.email;
                delete submissionData.phoneNumber;
            }
            
            return submissionData;
        });
        return { success: true, data: submissions };
    } catch (error) {
        console.error("Firestore error:", error);
        return { success: false, error: 'Failed to fetch survey submissions.' };
    }
}

