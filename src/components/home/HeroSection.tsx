import logoImage from '@/assets/img/logo.png'

export function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-8">
      {/* Logo */}
      <div className="mb-2">
        <img 
          src={logoImage} 
          alt="Dekel Logo" 
          className="w-32 h-auto md:w-40 ml-10"
        />
      </div>

      {/* DEKEL Title */}
      <h1 className="mb-6 font-title font-extrabold text-[clamp(40px,8vw,70px)] leading-tight tracking-tight text-center">
        DEKEL
      </h1>

      {/* Hebrew Description */}
      <div className="text-center space-y-1">
        <p className="text-sm md:text-base text-muted-foreground">
          צוות טכנולוגי-מבצעי ביחידת המיפוי, 9900.
        </p>
        <p className="text-sm md:text-base text-muted-foreground whitespace-nowrap">
          הצוות הינו גוף מדינתי אשר אמון על יצירת והנגשת עולם תלת-מימדי מתקדם (בסנ"ת) מבוסס מודיעין לטובת תכנון, אימון וסימולציה.
        </p>
        <p className="text-sm md:text-base text-muted-foreground">
          צוות דקל תומך בכל קהיליית המודיעין וכל יחידות הצבא על מנת להכין את הלוחמים טוב ככל הניתן.
        </p>
      </div>
    </section>
  )
}

