import { contacts } from '@/components/coming-soon/contacts-config'
import yerichowingsImage from '@/assets/img/yericho-wings.png'

// Footer height for the reveal effect - keep in sync with margin-bottom in parent
export const FOOTER_HEIGHT = 320

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="pt-8 pb-12 px-6 md:px-12 fixed bottom-0 left-0 right-0"
      style={{
        background: '#302F2F',
        boxShadow: '0px 4px 60.5px 21px #00000080 inset',
        width: '100vw',
        height: `${FOOTER_HEIGHT}px`,
        zIndex: 0,
      }}
    >
      {/* Logo on top, centered */}
      <div className="flex justify-center mb-6">
        <img
          src={yerichowingsImage}
          alt="יריחו"
          className="h-28 md:h-36 w-auto"
        />
      </div>

      {/* Bottom row: צרו קשר + contacts in one line */}
      <div className="flex items-center justify-center gap-8 md:gap-16">
        {/* צרו קשר title */}
        <div className="text-white font-bold text-2xl md:text-3xl shrink-0">
          צרו קשר
        </div>

        {/* Contact cards - always in one row */}
        <div className="flex gap-8 md:gap-16">
          {contacts.map((contact) => (
            <div key={contact.title} className="space-y-1 text-right">
              <h3 className="text-white font-bold text-base leading-tight">
                {contact.title}
              </h3>
              <p className="text-white font-normal text-sm leading-tight">
                {contact.name}
              </p>
              <p className="text-brand-red font-normal text-sm leading-tight">
                {contact.phone}
              </p>
              <p className="text-white font-normal text-sm leading-tight">
                {contact.tNumber}
              </p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

