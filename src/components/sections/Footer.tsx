
"use client"

import React from 'react'

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-1 font-headline font-black text-xl tracking-tighter mb-2">
            <span className="text-primary">IMROJ</span>
            <span className="bg-accent text-accent-foreground px-1.5 py-0.5 rounded italic">VERSE</span>
          </div>
          <div className="space-y-1 text-center md:text-left">
            <p className="text-xs text-muted-foreground font-body italic">© {new Date().getFullYear()} Ivan Imroj. All rights reserved.</p>
            <p className="text-[10px] text-muted-foreground font-headline uppercase tracking-widest opacity-70">Developed by <span className="text-accent font-bold">MA Mahi</span></p>
          </div>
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
