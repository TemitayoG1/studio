
"use server";

import { db } from '@/lib/firebase';
import type { SurveyFormData } from '@/lib/schema';
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from "firebase/firestore";

export async function submitSurvey(
    formData: SurveyFormData
): Promise<{ success: boolean; error?: string }> {
    try {
        // Store the submission in Firestore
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


export async function getSurveySubmissions(): Promise<{ success: boolean; data?: (SurveyFormData & {id: string, submittedAt: string})[]; error?: string }> {
    try {
        const q = query(
            collection(db, "surveySubmissions"),
            orderBy("submittedAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        const submissions = querySnapshot.docs.map(doc => {
            const data = doc.data();
            const { submittedAt, ...restData } = data;
            
            return {
                id: doc.id,
                ...restData,
                submittedAt: (submittedAt as Timestamp).toDate().toLocaleString(),
            } as (SurveyFormData & {id: string, submittedAt: string});
        });
        return { success: true, data: submissions };
    } catch (error) {
        console.error("Firestore error:", error);
        return { success: false, error: 'Failed to fetch survey submissions.' };
    }
}
