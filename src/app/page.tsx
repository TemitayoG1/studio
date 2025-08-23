"use client";

import React, { useState, useTransition } from 'react';
import { Leaf, Flame } from 'lucide-react';
import { SurveyForm } from '@/components/survey-form';
import { ProjectSuggestions } from '@/components/project-suggestions';
import type { SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';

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
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-background pattern-bg">
      <header className="w-full max-w-2xl text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-2">
          <Flame className="text-primary w-10 h-10" />
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            LPG Cookstove Adoption Survey
          </h1>
          <Leaf className="text-primary w-10 h-10" />
        </div>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          This project pioneers a replicable, data-driven model to enhance financial inclusion and accelerate clean energy access for low-income households in Nigeria, aiming to reduce climate emissions and improve health outcomes.
        </p>
      </header>
      <main className="w-full flex-grow flex items-start justify-center">
        <div className="w-full max-w-2xl">
          {isPending ? (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-2xl border">
              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
              <h2 className="text-xl font-semibold text-foreground">Analyzing your profile...</h2>
              <p className="text-muted-foreground">Our AI is finding the best projects for you.</p>
            </div>
          ) : suggestions ? (
            <ProjectSuggestions suggestions={suggestions} onReset={handleReset} />
          ) : (
            <SurveyForm onSurveyComplete={handleSurveySubmit} />
          )}
        </div>
      </main>
      <style jsx>{`
        .pattern-bg {
          background-image: radial-gradient(hsl(var(--primary) / 0.05)) 1px, transparent 1px);
          background-size: 16px 16px;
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
