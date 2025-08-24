
"use server";

import { suggestRelevantProjects, type SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';
import { db } from '@/lib/firebase';
import type { SurveyFormData } from '@/lib/schema';
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from "firebase/firestore";

export async function getProjectSuggestions(
    formData: SurveyFormData
): Promise<{ success: boolean; data?: SuggestRelevantProjectsOutput; error?: string }> {

    const userProfile = `
        - Name: ${formData.name}
        - Phone Number: ${formData.phoneNumber}
        - Email: ${formData.email}
        - Location: ${formData.village}, ${formData.lga}, ${formData.state}
        - Gender: ${formData.gender}
        - Age: ${formData.age}
        - Household Size: ${formData.householdSize} people
        - Is Primary Cook: ${formData.isPrimaryCook}
        - Cooking Frequency: ${formData.cookingFrequency}
        - Current Stove: ${formData.currentStove}
        - Reason for Stove Choice: ${formData.stoveReason.join(', ')}
        - Monthly Spending on Fuel: ${formData.monthlyFuelSpend}
        - Monthly Income: ${formData.monthlyIncome}
        - Would accept gas stove at ₦200/Kg: ${formData.acceptGasStove}
        - Can afford gas stove without intervention: ${formData.canAffordGasStove}
    `;

    const availableProjects = `
        1. Clean Cookstove Initiative: Provides efficient cookstoves that burn fuel more cleanly and efficiently. Ideal for families in rural or developing areas currently using traditional stoves or open fires. Reduces indoor air pollution and deforestation.
    `;

    try {
        // Store the submission in Firestore
        await addDoc(collection(db, "surveySubmissions"), {
            ...formData,
            submittedAt: Timestamp.now(),
        });

        const result = await suggestRelevantProjects({
            userProfile,
            availableProjects,
        });
        return { success: true, data: result };
    } catch (error) {
        console.error("AI flow or DB error:", error);
        return { success: false, error: 'Failed to get suggestions from AI or save submission.' };
    }
}


export async function getSurveySubmissions(): Promise<{ success: boolean; data?: (SurveyFormData & {id: string, submittedAt: string})[]; error?: string }> {
    try {
        const q = query(
            collection(db, "surveySubmissions"),
            orderBy("state", "asc"),
            orderBy("age", "asc")
        );
        const querySnapshot = await getDocs(q);
        const submissions = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                submittedAt: (data.submittedAt as Timestamp).toDate().toLocaleString(),
            } as (SurveyFormData & {id: string, submittedAt: string});
        });
        return { success: true, data: submissions };
    } catch (error) {
        console.error("Firestore error:", error);
        return { success: false, error: 'Failed to fetch survey submissions.' };
    }
}
