import { Link } from '@tanstack/react-router'
import { ContactCard } from './ContactCard'
import { LoadingIllustration } from './LoadingIllustration'
import { contacts } from './contacts-config'

export function ComingSoon() {
  return (
    <div className='h-[calc(100vh-4rem)] relative overflow-hidden'>
      {/* GIF positioned absolutely on the left */}
      <div className='absolute left-20 top-1/2 -translate-y-[60%] -translate-x-1/4'>
        <LoadingIllustration className='w-[300px] h-[300px] lg:w-[550px] lg:h-[550px]' />
      </div>

      {/* Content on the right */}
      <div className='h-full flex items-center justify-start px-8 lg:px-24'>
        <div className='text-right space-y-8 max-w-2xl'>
          {/* Main heading */}
          <h1 className='font-sans font-extrabold italic text-[64px] leading-none text-right'>
            בקרוב...
          </h1>

          {/* Subtitle */}
          <p className='text-lg text-muted-foreground'>
            בינתיים מוזמנים ליצור קשר:
          </p>

          {/* Contact cards */}
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-2'>
            {contacts.map((contact) => (
              <ContactCard key={contact.title} contact={contact} />
            ))}
          </div>

          {/* Back button */}
          <div className='pt-2'>
            <Link to='/'>
              <button className='bg-brand-purple-light rounded-[20px] py-1.5 px-6 h-10 text-white font-medium text-sm hover:opacity-90 transition-opacity'>
                בחזרה לדף הבית
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
