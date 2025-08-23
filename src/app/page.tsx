
"use client";

import React, { useState, useTransition } from 'react';
import Image from 'next/image';
import { Leaf, Flame, HeartHandshake } from 'lucide-react';
import { SurveyForm } from '@/components/survey-form';
import { ProjectSuggestions } from '@/components/project-suggestions';
import type { SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const [suggestions, setSuggestions] = useState<SuggestRelevantProjectsOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSurveySubmit = (newSuggestions: SuggestRelevantProjectsOutput) => {
    startTransition(() => {
      setSuggestions(newSuggestions);
    });
  };

  const handleReset = () => {
    startTransition(() => {
      setSuggestions(null);
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-background green-stream-bg relative overflow-hidden">
       <div className="absolute inset-0 z-0 icon-bg"></div>

      <header className="w-full max-w-4xl text-center mb-12 z-10">
        <div className="relative inline-block group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-lg blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <Card className="relative bg-background/80 backdrop-blur-sm border-primary/20 shadow-2xl shadow-green-500/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-center gap-4">
                  <Leaf className="text-primary w-12 h-12" />
                  <h1 className="text-5xl md:text-6xl font-bold font-headline text-foreground">
                      CarbonEx Profiler
                  </h1>
                  <Flame className="text-primary w-12 h-12" />
                </div>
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
                                <strong>CarbonEx and Nicon Insurance, seeks to develop and validate a novel AI-driven credit financing model to accelerate clean energy access for low-income households in Nigeria.</strong>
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
                                <strong>CarbonEx and Nicon Insurance, seeks to develop and validate a novel AI-driven credit financing model to accelerate clean energy access for low-income households in Nigeria.</strong>
                            </p>
                        </CardContent>
                    </Card>
                </div>
                <SurveyForm onSurveyComplete={handleSurveySubmit} />
            </>
          )}
        </div>
        
        <div className="w-full max-w-3xl mt-8">
            <Card className="partnership-card relative overflow-hidden shadow-lg border">
                <CardHeader>
                    <div className="flex items-center gap-3 justify-center">
                        <HeartHandshake className="h-6 w-6 text-primary"/>
                        <CardTitle className="font-headline text-xl text-center text-primary-foreground">In Partnership With</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-around items-start gap-4 text-center">
                        <div className="flex flex-col items-center gap-2">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-12%20at%201.48.58%20AM.jpeg?alt=media&token=5b1112f0-0d3d-412c-ad93-6e6e8ffb97c9" alt="CarbonEx Logo" width={100} height={40} data-ai-hint="carbon company logo" className="object-contain" />
                            <p className="text-xs font-semibold text-primary-foreground">CarbonEx</p>
                        </div>
                         <div className="flex flex-col items-center gap-2">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/Screenshot%202025-08-23%2013.16.30.png?alt=media&token=4fccc0fb-3df9-4935-b96c-4da4a15615ed" alt="NICON Insurance Logo" width={100} height={40} data-ai-hint="insurance company logo" className="object-contain" />
                            <p className="text-xs font-semibold text-primary-foreground">NICON Insurance</p>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/carbonex-profiler.firebasestorage.app/o/WhatsApp%20Image%202025-08-23%20at%201.05.53%20PM.jpeg?alt=media&token=14788596-f2f8-4aea-b99a-e25a02b158fa" alt="eNetworksPay Microfinance Bank Logo" width={100} height={40} data-ai-hint="epos logo" className="object-contain" />
                            <p className="text-xs font-semibold text-primary-foreground">eNetworksPay</p>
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
        .green-stream-bg {
          background: 
            radial-gradient(ellipse 80% 50% at 50% -20%, hsl(var(--primary) / 0.9), transparent),
            linear-gradient(to bottom, hsl(var(--background)) 0%, hsl(var(--primary) / 0.5) 70%, hsl(var(--primary) / 0.6) 100%);
          background-attachment: fixed;
        }
        .loader {
          border-top-color: hsl(var(--primary));
          animation: spinner 1.5s linear infinite;
        }
        @keyframes spinner {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .icon-bg::before, .icon-bg::after {
            content: '';
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            border-radius: 50%;
            
        }

        .icon-bg::before {
            width: 400px;
            height: 400px;
            background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.2" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf"><path d="M11 20A7 7 0 0 1 4 13H2a9 9 0 0 0 9 9z"/><path d="M12 20c0-4.5 4-6.5 6-8.5s2.5-4 2.5-6S19 2 17 2s-2.5 1-4.5 4-6.5 8-6.5 12.5Z"/></svg>'),
                        url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.2" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-tree-pine"><path d="M12 22v-4"/><path d="M12 18h.01"/><path d="m15 11-3-3-3 3"/><path d="M12 14v-3"/><path d="M16 8.8c-2.4 1.5-5.6 1.5-8 0"/><path d="M15 5.5c-2.3.9-5.1.9-7.4 0"/></svg>');
            background-repeat: no-repeat;
            background-size: 60px 60px, 50px 50px;
            background-position: 10% 20%, 90% 80%;
            animation: rotate 60s linear infinite;
        }

        .icon-bg::after {
            width: 500px;
            height: 500px;
            background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.2" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sprout"><path d="M7 20h10"/><path d="M10 20c-.5-2.5-1.2-5-2-7-1.3-3.2-2.3-6.1-2.3-8.3 0-1.2.8-2.2 2-2.2.8 0 1.4.3 1.8.7.4.4.7.9.8 1.5.3 1.5 1.5 6 1.5 6s1.2-4.5 1.5-6c.1-.6.4-1.1.8-1.5.4-.4 1-.7 1.8-.7 1.2 0 2 .9 2 2.2 0 2.2-1 5.1-2.3 8.3-.8 2-1.5 4.5-2 7"/></svg>'),
                        url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.2" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-solar-panel"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="m18 20-4-4"/><path d="m6 12 4-4"/><path d="m12 12 4-4"/><path d="m18 12 4-4"/><path d="M6 20v-4h4"/><path d="M12 20v-4h4"/><path d="m6 12-4 4"/><path d="m12 6-4 4"/></svg>');
            background-repeat: no-repeat;
            background-size: 40px 40px, 70px 70px;
            background-position: 50% 10%, 20% 90%;
            animation: rotate-reverse 80s linear infinite;
        }

        .icon-bg {
            background-image: 
                url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13H2a9 9 0 0 0 9 9z"/><path d="M12 20c0-4.5 4-6.5 6-8.5s2.5-4 2.5-6S19 2 17 2s-2.5 1-4.5 4-6.5 8-6.5 12.5Z"/></svg>'),
                url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-4"/><path d="M12 18h.01"/><path d="m15 11-3-3-3 3"/><path d="M12 14v-3"/><path d="M16 8.8c-2.4 1.5-5.6 1.5-8 0"/><path d="M15 5.5c-2.3.9-5.1.9-7.4 0"/></svg>'),
                url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c-.5-2.5-1.2-5-2-7-1.3-3.2-2.3-6.1-2.3-8.3 0-1.2.8-2.2 2-2.2.8 0 1.4.3 1.8.7.4.4.7.9.8 1.5.3 1.5 1.5 6 1.5 6s1.2-4.5 1.5-6c.1-.6.4-1.1.8-1.5.4-.4 1-.7 1.8-.7 1.2 0 2 .9 2 2.2 0 2.2-1 5.1-2.3 8.3-.8 2-1.5 4.5-2 7"/></svg>'),
                url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" stroke-opacity="0.1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="m18 20-4-4"/><path d="m6 12 4-4"/><path d="m12 12 4-4"/><path d="m18 12 4-4"/><path d="M6 20v-4h4"/><path d="M12 20v-4h4"/><path d="m6 12-4 4"/><path d="m12 6-4 4"/></svg>');
            background-repeat: no-repeat;
            background-position: 2% 5%, 98% 8%, 5% 95%, 95% 92%;
        }
        
        @keyframes rotate {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes rotate-reverse {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(-360deg); }
        }
        .partnership-card {
            background-color: hsl(var(--primary) / 0.8);
            color: hsl(var(--primary-foreground));
        }
        .partnership-card::before, .partnership-card::after {
            content: '';
            position: absolute;
            left: -50%;
            top: -50%;
            width: 200%;
            height: 200%;
            background-repeat: no-repeat;
            animation: waves 15s linear infinite;
        }

        .partnership-card::before {
            background-image:
              radial-gradient(circle at 50% 50%, hsla(var(--primary-foreground), 0.1) 0%, hsla(var(--primary-foreground), 0) 50%);
            background-position: 0 0;
        }
        .partnership-card::after {
            background-image:
              radial-gradient(circle at 50% 50%, hsla(var(--primary-foreground), 0.08) 0%, hsla(var(--primary-foreground), 0) 40%);
            background-position: 100px 100px;
            animation-delay: -2.5s;
        }

        @keyframes waves {
            from { transform: translate(0, 0); }
            to { transform: translate(-25%, -25%); }
        }

      `}</style>
    </div>
  );
}
