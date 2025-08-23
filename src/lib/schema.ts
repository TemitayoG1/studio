import { z } from 'zod';

export const formSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    location: z.string().min(2, { message: 'Location is required.' }),
    familySize: z.coerce.number().min(1, { message: 'Family size must be at least 1.' }),
    currentFuel: z.enum(['Wood', 'Kerosene', 'Gas', 'Electricity', 'Other']),
    interestLevel: z.enum(['Low', 'Medium', 'High']),
    consent: z.boolean().refine((val) => val === true, {
        message: 'You must consent to data processing.',
    }),
});

export type SurveyFormData = z.infer<typeof formSchema>;
