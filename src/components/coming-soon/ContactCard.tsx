export interface ContactInfo {
  title: string
  name: string
  phone: string
  tNumber: string
}

interface ContactCardProps {
  contact: ContactInfo
}

export function ContactCard({ contact }: ContactCardProps) {
  return (
    <div className='space-y-1 text-right'>
      <h3 className='text-foreground font-bold text-base leading-tight'>
        {contact.title}
      </h3>
      <p className='text-muted-foreground font-normal text-sm leading-tight'>
        {contact.name}
      </p>
      <p className='text-brand-red font-normal text-sm leading-tight'>
        {contact.phone}
      </p>
      <p className='text-muted-foreground font-normal text-sm leading-tight'>
        {contact.tNumber}
      </p>
    </div>
  )
}
