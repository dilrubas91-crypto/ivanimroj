
"use client"

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Lock, Unlock, Heart, ShieldAlert, Calendar } from 'lucide-react'

const SECRET_DATA = [
  { year: '2020', title: 'Chapter 1: The First Melody', detail: 'A shared love for classical poetry and evening walks.', category: 'Private' },
  { year: '2022', title: 'Chapter 2: The Architect', detail: 'Connecting through design and big dreams for the future.', category: 'Private' },
  { year: '2024', title: 'Chapter 3: Current Verse', detail: 'The one who understands the silence between the words.', category: 'Private' },
]

export function SecretTimeline() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'admin@gmail.com' && password === '87654321') {
      setIsLoggedIn(true)
      setError('')
    } else {
      setError('Invalid credentials. Unauthorized access restricted.')
    }
  }

  return (
    <section id="secret" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-headline uppercase tracking-widest">
            <Lock className="w-3 h-3" />
            Top Secret
          </div>
          <h2 className="text-4xl font-headline font-bold">The Private Chronicles</h2>
          <p className="text-muted-foreground font-body italic text-lg">
            A secured section containing personal milestones. Access is restricted to authorized eyes only.
          </p>
        </div>

        {!isLoggedIn ? (
          <Card className="max-w-md mx-auto p-8 border-primary/20 bg-card/50 backdrop-blur-sm shadow-2xl relative group">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 p-4 bg-primary rounded-2xl shadow-xl group-hover:scale-110 transition-transform">
              <ShieldAlert className="w-8 h-8 text-primary-foreground" />
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-headline font-semibold text-muted-foreground">Admin Email</label>
                <Input 
                  type="email" 
                  placeholder="admin@gmail.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background/50 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-headline font-semibold text-muted-foreground">Access Key</label>
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-background/50 border-white/10"
                />
              </div>
              
              {error && (
                <p className="text-xs text-primary font-body italic text-center animate-pulse">{error}</p>
              )}

              <Button type="submit" className="w-full font-headline font-bold py-6 rounded-xl hover:scale-[1.02] transition-transform">
                Unlock Chronicles
              </Button>
            </form>
          </Card>
        ) : (
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/30" />
              <Unlock className="w-8 h-8 text-accent animate-bounce" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/30" />
            </div>

            <div className="grid gap-6">
              {SECRET_DATA.map((item, index) => (
                <Card key={index} className="p-6 border-l-4 border-l-accent hover:border-accent transition-colors group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-accent/10 rounded-full group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                        <Heart className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-accent font-headline font-black tracking-tighter text-xl">{item.year}</span>
                          <span className="text-[10px] uppercase tracking-widest bg-muted px-2 py-0.5 rounded text-muted-foreground">{item.category}</span>
                        </div>
                        <h3 className="text-xl font-headline font-bold text-foreground">{item.title}</h3>
                        <p className="text-muted-foreground font-body mt-2 italic text-sm">{item.detail}</p>
                      </div>
                    </div>
                    <div className="hidden md:block">
                       <Calendar className="w-12 h-12 text-white/5" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button 
                variant="ghost" 
                onClick={() => setIsLoggedIn(false)}
                className="text-muted-foreground hover:text-primary font-headline"
              >
                Log Out & Lock Vault
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
