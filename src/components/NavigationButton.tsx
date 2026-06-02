import { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  name: string
  href: string
  icon: LucideIcon
}

interface NavigationButtonProps {
  item: NavigationItem
  isActive: boolean
  onClick: () => void
}

export function NavigationButton({ item, isActive, onClick }: NavigationButtonProps) {
  const IconComponent = item.icon

  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
      }`}
    >
      <IconComponent className='h-5 w-5' />
      <span>{item.name}</span>
    </button>
  )
}
