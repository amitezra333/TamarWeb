import loadingGif from '@/assets/img/trees.png'

interface LoadingIllustrationProps {
  className?: string
}

export function LoadingIllustration({ className = '' }: LoadingIllustrationProps) {
  return (
    <div className={`flex-shrink-0 ${className}`}>
      <img 
        src={loadingGif} 
        alt='טוען...' 
        className='w-full h-full object-contain'
      />
    </div>
  )
}

