import backgroundImage from '@/assets/img/background.png'

export function PageBackground() {
  return (
    <div 
      className='fixed inset-0 -z-10'
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: '100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
      }}
    />
  )
}

