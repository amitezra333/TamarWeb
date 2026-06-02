import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { cn } from '@/utils/cn'
import { YAHALOM_NG_URL } from '@/components/navbar/navigation-config'

// Import images
import soldierImage from '@/assets/img/solider.png'
import earthImage from '@/assets/img/earth.png'
import planeImage from '@/assets/img/plane.png'

interface ServiceCard {
  id: string
  title: string
  description: string
  bgColor: string
  bgGradient: string
  buttonColor: string
  buttonHoverColor: string
  buttonText: string
  buttonLink: string
  isExternal?: boolean
  image: string
}

const services: ServiceCard[] = [
  {
    id: 'specials',
    title: 'מיוחדים',
    description: 'חולייה המאפשרת תרגול הכח לקראת מבצע/משימה ייעודית עתידית על גבי מערכת VBS  תוך למידת השטח והאויב על בסיס מודיעין מדוייק ועדכני ותפעול מקת"גים.',
    bgColor: '#8B6BAE',
    bgGradient: 'radial-gradient(50% 50% at 50% 50%, #AE99D4 0%, #7A5A9E 100%)',
    buttonColor: '#8B6AAD',
    buttonHoverColor: '#9B7ABD',
    buttonText: 'לפורמט ציו"ח',
    buttonLink: '/request-form',
    image: soldierImage,
  },
  {
    id: 'accessibility',
    title: 'הנגשה',
    description: `חולייה שאחראית ומפתחת את מערכת יהל"ם, מערכת המשמשת כמיני סימולטור - קטן, זמין וללא צורך ברישיון.
מערכת יהל"ם מנגישה תוצרי תלת מימד על גבי גלובוס שלם ומוסיפה על גביו מידע מודיעיני, המאפשר להתאמן במגוון מצבים ושימוש במגוון פלטפורמות.`,
    bgColor: '#6A9BD1',
    bgGradient: 'radial-gradient(50% 50% at 50% 50%, #9EC4E8 0%, #5A8BC1 100%)',
    buttonColor: '#5A8BC1',
    buttonHoverColor: '#6A9BD1',
    buttonText: 'NG ליהל"ם',
    buttonLink: YAHALOM_NG_URL,
    isExternal: true,
    image: earthImage,
  },
  {
    id: 'trainers',
    title: 'מאמנים',
    description: 'החולייה מספקת בסנת"ים (תאי שטח) מהווה מוקד ידע בעולם תאי השטח הסינטטים ותומכת באופן שוטף בכלל הסימולטורים בצבא בכל הפורטים הנמצאים בתקן (MFT,CDB,TXP).',
    bgColor: '#D4A84B',
    bgGradient: 'radial-gradient(50% 50% at 50% 50%, #E8C87B 0%, #C4983B 100%)',
    buttonColor: '#C4983B',
    buttonHoverColor: '#D4A84B',
    buttonText: 'לפורמט ציו"ח',
    buttonLink: '/request-form',
    image: planeImage,
  },
]

export function ServicesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section 
      className="pt-16 pb-0" 
      dir="ltr"
      style={{
        // Break out of parent container to full viewport width
        width: '100vw',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
      }}
    >
      <div 
        className="relative w-full flex flex-row h-[500px] md:h-[650px]"
        style={{ overflow: 'hidden' }}
        onMouseLeave={() => setHoveredId(null)}
      >
        {services.map((service, index) => {
          const isHovered = hoveredId === service.id
          const isOtherHovered = hoveredId !== null && !isHovered
          
          return (
            <div
              key={service.id}
              className={cn(
                'relative cursor-pointer overflow-hidden transition-all duration-500 ease-out',
                'flex-1'
              )}
              style={{
                background: service.bgGradient,
                flex: isHovered ? 2 : isOtherHovered ? 0.7 : 1,
              }}
              onMouseEnter={() => setHoveredId(service.id)}
            >
              {/* Image container - fixed size, won't shrink */}
              <div 
                style={{
                  position: 'absolute',
                  left: 0,
                  // Different bottom positioning per image
                  bottom: index === 2 ? '-220px' : '-180px', // Plane goes down more
                  // Fixed container size that never changes
                  minWidth: '500px',
                  minHeight: '600px',
                  // Different positioning per image
                  transform: isHovered 
                    ? index === 1 
                      ? 'translateX(-20%)' // Earth - goes a little left when hovered
                      : index === 2
                        ? 'translateX(-15%)' // Plane - goes left when hovered
                        : 'translateX(0)' // Soldier goes to 0
                    : index === 0 
                      ? 'translateX(-20%)' // Soldier - more to the right
                      : index === 1 
                        ? 'translateX(-40%)' // Earth
                        : 'translateX(-30%)', // Plane - default position
                  transition: 'transform 0.5s ease-out',
                }}
              >
                <img 
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={600}
                  style={{
                    // Force fixed dimensions - never shrink
                    minWidth: '600px',
                    minHeight: '600px',
                    maxWidth: 'none',
                    maxHeight: 'none',
                    objectFit: 'contain',
                    transform: index === 2 ? 'rotate(30deg)' : 'none',
                  }}
                />
              </div>

              {/* Content overlay */}
              <div 
                className={cn(
                  'absolute inset-0 flex flex-col justify-start pt-6 md:pt-10 transition-all duration-500 ease-out',
                  // When hovered: align to the RIGHT side
                  isHovered 
                    ? 'items-end pr-4 md:pr-8' 
                    : 'items-center'
                )}
              >
                {/* Title - centered when not hovered, right-aligned when hovered */}
                <h3 
                  className={cn(
                    'font-display text-white font-bold tracking-wide',
                    'drop-shadow-lg transition-all duration-500 ease-out',
                    isHovered ? 'text-right' : 'text-center',
                    // Default OR hovered card: big titles
                     // Other cards when something is hovered: bigger titles
                     isOtherHovered 
                       ? 'text-6xl md:text-8xl opacity-50' 
                       : 'text-7xl md:text-9xl'
                  )}
                  style={{
                    textShadow: '2px 4px 8px rgba(0,0,0,0.3)',
                    fontStyle: 'italic',
                  }}
                >
                  {service.title}
                </h3>

                {/* Description - only visible on hover, right-aligned */}
                <p 
                  dir="rtl"
                  className={cn(
                    'mt-4 text-black/80 text-sm md:text-base',
                    'leading-relaxed transition-all duration-500 ease-out',
                    'text-right whitespace-pre-line',
                    isHovered 
                      ? 'opacity-100 translate-y-0 max-w-[350px] md:max-w-[450px]' 
                      : 'opacity-0 translate-y-4 pointer-events-none max-w-[280px]'
                  )}
                >
                  {service.description}
                </p>

                {/* Call to action button - only on hover */}
                {service.isExternal ? (
                  <a
                    href={service.buttonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'mt-6 px-8 py-3 rounded-lg',
                      'text-white font-semibold text-sm md:text-base',
                      'transition-all duration-300',
                      'shadow-lg inline-block',
                      isHovered 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-4 pointer-events-none'
                    )}
                    style={{
                      backgroundColor: service.buttonColor,
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = service.buttonHoverColor}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = service.buttonColor}
                  >
                    {service.buttonText}
                  </a>
                ) : (
                  <Link
                    to={service.buttonLink}
                    className={cn(
                      'mt-6 px-8 py-3 rounded-lg',
                      'text-white font-semibold text-sm md:text-base',
                      'transition-all duration-300',
                      'shadow-lg inline-block',
                      isHovered 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-4 pointer-events-none'
                    )}
                    style={{
                      backgroundColor: service.buttonColor,
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = service.buttonHoverColor}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = service.buttonColor}
                  >
                    {service.buttonText}
                  </Link>
                )}
              </div>

              {/* Subtle overlay gradient for depth */}
              <div 
                className={cn(
                  'absolute inset-0 pointer-events-none',
                  'bg-gradient-to-t from-black/20 via-transparent to-transparent'
                )}
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}

