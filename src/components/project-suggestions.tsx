
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Lightbulb, RefreshCw, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import type { SuggestRelevantProjectsOutput } from '@/ai/flows/suggest-relevant-projects';

type ProjectSuggestionsProps = {
  suggestions: SuggestRelevantProjectsOutput;
  onReset: () => void;
};

export function ProjectSuggestions({ suggestions, onReset }: ProjectSuggestionsProps) {
    // A simple parser to extract project titles and descriptions
    const parsedProjects = suggestions.suggestedProjects.split(/\d\.\s/).filter(p => p.trim() !== '').map(p => {
        const [title, ...descriptionParts] = p.split(/:\s/);
        return {
            title: title.trim(),
            description: descriptionParts.join(': ').trim()
        }
    });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full shadow-2xl border-border/60 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Sprout className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-3xl">Your Recommended Projects</CardTitle>
              <CardDescription>Based on your profile, here are some projects you might like.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {parsedProjects.map((project, index) => (
                <div key={index} className="border-l-4 border-primary pl-4 py-2 bg-secondary/30 rounded-r-md">
                    <h3 className="font-semibold text-lg text-foreground">{project.title}</h3>
                    <p className="text-muted-foreground">{project.description}</p>
                </div>
            ))}
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <div className="flex items-center gap-2 font-semibold">
                    <Lightbulb className="h-5 w-5 text-primary"/>
                    Why these suggestions?
                </div>
              </AccordionTrigger>
              <AccordionContent className="prose prose-sm dark:prose-invert text-muted-foreground">
                {suggestions.reasoning.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
        <CardFooter>
          <Button onClick={onReset} variant="outline" className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" /> Start Over
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
