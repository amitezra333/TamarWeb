import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router'
import { Navbar } from '@/components/navbar'
import { Footer, FOOTER_HEIGHT } from '@/components/home'
import backgroundImage from '@/assets/img/background.png'

export const Route = createFileRoute('/_layout')({
  component: Layout,
})

function Layout() {
  // Check if we're on the home page to show footer reveal effect
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isHomePage = pathname === '/'

  return (
    <>
      {/* Fixed footer - sits behind main content */}
      {isHomePage && <Footer />}

      {/* Main scrollable content with background - sits above fixed footer */}
      <div 
        className='min-h-screen overflow-x-hidden flex flex-col relative'
        style={{
          zIndex: 10,
          backgroundColor: '#1a1a2e', // Solid fallback to cover footer
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: '100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
          // Add margin at bottom to reveal footer on home page
          marginBottom: isHomePage ? `${FOOTER_HEIGHT}px` : 0,
        }}
      >
        <Navbar />

        {/* Page Content */}
        <main className='container mx-auto px-4 pt-6 pb-0 overflow-x-visible flex-1'>
          <Outlet />
        </main>
      </div>
    </>
  )
}
