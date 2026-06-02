import { useLocation, useNavigate } from '@tanstack/react-router'
import { NavigationButton, NavigationItem } from './NavigationButton'

interface NavigationContentProps {
  navigationItems: NavigationItem[]
  onItemClick?: () => void
}

export function NavigationContent({ navigationItems, onItemClick }: NavigationContentProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleItemClick = (item: NavigationItem) => {
    navigate({ to: item.href })
    onItemClick?.()
  }

  return (
    <nav className='flex flex-col space-y-2'>
      {navigationItems.map((item) => {
        const isActive = location.pathname === item.href

        return (
          <NavigationButton key={item.name} item={item} isActive={isActive} onClick={() => handleItemClick(item)} />
        )
      })}
    </nav>
  )
}
