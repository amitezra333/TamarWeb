import { Link } from '@tanstack/react-router'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { NavItem } from './navigation-config'

interface NavLinkProps {
  item: NavItem
  isActive: boolean
  variant?: 'desktop' | 'mobile'
  onClick?: () => void
}

export function NavLink({ item, isActive, variant = 'desktop', onClick }: NavLinkProps) {
  if (variant === 'mobile') {
    return <MobileNavLink item={item} isActive={isActive} onClick={onClick} />
  }

  return <DesktopNavLink item={item} isActive={isActive} />
}

function DesktopNavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  if (item.isExternal) {
    return (
      <a
        href={item.href}
        target='_blank'
        rel='noopener noreferrer'
        className='group flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors text-brand-gray hover:text-brand-purple'
      >
        {item.name}
        <ExternalLink className='h-4 w-4' />
      </a>
    )
  }

  return (
    <Link
      to={item.href}
      className={cn(
        'relative px-3 h-full flex items-center text-sm font-medium transition-colors group',
        isActive ? 'text-brand-purple' : 'text-brand-gray hover:text-brand-purple'
      )}
    >
      {item.name}
      <span 
        className={cn(
          'absolute bottom-0 right-0 left-0 h-0.5 bg-brand-purple transition-opacity',
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        )}
      />
    </Link>
  )
}

function MobileNavLink({ item, isActive, onClick }: { item: NavItem; isActive: boolean; onClick?: () => void }) {
  if (item.isExternal) {
    return (
      <a
        href={item.href}
        target='_blank'
        rel='noopener noreferrer'
        onClick={onClick}
        className='flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors text-brand-gray hover:text-brand-purple'
      >
        {item.name}
        <ExternalLink className='h-4 w-4' />
      </a>
    )
  }

  return (
    <Link
      to={item.href}
      onClick={onClick}
      className={cn(
        'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
        isActive 
          ? 'bg-brand-purple text-white' 
          : 'text-brand-gray hover:bg-brand-purple/20 hover:text-brand-purple'
      )}
    >
      {item.name}
    </Link>
  )
}
