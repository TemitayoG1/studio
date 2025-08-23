
"use client";

import React, { useState, useTransition } from 'react';
import { Leaf, Flame } from 'lucide-react';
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
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-background green-stream-bg">
      <header className="w-full max-w-4xl text-center mb-12">
        <div className="relative inline-block">
          <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-lime-600 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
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

      <main className="w-full flex-grow flex items-start justify-center">
        <div className="w-full max-w-3xl">
          {isPending ? (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-2xl border">
              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
              <h2 className="text-xl font-semibold text-foreground">Analyzing your profile...</h2>
              <p className="text-muted-foreground">Our AI is finding the best projects for you.</p>
            </div>
          ) : suggestions ? (
             <>
                <Card className="mb-8 bg-card/80 backdrop-blur-sm shadow-lg border">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold font-headline text-center text-foreground">LPG Cookstove Adoption Survey</CardTitle>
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
                <ProjectSuggestions suggestions={suggestions} onReset={handleReset} />
             </>
          ) : (
            <>
                <Card className="mb-8 bg-card/80 backdrop-blur-sm shadow-lg border">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold font-headline text-center text-foreground">LPG Cookstove Adoption Survey</CardTitle>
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
                <SurveyForm onSurveyComplete={handleSurveySubmit} />
            </>
          )}
        </div>
      </main>
      <style jsx>{`
        .green-stream-bg {
          background: 
            radial-gradient(ellipse 80% 50% at 50% -20%, hsl(var(--primary) / 0.3), transparent),
            linear-gradient(to bottom, hsl(var(--background)) 0%, hsl(var(--primary) / 0.1) 70%, hsl(var(--primary) / 0.2) 100%);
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
      `}</style>
    </div>
  );
}
