import { Loader2 } from 'lucide-react'

export function Loader() {
  return (
    <div className='flex items-center justify-center w-full h-full'>
      <Loader2 className='animate-spin w-8 h-8 text-muted-foreground' />
    </div>
  )
}
