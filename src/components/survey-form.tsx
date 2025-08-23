
"use client";

import React, { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type FieldValues } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, User, MapPin, Users, Flame, Sparkles, Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getProjectSuggestions } from '@/app/actions';
import { formSchema, type SurveyFormData } from '@/lib/schema';
import type { SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';

const steps = [
  { id: 'Step 1', name: 'Personal Details', fields: ['name', 'location'], icon: <User className="h-6 w-6" /> },
  { id: 'Step 2', name: 'Household Info', fields: ['familySize', 'currentFuel'], icon: <Users className="h-6 w-6" /> },
  { id: 'Step 3', name: 'Green Interests', fields: ['interestLevel'], icon: <Sparkles className="h-6 w-6" /> },
  { id: 'Step 4', name: 'Consent & Submit', fields: ['consent'], icon: <Check className="h-6 w-6" /> },
];

const totalSteps = steps.length;

type SurveyFormProps = {
  onSurveyComplete: (suggestions: SuggestRelevantProjectsOutput) => void;
};

export function SurveyForm({ onSurveyComplete }: SurveyFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<SurveyFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      location: '',
      familySize: 1,
      currentFuel: 'Wood',
      interestLevel: 'Medium',
      consent: false,
    },
  });

  const { trigger, getValues } = form;

  const handleNext = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields as (keyof SurveyFormData)[], { shouldFocus: true });

    if (!output) return;

    if (currentStep < totalSteps - 1) {
      setCurrentStep((step) => step + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    }
  };

  const onSubmit = (data: SurveyFormData) => {
    startTransition(async () => {
      const result = await getProjectSuggestions(data);
      if (result.success && result.data) {
        toast({
          title: "Profile Submitted!",
          description: "We've found some projects for you.",
        });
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

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <Card className="w-full shadow-2xl border-border/60 bg-card/80 backdrop-blur-sm transition-all duration-500 ease-in-out">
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
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                    <div className="space-y-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl><Input placeholder="Jane Doe" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="location" render={({ field }) => (
                            <FormItem>
                                <FormLabel>City or Region</FormLabel>
                                <FormControl><Input placeholder="e.g., Nairobi, Kenya" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                )}
                {currentStep === 1 && (
                    <div className="space-y-4">
                        <FormField control={form.control} name="familySize" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Household Size (number of people)</FormLabel>
                                <FormControl><Input type="number" min="1" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="currentFuel" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Primary Cooking Fuel</FormLabel>
                                <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-2 gap-4">
                                    {(['Wood', 'Kerosene', 'Gas', 'Electricity', 'Other'] as const).map(fuel => (
                                        <FormItem key={fuel} className="flex items-center space-x-3 space-y-0">
                                            <FormControl><RadioGroupItem value={fuel} /></FormControl>
                                            <FormLabel className="font-normal">{fuel}</FormLabel>
                                        </FormItem>
                                    ))}
                                </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                )}
                {currentStep === 2 && (
                    <FormField control={form.control} name="interestLevel" render={({ field }) => (
                        <FormItem>
                            <FormLabel>How interested are you in participating in green projects?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select your interest level" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="Low">Low</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                )}
                {currentStep === 3 && (
                     <FormField control={form.control} name="consent" render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Data Consent</FormLabel>
                                <p className="text-sm text-muted-foreground">
                                I consent to my data being processed for project matching and shared with potential investors.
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
            <Button type="button" variant="outline" onClick={handlePrevious} disabled={currentStep === 0 || isPending}>
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            {currentStep < totalSteps - 1 ? (
              <Button type="button" onClick={handleNext} disabled={isPending} className="bg-accent text-accent-foreground hover:bg-accent/90">
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={isPending} className="bg-primary hover:bg-primary/90">
                {isPending ? 'Submitting...' : 'Find My Projects'}
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
