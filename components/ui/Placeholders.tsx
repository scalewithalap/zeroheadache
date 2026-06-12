'use client'

import { motion } from 'motion/react'
import { Play, Calendar, User, FileText } from 'lucide-react'

export function DemoVideoPlaceholder() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full aspect-video bg-neutral-900 rounded-2xl border border-neutral-800 flex flex-col items-center justify-center group overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900 to-neutral-800/50" />
      <div className="z-10 flex flex-col items-center">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mb-4 cursor-pointer shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        >
          <Play className="w-6 h-6 ml-1" />
        </motion.div>
        <p className="text-neutral-400 font-medium text-sm">[ Demo video — front and center ]</p>
        <p className="text-neutral-500 text-xs mt-2">Hear it book a job in 47 seconds</p>
      </div>
    </motion.div>
  )
}

export function EmbedPlaceholder({ type, title }: { type: 'cal' | 'form', title: string }) {
  return (
    <div className="w-full h-[500px] bg-neutral-900/50 rounded-2xl border border-neutral-800 border-dashed flex flex-col items-center justify-center p-8 text-center">
      <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center mb-4">
        {type === 'cal' ? <Calendar className="w-6 h-6 text-neutral-400" /> : <FileText className="w-6 h-6 text-neutral-400" />}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-neutral-500 text-sm max-w-sm">
        [ Embed Placeholder: This section will be replaced with your live {type === 'cal' ? 'booking calendar' : 'questionnaire form'}. ]
      </p>
    </div>
  )
}

export function FounderPhotoPlaceholder() {
  return (
    <div className="relative w-full aspect-[4/5] bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden flex items-center justify-center">
      <User className="w-16 h-16 text-neutral-700" />
      <div className="absolute bottom-4 left-4 right-4 text-center">
        <p className="text-neutral-500 text-xs">[ Founder photo ]</p>
      </div>
    </div>
  )
}
