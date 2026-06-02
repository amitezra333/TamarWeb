import { Link } from '@tanstack/react-router'
import logoImage from '@/assets/img/logo.png'
import { cn } from '@/utils/cn'

interface LogoProps {
  size?: 'sm' | 'md'
  showText?: boolean
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  return (
    <Link to='/' className='flex items-center gap-1'>
      <img 
        src={logoImage} 
        alt='אתר דקל' 
        className={cn('w-auto', size === 'sm' ? 'h-8' : 'h-10')} 
      />
      {showText && (
        <span 
          className={cn(
            'font-display font-normal leading-tight tracking-tight text-right',
            size === 'sm' ? 'text-[28px] mt-2' : 'text-[36px] mt-3'
          )}
        >
          אתר דקל
        </span>
      )}
    </Link>
  )
}

