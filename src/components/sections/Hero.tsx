
"use client"

import React from 'react'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, GraduationCap } from 'lucide-react'

export function Hero() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-hero');

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 space-y-6 animate-fade-in-up">
            <div className="space-y-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-3 py-1">
                Student at Dhaka University
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-headline font-extrabold leading-[1.1] tracking-tight">
                Ivan <span className="text-primary italic">Imroj</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground font-body max-w-2xl leading-relaxed">
                Information Science & Library Management major with a deep interest in 
                <span className="text-accent font-semibold italic"> Psychology</span> and 
                <span className="text-accent font-semibold italic"> Cricket Analysis</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 bg-card border px-4 py-2 rounded-full">
                <GraduationCap className="w-5 h-5 text-accent" />
                <span className="text-sm font-headline">DU B Unit 2025</span>
              </div>
              <div className="flex items-center gap-2 bg-card border px-4 py-2 rounded-full">
                <span className="text-accent">●</span>
                <span className="text-sm font-headline">English Tutor at TTH</span>
              </div>
            </div>

            <div className="pt-8">
              <button className="group flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-headline font-bold text-lg hover:bg-primary/90 transition-all">
                Explore My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="flex-1 relative animate-fade-in-up [animation-delay:200ms]">
            <div className="relative w-[300px] h-[400px] lg:w-[450px] lg:h-[600px] rounded-3xl overflow-hidden border-4 border-card shadow-2xl">
              {profileImage?.imageUrl && (
                <Image 
                  src={profileImage.imageUrl} 
                  alt={profileImage.description || 'Profile Photo'} 
                  fill
                  className="object-cover"
                  data-ai-hint={profileImage.imageHint}
                />
              )}
            </div>
            {/* Decorative elements */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
            <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
