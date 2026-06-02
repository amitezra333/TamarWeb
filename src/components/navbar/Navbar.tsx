import { useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { NavLink } from './NavLink'
import { navigationItems } from './navigation-config'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className='sticky top-0 z-50 w-full border-b bg-brand-cream'>
      <div className='w-full px-4 md:px-8'>
        <div className='flex h-14 items-center justify-between'>
          {/* Logo - Right side in RTL */}
          <div className='flex-shrink-0'>
            <Logo />
          </div>

          {/* Desktop Navigation - Center */}
          <nav className='hidden md:flex items-center gap-1 h-full'>
            {navigationItems.map((item) => (
              <NavLink
                key={item.name}
                item={item}
                isActive={location.pathname === item.href}
              />
            ))}
          </nav>

          {/* Mobile Menu Button - Left side in RTL */}
          <div className='flex items-center'>
            <MobileMenu
              isOpen={isMobileMenuOpen}
              onOpenChange={setIsMobileMenuOpen}
              navigationItems={navigationItems}
              currentPath={location.pathname}
            />
          </div>
        </div>
      </div>
    </header>
  )
}

