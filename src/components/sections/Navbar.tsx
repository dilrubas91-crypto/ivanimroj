
"use client"

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-headline font-bold text-xl tracking-tighter text-primary">
          IMROJ<span className="text-accent">VERSE</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#timeline" className="hover:text-primary transition-colors">Timeline</Link>
          <Link href="#bento" className="hover:text-primary transition-colors">Portfolio</Link>
          <Link href="#roadmap" className="hover:text-primary transition-colors">Roadmap</Link>
        </div>

        <Button className="font-headline font-semibold">
          Get in Touch
        </Button>
      </div>
    </nav>
  )
}
