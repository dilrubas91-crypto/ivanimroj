
"use client"

import React from 'react'

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="font-headline font-bold text-lg tracking-tighter">
            IMROJ<span className="text-accent">VERSE</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1 font-body">© {new Date().getFullYear()} Ivan Imroj. All rights reserved.</p>
        </div>
        
        <div className="flex gap-8 text-sm text-muted-foreground font-body">
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
