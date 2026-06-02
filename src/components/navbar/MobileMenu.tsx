import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'
import { Logo } from './Logo'
import { NavLink } from './NavLink'
import type { NavItem } from './navigation-config'

interface MobileMenuProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  navigationItems: NavItem[]
  currentPath: string
}

export function MobileMenu({ isOpen, onOpenChange, navigationItems, currentPath }: MobileMenuProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button variant='ghost' size='icon' className='md:hidden'>
          <Menu className='h-5 w-5' />
          <span className='sr-only'>תפריט</span>
        </Button>
      </SheetTrigger>
      <SheetContent side='right' className='w-64'>
        <SheetHeader className='border-b pb-4 mb-4'>
          <SheetTitle className='flex items-center'>
            <Logo size='sm' showText={false} />
          </SheetTitle>
        </SheetHeader>
        <nav className='flex flex-col gap-2'>
          {navigationItems.map((item) => (
            <NavLink
              key={item.name}
              item={item}
              isActive={currentPath === item.href}
              variant='mobile'
              onClick={() => onOpenChange(false)}
            />
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

