
"use client"

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Lock, Unlock, Heart, ShieldAlert, Zap, Ghost } from 'lucide-react'

const SECRET_DATA = [
  { year: '2026', title: 'Afra Anam Khanam', detail: 'Future Prospect - Dhaka University', category: 'Primary' },
  { year: '2025', title: 'Nobody', detail: 'A quiet year of reflection', category: 'Primary' },
  { year: '2024', title: 'Nova Khan', detail: 'Main Frame - BAF Shaheen College', category: 'Primary' },
  { year: '2023', title: 'Samira Khansur + Marzia Munni', detail: 'Main Frame - BAF Shaheen College (Marzia)', category: 'Primary' },
  { year: '2022', title: 'Samira Khansur', detail: 'Main Frame - Shere Bangla Nagar Govt Girls High School', category: 'Primary' },
  { year: '2021', title: 'Nowrin Islam Nondini', detail: 'Main Frame - Shere Bangla Nagar Govt Girls High School', category: 'Primary' },
  { year: '2020', title: 'Bushra Jahan Prova', detail: 'Main Frame - Shere Bangla Nagar Govt Girls High School', category: 'Primary' },
  { year: '2019', title: 'Sumiya Akter Shima', detail: 'Main Frame - Shere Bangla Nagar Govt Girls High School', category: 'Primary' },
  { year: 'Off-Time', title: 'Nushrat Subnim', detail: 'Off-time Connection (Transient but ever-present)', category: 'Off-Time' },
  { year: 'Off-Time', title: 'Sumaiya Akter Sreya', detail: 'Off-time Connection (Transient but ever-present)', category: 'Off-Time' },
  { year: 'Off-Time', title: 'Purnima Sarker Promi', detail: 'Off-time Connection - Shere Bangla Nagar Govt Girls High School', category: 'Off-Time' },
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

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

              <div className="space-y-12">
                {SECRET_DATA.map((item, index) => (
                  <div 
                    key={index} 
                    className={`relative flex items-center justify-center md:justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:block w-5 h-5 rounded-full bg-accent border-4 border-background absolute left-1/2 -translate-x-1/2 z-10" />
                    
                    <Card className="w-full md:w-[45%] p-6 hover:border-accent transition-colors group border-l-4 border-l-accent">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-accent font-headline font-black tracking-tighter text-2xl">{item.year}</span>
                        </div>
                        <span className="text-[10px] uppercase tracking-widest bg-muted px-2 py-0.5 rounded text-muted-foreground">{item.category}</span>
                      </div>
                      
                      <div className="flex gap-4">
                        <div className="p-3 bg-accent/10 rounded-full group-hover:bg-accent group-hover:text-accent-foreground transition-all shrink-0 h-fit">
                          {item.category === 'Primary' ? <Heart className="w-5 h-5" /> : <Ghost className="w-5 h-5" />}
                        </div>
                        <div>
                          <h3 className="text-xl font-headline font-bold text-foreground mb-1">{item.title}</h3>
                          <p className="text-muted-foreground font-body italic text-sm leading-relaxed">{item.detail}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 text-center">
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
