
"use client";

import React, { useState, useTransition, useRef, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, User, Home, CookingPot, Wallet, Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getProjectSuggestions } from '@/app/actions';
import { formSchema, type SurveyFormData } from '@/lib/schema';
import type { SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';

const steps = [
  { id: 'Step 1', name: 'Personal Details', fields: ['name', 'phoneNumber', 'email', 'village', 'lga', 'state', 'gender', 'age'], icon: <User className="h-6 w-6" /> },
  { id: 'Step 2', name: 'Household Information', fields: ['householdSize', 'isPrimaryCook'], icon: <Home className="h-6 w-6" /> },
  { id: 'Step 3', name: 'Cooking Habits & Stove Use', fields: ['cookingFrequency', 'currentStove', 'otherStove', 'stoveReason', 'otherReason'], icon: <CookingPot className="h-6 w-6" /> },
  { id: 'Step 4', name: 'Adoption & Affordability', fields: ['acceptGasStove', 'canAffordGasStove', 'monthlyFuelSpend', 'monthlyIncome'], icon: <Wallet className="h-6 w-6" /> },
  { id: 'Step 5', name: 'Consent & Submit', fields: ['consent'], icon: <Check className="h-6 w-6" /> },
];

const totalSteps = steps.length;

type SurveyFormProps = {
  onSurveyComplete: (suggestions: SuggestRelevantProjectsOutput) => void;
};

const stoveReasons = [
    { id: 'cheaper', label: 'It is cheaper' },
    { id: 'available', label: 'It is easily available' },
    { id: 'faster', label: 'It cooks faster' },
    { id: 'safer', label: 'It is safer' },
    { id: 'cannot_afford', label: 'I cannot afford other stoves' },
    { id: 'Other', label: 'Other' },
];

const pageTurnVariants = {
  enter: (direction: number) => ({
    zIndex: 1,
    x: direction > 0 ? '100%' : '-100%',
    rotateY: 90,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    zIndex: 2,
    x: 0,
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  },
  exit: (direction: number) => ({
    zIndex: 1,
    x: direction < 0 ? '100%' : '-100%',
    rotateY: -90,
    opacity: 0,
    scale: 0.9,
    transition: {
      duration: 0.5,
      ease: [0.43, 0.13, 0.23, 0.96],
    },
  }),
};


export function SurveyForm({ onSurveyComplete }: SurveyFormProps) {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const cardRef = useRef<HTMLDivElement>(null);

  const form = useForm<SurveyFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phoneNumber: '',
      email: '',
      village: '',
      lga: '',
      state: '',
      gender: 'Female',
      age: 18,
      householdSize: '1-3',
      isPrimaryCook: 'Yes',
      cookingFrequency: 'Three times',
      currentStove: 'Traditional firewood stove',
      otherStove: '',
      stoveReason: [],
      otherReason: '',
      acceptGasStove: 'Yes',
      canAffordGasStove: 'No',
      monthlyFuelSpend: '',
      monthlyIncome: '',
      consent: false,
    },
  });
  
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [page]);

  const { trigger, watch } = form;
  const watchCurrentStove = watch('currentStove');
  const watchStoveReason = watch('stoveReason');

  const handleNext = async () => {
    const fields = steps[page].fields;
    const output = await trigger(fields as (keyof SurveyFormData)[]);

    if (!output) return;

    if (page < totalSteps - 1) {
      setPage([page + 1, 1]);
    }
  };

  const handlePrevious = () => {
    if (page > 0) {
      setPage([page - 1, -1]);
    }
  };

  const onSubmit = (data: SurveyFormData) => {
    startTransition(async () => {
      const result = await getProjectSuggestions(data);
      if (result.success && result.data) {
        onSurveyComplete(result.data);
      } else {
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: result.error || "An unknown error occurred.",
        });
      }
    });
  };

  const currentStep = page;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <Card ref={cardRef} className="w-full shadow-2xl border-border/60 bg-white text-zinc-900 transition-all duration-500 ease-in-out">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
                {steps[currentStep].icon}
                <div>
                    <CardTitle className="font-headline text-2xl">{steps[currentStep].name}</CardTitle>
                    <CardDescription>Step {currentStep + 1} of {totalSteps}</CardDescription>
                </div>
            </div>
        </div>
        <Progress value={progress} className="w-full h-2 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent" />
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} style={{ perspective: '1200px' }} className="overflow-hidden">
          <CardContent className="relative h-[700px] p-6">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={page}
                custom={direction}
                variants={pageTurnVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute w-full h-full pr-12"
                style={{ transformOrigin: 'center' }}
              >
                {currentStep === 0 && (
                    <div className="space-y-4">
                        <FormField control={form.control} name="name" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl><Input placeholder="e.g., Adaeze Nwosu" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="phoneNumber" render={({ field }) => ( <FormItem> <FormLabel>Phone Number</FormLabel> <FormControl><Input placeholder="e.g., 08012345678" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="email" render={({ field }) => ( <FormItem> <FormLabel>Email Address</FormLabel> <FormControl><Input placeholder="e.g., name@example.com" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="village" render={({ field }) => ( <FormItem> <FormLabel>Village/Community</FormLabel> <FormControl><Input placeholder="e.g., Umuahia" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="lga" render={({ field }) => ( <FormItem> <FormLabel>Local Government Area (LGA)</FormLabel> <FormControl><Input placeholder="e.g., Ikwuano" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="state" render={({ field }) => ( <FormItem> <FormLabel>State</FormLabel> <FormControl><Input placeholder="e.g., Abia" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="gender" render={({ field }) => ( <FormItem> <FormLabel>Gender</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Male" /></FormControl><FormLabel className="font-normal">Male</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Female" /></FormControl><FormLabel className="font-normal">Female</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="age" render={({ field }) => ( <FormItem> <FormLabel>Age</FormLabel> <FormControl><Input type="number" min="18" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                    </div>
                )}
                {currentStep === 1 && (
                    <div className="space-y-6">
                        <FormField control={form.control} name="householdSize" render={({ field }) => ( <FormItem> <FormLabel>How many people are in your family/household?</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="1-3" /></FormControl><FormLabel className="font-normal">1–3</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="4-6" /></FormControl><FormLabel className="font-normal">4–6</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="7-9" /></FormControl><FormLabel className="font-normal">7–9</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="10+" /></FormControl><FormLabel className="font-normal">10+</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="isPrimaryCook" render={({ field }) => ( <FormItem> <FormLabel>Are you the primary caregiver/cook/chef in your household?</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Shared responsibility" /></FormControl><FormLabel className="font-normal">Shared responsibility</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                    </div>
                )}
                {currentStep === 2 && (
                    <div className="space-y-6">
                        <FormField control={form.control} name="cookingFrequency" render={({ field }) => ( <FormItem> <FormLabel>How often do you cook in a day?</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Once" /></FormControl><FormLabel className="font-normal">Once</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Twice" /></FormControl><FormLabel className="font-normal">Twice</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Three times" /></FormControl><FormLabel className="font-normal">Three times</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="More than three times" /></FormControl><FormLabel className="font-normal">More than three times</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="currentStove" render={({ field }) => ( <FormItem> <FormLabel>What type of stove do you currently use for cooking?</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Traditional firewood stove" /></FormControl><FormLabel className="font-normal">Traditional firewood stove</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Charcoal stove" /></FormControl><FormLabel className="font-normal">Charcoal stove</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Kerosene stove" /></FormControl><FormLabel className="font-normal">Kerosene stove</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Gas cooker" /></FormControl><FormLabel className="font-normal">Gas cooker</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Electric stove" /></FormControl><FormLabel className="font-normal">Electric stove</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Other" /></FormControl><FormLabel className="font-normal">Other</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                        {watchCurrentStove === 'Other' && <FormField control={form.control} name="otherStove" render={({ field }) => ( <FormItem> <FormLabel>Please specify other stove</FormLabel> <FormControl><Input placeholder="e.g., Sawdust stove" {...field} /></FormControl> <FormMessage /> </FormItem> )} />}
                        <FormField control={form.control} name="stoveReason" render={() => (
                            <FormItem>
                                <FormLabel>Why do you use this stove? (tick all that apply)</FormLabel>
                                {stoveReasons.map((item) => (
                                    <FormField key={item.id} control={form.control} name="stoveReason" render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                            <FormControl>
                                                <Checkbox
                                                    checked={field.value?.includes(item.label)}
                                                    onCheckedChange={(checked) => {
                                                        return checked
                                                        ? field.onChange([...field.value, item.label])
                                                        : field.onChange(field.value?.filter((value) => value !== item.label));
                                                    }}
                                                />
                                            </FormControl>
                                            <FormLabel className="font-normal">{item.label}</FormLabel>
                                        </FormItem>
                                     )}
                                    />
                                ))}
                                <FormMessage />
                            </FormItem>
                        )} />
                        {watchStoveReason.includes('Other') && <FormField control={form.control} name="otherReason" render={({ field }) => ( <FormItem> <FormLabel>Please specify other reason</FormLabel> <FormControl><Input placeholder="Your reason" {...field} /></FormControl> <FormMessage /> </FormItem> )} />}
                    </div>
                )}
                {currentStep === 3 && (
                     <div className="space-y-6">
                        <FormField control={form.control} name="acceptGasStove" render={({ field }) => ( <FormItem> <FormLabel>If given a gas cookstove where you are required to pay ₦200 per Kg anytime you refill, would you accept it?</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Not sure" /></FormControl><FormLabel className="font-normal">Not sure</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="canAffordGasStove" render={({ field }) => ( <FormItem> <FormLabel>Without our intervention, can you afford to buy and use a gas cookstove uninterrupted all year round?</FormLabel> <FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4"><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem><FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Maybe" /></FormControl><FormLabel className="font-normal">Maybe</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="monthlyFuelSpend" render={({ field }) => ( <FormItem> <FormLabel>How much do you currently spend on buying charcoal or firewood to cook your food in a whole month?</FormLabel> <FormControl><Input placeholder="e.g., ₦5,000" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="monthlyIncome" render={({ field }) => ( <FormItem> <FormLabel>How much do you Earn Monthly?</FormLabel> <FormControl><Input placeholder="e.g., ₦50,000" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                     </div>
                )}
                {currentStep === 4 && (
                     <FormField control={form.control} name="consent" render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Data Consent</FormLabel>
                                <p className="text-sm text-muted-foreground">
                                I consent to my data being processed for credit assessment, project matching and shared with CarbonEx & Nicon Insurance.
                                </p>
                                <FormMessage />
                            </div>
                        </FormItem>
                    )} />
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>

          <CardFooter className="justify-between">
            <Button type="button" variant="secondary" onClick={handlePrevious} disabled={currentStep === 0 || isPending}>
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            {currentStep < totalSteps - 1 ? (
              <Button type="button" onClick={handleNext} disabled={isPending} className="bg-accent text-accent-foreground hover:bg-accent/90">
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={!form.getValues().consent || isPending} className="bg-primary hover:bg-primary/90">
                {isPending ? 'Submitting...' : 'Submit Survey'}
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

    

    

    



    