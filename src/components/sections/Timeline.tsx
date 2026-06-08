
"use client"

import React from 'react'
import { Card } from '@/components/ui/card'

const milestones = [
  { year: '2016', title: 'PEC', detail: 'Completed Primary Education Certificate', category: 'Academic' },
  { year: '2019', title: 'JSC', detail: 'Completed Junior School Certificate', category: 'Academic' },
  { year: '2022', title: 'SSC', detail: 'Secondary School Certificate (Science)', category: 'Academic' },
  { year: '2023', title: 'TTH', detail: 'English Tutor at Technique Teaching Home', category: 'Career' },
  { year: '2024', title: 'HSC', detail: 'Higher Secondary Certificate (Arts)', category: 'Academic' },
  { year: '2025', title: 'Dhaka University', detail: 'Information Science & Library Management (B Unit)', category: 'Academic' },
]

export function Timeline() {
  return (
    <section id="timeline" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl font-headline font-bold">Academic & Career Journey</h2>
          <p className="text-muted-foreground font-body italic text-lg">
            A visual timeline of growth from early education to the halls of Dhaka University.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {milestones.map((item, index) => (
              <div key={index} className={`relative flex items-center justify-center md:justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="hidden md:block w-5 h-5 rounded-full bg-accent border-4 border-background absolute left-1/2 -translate-x-1/2 z-10" />
                
                <Card className="w-full md:w-[45%] p-6 hover:border-primary transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-accent font-headline font-bold text-lg">{item.year}</span>
                    <span className="text-[10px] uppercase tracking-widest bg-muted px-2 py-0.5 rounded text-muted-foreground">{item.category}</span>
                  </div>
                  <h3 className="text-xl font-headline font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground font-body mt-2 leading-relaxed italic">{item.detail}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
