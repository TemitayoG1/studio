
"use client";

import React, { useState, useTransition } from 'react';
import Image from 'next/image';
import { HeartHandshake } from 'lucide-react';
import { SurveyForm } from '@/components/survey-form';
import { ProjectSuggestions } from '@/components/project-suggestions';
import type { SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getProjectSuggestions } from './actions';
import { type SurveyFormData } from '@/lib/schema';
import { useToast } from '@/hooks/use-toast';


export default function Home() {
  const [suggestions, setSuggestions] = useState<SuggestRelevantProjectsOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSurveySubmit = (data: SurveyFormData) => {
    startTransition(async () => {
      const result = await getProjectSuggestions(data);
      if (result.success && result.data) {
        setSuggestions(result.data);
      } else {
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: result.error || "An unknown error occurred.",
        });
      }
    });
  };

  const handleReset = () => {
    startTransition(() => {
      setSuggestions(null);
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-background relative overflow-hidden">
       <div className="absolute inset-0 z-0"></div>

      <header className="w-full max-w-4xl text-center mb-12 z-10 p-4 sm:p-0">
        <div className="relative inline-block group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-lg blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <Card className="relative bg-black border-primary/20 shadow-2xl shadow-green-500/10">
              <CardContent className="p-6 flex justify-center items-center">
                <Image 
                    src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-12%20at%201.48.58%20AM.jpeg?alt=media&token=5b1112f0-0d3d-412c-ad93-6e6e8ffb97c9" 
                    alt="CarbonEx Logo" 
                    width={200} 
                    height={200} 
                    data-ai-hint="carbon company logo" 
                    className="object-contain h-24 w-auto"
                />
              </CardContent>
            </Card>
        </div>
      </header>

      <main className="w-full flex-grow flex flex-col items-center justify-start z-10">
        <div className="w-full max-w-3xl">
          {isPending ? (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-2xl border">
              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
              <h2 className="text-xl font-semibold text-foreground">Analyzing your profile...</h2>
              <p className="text-muted-foreground">Our AI is finding the best projects for you.</p>
            </div>
          ) : suggestions ? (
             <>
                <div className="relative group mb-8">
                     <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                    <Card className="relative bg-card/80 backdrop-blur-sm shadow-lg border">
                        <CardHeader>
                            <CardTitle className="text-3xl font-bold font-headline text-center text-foreground">Clean Cookstove Adoption Survey</CardTitle>
                        </CardHeader>
                        <CardContent className="text-base text-muted-foreground text-left space-y-2">
                            <p>
                                <strong>In Nigeria, more than 92% of the population still relies on biomass fuels such as firewood and charcoal as energy sources for daily cooking.</strong> This dependence has devastating health, environmental, and social consequences. The World Health Organization estimates that household air pollution from solid fuel use contributes to over 3.2 million deaths per year across Africa.
                            </p>
                            <p>
                               Beyond the health burdens, the socioeconomic impact disproportionately affects women and girls, who lose an estimated 1.6 million person-years annually to the labour-intensive task of fuel collection. This perpetuates cycles of poverty, limits educational opportunities, and curtails women’s participation in income-generating activities.
                            </p>
                            <p>
                                While clean cooking solutions (e.g., clean stoves, LPG, and solar alternatives) have been introduced, they often fail to scale sustainably. <strong>The two primary barriers are:</strong>
                            </p>
                            <ol className="list-decimal list-inside space-y-1 pl-4">
                                <li><strong>Lack of financial inclusion</strong> – low-income households cannot afford upfront costs without access to credit.</li>
                                <li><strong>Absence of verifiable usage and repayment data</strong> – this prevents solutions from unlocking carbon finance and long-term investment.</li>
                            </ol>
                            <p>
                                Current financing schemes are either too rigid, too risky, or too disconnected from real household dynamics, resulting in limited adoption. This creates an urgent need for innovative credit mechanisms, grounded in AI-driven risk assessment, that can balance social impact with financial sustainability.
                            </p>
                            <p>
                                <strong>CarbonEx, NICON Insurance, and eNetworksPay Microfinance Bank, seek to develop and validate a novel AI-driven credit financing model to accelerate clean energy access for low-income households in Nigeria.</strong>
                            </p>
                        </CardContent>
                    </Card>
                </div>
                <ProjectSuggestions suggestions={suggestions} onReset={handleReset} />
             </>
          ) : (
            <>
                <div className="relative group mb-8">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                    <Card className="relative bg-card/80 backdrop-blur-sm shadow-lg border">
                        <CardHeader>
                            <CardTitle className="text-3xl font-bold font-headline text-center text-foreground">Clean Cookstove Adoption Survey</CardTitle>
                        </CardHeader>
                        <CardContent className="text-base text-muted-foreground text-left space-y-2">
                             <p>
                                <strong>In Nigeria, more than 92% of the population still relies on biomass fuels such as firewood and charcoal as energy sources for daily cooking.</strong> This dependence has devastating health, environmental, and social consequences. The World Health Organization estimates that household air pollution from solid fuel use contributes to over 3.2 million deaths per year across Africa.
                            </p>
                            <p>
                               Beyond the health burdens, the socioeconomic impact disproportionately affects women and girls, who lose an estimated 1.6 million person-years annually to the labour-intensive task of fuel collection. This perpetuates cycles of poverty, limits educational opportunities, and curtails women’s participation in income-generating activities.
                            </p>
                            <p>
                                While clean cooking solutions (e.g., clean stoves, LPG, and solar alternatives) have been introduced, they often fail to scale sustainably. <strong>The two primary barriers are:</strong>
                            </p>
                            <ol className="list-decimal list-inside space-y-1 pl-4">
                                <li><strong>Lack of financial inclusion</strong> – low-income households cannot afford upfront costs without access to credit.</li>
                                <li><strong>Absence of verifiable usage and repayment data</strong> – this prevents solutions from unlocking carbon finance and long-term investment.</li>
                            </ol>
                            <p>
                                Current financing schemes are either too rigid, too risky, or too disconnected from real household dynamics, resulting in limited adoption. This creates an urgent need for innovative credit mechanisms, grounded in AI-driven risk assessment, that can balance social impact with financial sustainability.
                            </p>
                            <p>
                                <strong>CarbonEx, NICON Insurance, and eNetworksPay Microfinance Bank, seek to develop and validate a novel AI-driven credit financing model to accelerate clean energy access for low-income households in Nigeria.</strong>
                            </p>
                        </CardContent>
                    </Card>
                </div>
                <SurveyForm isSubmitting={isPending} onSurveySubmit={handleSurveySubmit} />
            </>
          )}
        </div>
        
        <div className="w-full max-w-4xl mt-8">
            <Card className="partnership-card relative overflow-hidden shadow-lg border bg-white">
                <CardHeader className="p-2">
                    <div className="flex items-center gap-2 justify-center">
                        <HeartHandshake className="h-5 w-5 text-primary"/>
                        <CardTitle className="font-headline text-lg text-center text-zinc-900">In Partnership With</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-3">
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-2 sm:gap-x-6 gap-y-4 place-items-center text-center">
                         <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/Screenshot%202025-08-23%2013.16.30.png?alt=media&token=4fccc0fb-3df9-4935-b96c-4da4a15615ed" alt="NICON Insurance Logo" width={48} height={20} data-ai-hint="insurance company logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">NICON Insurance</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-23%20at%201.05.53%20PM.jpeg?alt=media&token=14788596-f2f8-4aea-b99a-e25a02b158fa" alt="eNetworksPay Microfinance Bank Logo" width={48} height={20} data-ai-hint="epos logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">eNetworksPay</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%204.30.52%20PM.jpeg?alt=media&token=361e2c78-3642-428d-a538-9bab4e00d44a" alt="AUSTInspire Hub Logo" width={48} height={20} data-ai-hint="hub logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">AUSTInspire Hub</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%204.23.47%20PM.jpeg?alt=media&token=127869f0-9161-47fe-8a19-375729479b05" alt="NBBTF Logo" width={48} height={20} data-ai-hint="organization logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">NBBTF</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%204.21.05%20PM.jpeg?alt=media&token=649b88ab-e21c-48b8-a208-feb58a9986d1" alt="Abuja Enterprise Agency Logo" width={48} height={20} data-ai-hint="agency logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">Abuja Enterprise Agency</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%204.13.41%20PM.jpeg?alt=media&token=bba2e33b-9e10-4150-89fd-4dd96ed6b534" alt="GS_MECD Methodology Logo" width={48} height={20} data-ai-hint="methodology logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">GS_MECD Methodology</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%204.09.59%20PM.jpeg?alt=media&token=b4f3aaea-fe29-4874-a7d4-e678f04d52b2" alt="ACCI Logo" width={48} height={20} data-ai-hint="chamber of commerce logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">Sustainability Unit</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%203.59.15%20PM.jpeg?alt=media&token=e592f9d1-7969-4c06-aa3a-18c2c2a2da82" alt="Global Sustainable Futures Logo" width={48} height={20} data-ai-hint="sustainability logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">GSFN</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%203.59.15%20PM%20(1).jpeg?alt=media&token=8c1b71da-df99-4003-a1aa-342b9131fed9" alt="Hutzpa Logo" width={48} height={20} data-ai-hint="company logo" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">Hutzpa</p>
                        </div>
                         <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%206.41.20%20PM.jpeg?alt=media&token=ee57962f-5b62-48de-b05f-333c86a99f20" alt="Financial Center for Sustainability Logo" width={48} height={20} data-ai-hint="finance center" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">Financial Center for Sustainability</p>
                        </div>
                         <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%206.42.33%20PM.jpeg?alt=media&token=c63ce0a2-85bf-42b6-8f6d-7d3fbca5e677" alt="Nigeria Climate Innovation Centre Logo" width={48} height={20} data-ai-hint="climate innovation" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">NCIC</p>
                        </div>
                         <div className="flex flex-col items-center gap-1">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-24%20at%206.47.44%20PM.jpeg?alt=media&token=31758a15-ce4c-4396-8566-63744e26e35b" alt="Office for Nigerian Digital Innovation Logo" width={48} height={20} data-ai-hint="digital innovation" className="object-contain h-5 w-auto sm:h-5" />
                            <p className="text-xs font-semibold text-zinc-900">ONDI</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </main>
      <style jsx>{`
        @keyframes tilt {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(1deg);
          }
        }
        .animate-tilt {
          animation: tilt 10s infinite linear;
        }
        .loader {
          border-top-color: hsl(var(--primary));
          animation: spinner 1.5s linear infinite;
        }
        @keyframes spinner {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
