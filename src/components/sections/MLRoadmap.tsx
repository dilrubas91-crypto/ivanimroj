
"use client"

import React from 'react'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Target, Zap, Building2, Cpu } from 'lucide-react'

export function MLRoadmap() {
  return (
    <section id="roadmap" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">ML Career Roadmap</h2>
          <p className="text-muted-foreground font-body italic text-lg">
            My strategic journey toward becoming a Machine Learning expert at Google or Amazon.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="p-8 space-y-4 border-l-4 border-l-primary">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold">Phase 1: Foundations</h3>
            </div>
            <p className="text-muted-foreground font-body italic">Advanced Spreadsheet Data Analysis, Mathematics for ML, and Python basics.</p>
            <div className="pt-2">
              <div className="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span>65%</span>
              </div>
              <Progress value={65} className="h-1" />
            </div>
          </Card>

          <Card className="p-8 space-y-4 border-l-4 border-l-accent">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-headline font-bold">Phase 2: Deep Learning</h3>
            </div>
            <p className="text-muted-foreground font-body italic">Neural Networks, Computer Vision, and Natural Language Processing projects.</p>
            <div className="pt-2">
              <div className="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span>20%</span>
              </div>
              <Progress value={20} className="h-1" />
            </div>
          </Card>

          <Card className="p-8 space-y-4 border-l-4 border-l-muted">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-muted/50 rounded-lg">
                <Building2 className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-headline font-bold">The Big Goal</h3>
            </div>
            <p className="text-muted-foreground font-body italic">Machine Learning Engineer at Google or Amazon & Founding a Tech Business.</p>
            <div className="flex items-center gap-2 pt-4">
              <div className="p-1 bg-primary rounded">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-headline font-bold">Future Sight: 2028</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
