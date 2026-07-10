
"use client"

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-1 font-headline font-black text-2xl tracking-tighter transition-all hover:scale-[1.02]">
          <span className="text-primary group-hover:text-foreground transition-colors">IMROJ</span>
          <span className="bg-accent text-accent-foreground px-2 py-0.5 rounded-md italic shadow-sm">VERSE</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#timeline" className="text-muted-foreground hover:text-primary transition-colors">Timeline</Link>
          <Link href="#bento" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</Link>
          <Link href="#roadmap" className="text-muted-foreground hover:text-primary transition-colors">Roadmap</Link>
          <Link href="#secret" className="text-muted-foreground hover:text-primary transition-colors">Vault</Link>
        </div>

        <Button className="font-headline font-semibold rounded-full px-6">
          Get in Touch
        </Button>
      </div>
    </nav>
  )
}
