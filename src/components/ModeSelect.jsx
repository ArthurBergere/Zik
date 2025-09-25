import React from 'react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils" 
export default function ModeSelect({ mode, setMode }) {
  return (
    <div className="flex gap-2 justify-center">
      <Button
        onClick={() => setMode('solfege')}
        variant="ghost"
        className={cn(
          "text-black border border-black/20 hover:bg-black/5 transition-all duration-200",
          mode === 'solfege' && "bg-black text-white hover:bg-black/90"
        )}
      >
        Solfège
      </Button>
      <Button
        onClick={() => setMode('piano')}
        variant="ghost"
        className={cn(
          "text-black border border-black/20 hover:bg-black/5 transition-all duration-200",
          mode === 'piano' && "bg-black text-white hover:bg-black/90"
        )}
      >
        Piano
      </Button>
    </div>
  )
}
