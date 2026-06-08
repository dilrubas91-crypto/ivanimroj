"use client"

import React from 'react'
import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { 
  Trophy, Brain, PenTool, Video, BarChart3, 
  FileText, Presentation, FileSpreadsheet,
  Mic, Code, Star
} from 'lucide-react'

export function BentoGrid() {
  const images = {
    cricket: PlaceHolderImages.find(i => i.id === 'cricket-analysis'),
    design: PlaceHolderImages.find(i => i.id === 'design-portfolio'),
    video: PlaceHolderImages.find(i => i.id === 'video-editing'),
    poetry: PlaceHolderImages.find(i => i.id === 'poetry-writing'),
  }

  return (
    <section id="bento" className="py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-headline font-bold">The Creative & Technical Verse</h2>
          <p className="text-muted-foreground font-body italic mt-2">A bento-box view of my multifaceted skillset.</p>
        </div>

        <div className="bento-grid">
          {/* Cricket & Psychology */}
          <Card className="col-span-1 lg:col-span-2 row-span-2 overflow-hidden group">
            <div className="relative h-full flex flex-col">
              <div className="h-48 relative overflow-hidden">
                {images.cricket?.imageUrl && (
                  <Image 
                    src={images.cricket.imageUrl} 
                    alt="Cricket Analysis" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    data-ai-hint="cricket stadium"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex gap-2 mb-3">
                    <Trophy className="w-5 h-5 text-accent" />
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-2xl font-headline font-bold mb-2">Cricket & Psychology</h3>
                  <p className="text-muted-foreground font-body italic">
                    Deep-dive match analysis and psychological observations. 
                    I use spreadsheet data to track player performance and mental state correlations.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="bg-accent/10 text-accent text-xs px-2 py-1 rounded">Strategy</span>
                  <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">Data Visualization</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Multimedia Design */}
          <Card className="col-span-1 lg:col-span-2 p-6 flex flex-col justify-between group hover:border-accent transition-colors">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-accent/10 rounded-xl">
                <PenTool className="w-6 h-6 text-accent" />
              </div>
              <BadgeSection labels={['Canva', 'Illustrator']} />
            </div>
            <div>
              <h3 className="text-xl font-headline font-bold mb-2">Graphic Design</h3>
              <p className="text-sm text-muted-foreground font-body italic">
                Crafting visual stories using industry-standard design tools.
              </p>
            </div>
          </Card>

          {/* Video Editing */}
          <Card className="col-span-1 lg:col-span-2 p-6 flex flex-col justify-between group hover:border-primary transition-colors">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <BadgeSection labels={['Premiere Pro', 'CapCut']} />
            </div>
            <div>
              <h3 className="text-xl font-headline font-bold mb-2">Cinematic Editing</h3>
              <p className="text-sm text-muted-foreground font-body italic">
                Bringing narratives to life through dynamic motion and precise cuts.
              </p>
            </div>
          </Card>

          {/* Technical Dashboard */}
          <Card className="col-span-1 lg:col-span-2 lg:row-span-1 p-6 bg-primary/5 border-primary/20">
            <h3 className="text-xl font-headline font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Technical Proficiency
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <SkillItem icon={<FileSpreadsheet className="w-4 h-4" />} label="Excel Expert" />
              <SkillItem icon={<FileText className="w-4 h-4" />} label="Word Master" />
              <SkillItem icon={<Presentation className="w-4 h-4" />} label="PowerPoint" />
              <SkillItem icon={<Code className="w-4 h-4" />} label="Data Analysis" />
            </div>
          </Card>

          {/* Public Speaking & Creative Writing */}
          <Card className="col-span-1 lg:col-span-2 p-6 flex flex-col justify-between relative overflow-hidden group">
             <div className="relative z-10">
                <div className="flex gap-4 mb-4">
                  <Mic className="w-6 h-6 text-accent" />
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-headline font-bold mb-2">Poetry & Public Speaking</h3>
                <p className="text-muted-foreground font-body italic leading-relaxed">
                  Confident on stage, emotional on paper. Writing original poems and engaging audiences with persuasive narratives.
                </p>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
          </Card>
        </div>
      </div>
    </section>
  )
}

function BadgeSection({ labels }: { labels: string[] }) {
  return (
    <div className="flex gap-1">
      {labels.map(l => (
        <span key={l} className="text-[10px] bg-secondary border px-1.5 py-0.5 rounded text-muted-foreground">
          {l}
        </span>
      ))}
    </div>
  )
}

function SkillItem({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-background/50 border border-white/5">
      <div className="text-primary">{icon}</div>
      <span className="text-xs font-headline font-semibold">{label}</span>
    </div>
  )
}
