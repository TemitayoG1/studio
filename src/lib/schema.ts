import { z } from 'zod';

const nigeriaPhoneRegex = /^(?:\+234|0)?[789][01]\d{8}$/;

export const formSchema = z.object({
    name: z.string().min(2, { message: 'Full Name must be at least 2 characters.' }),
    phoneNumber: z.string().regex(nigeriaPhoneRegex, { message: 'Please enter a valid Nigerian phone number.' }),
    email: z.string().email({ message: 'Please enter a valid email address.' }),
    village: z.string().min(2, { message: 'Village/Community is required.' }),
    lga: z.string().min(2, { message: 'Local Government Area (LGA) is required.' }),
    state: z.string().min(2, { message: 'State is required.' }),
    gender: z.enum(['Male', 'Female']),
    age: z.coerce.number().min(18, { message: 'You must be at least 18 years old.' }).max(120, { message: 'Age seems too high.' }),
    
    householdSize: z.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+']),
    isPrimaryCook: z.enum(['Yes', 'No', 'Shared responsibility']),
    
    cookingFrequency: z.enum(['Once', 'Twice', 'Three times', 'More than three times']),
    currentStove: z.enum(['Traditional firewood stove', 'Charcoal stove', 'Kerosene stove', 'Gas cooker', 'Electric stove', 'Other']),
    otherStove: z.string().optional(),
    stoveReason: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: 'You have to select at least one reason.',
    }),
    otherReason: z.string().optional(),
    
    acceptGasStove: z.enum(['Yes', 'No', 'Not sure']),
    canAffordGasStove: z.enum(['Yes', 'No', 'Maybe']),
    monthlyFuelSpend: z.string().min(1, { message: 'This field is required.' }),
    monthlyIncome: z.string().min(1, { message: 'Monthly income is required.' }),
    
    consent: z.boolean().refine((val) => val === true, {
        message: 'You must consent to data processing.',
    }),
}).superRefine((data, ctx) => {
    if (data.currentStove === 'Other' && !data.otherStove) {
        ctx.addIssue({
            code: 'custom',
            path: ['otherStove'],
            message: 'Please specify the other type of stove.',
        });
    }
    if (data.stoveReason.includes('Other') && !data.otherReason) {
         ctx.addIssue({
            code: 'custom',
            path: ['otherReason'],
            message: 'Please specify the other reason.',
        });
    }
});

export type SurveyFormData = z.infer<typeof formSchema>;
