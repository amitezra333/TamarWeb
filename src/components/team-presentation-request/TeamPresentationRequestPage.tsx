import { useState } from 'react'
import {
  User,
  Smartphone,
  Users,
  MapPin,
  Calendar,
  Clock,
  Building2,
  ShieldBan,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import logoImage from '@/assets/img/logo.png'
import houseImage from '@/assets/img/house.png'
import treeImage from '@/assets/img/tree.png'
import phoneIcon from '@/assets/img/phone.svg'

type TeamOption = 'both' | 'dekel' | 'tamar'

interface FormData {
  reason: string
  fullName: string
  unitRole: string
  mobilePhone: string
  redPhone: string
  participantClassification: string
  participantCount: string
  location: string
  locationChangeReason: string
  date: string
  startTime: string
  teamOption: TeamOption | ''
  additionalInfo: string
}

const DEFAULT_LOCATION = 'גלילות, חמ״ל יריחו'

const initialFormData: FormData = {
  reason: '',
  fullName: '',
  unitRole: '',
  mobilePhone: '',
  redPhone: '',
  participantClassification: '',
  participantCount: '',
  location: DEFAULT_LOCATION,
  locationChangeReason: '',
  date: '',
  startTime: '',
  teamOption: '',
  additionalInfo: '',
}

const REQUIRED_FIELDS: (keyof FormData)[] = [
  'reason',
  'fullName',
  'unitRole',
  'mobilePhone',
  'participantClassification',
  'date',
  'startTime',
]

const TEAM_LABELS: Record<TeamOption, string> = {
  both: 'תחום יריחו - צוותים דקל ותמ"ר',
  dekel: 'צוות דקל',
  tamar: 'צוות תמ"ר',
}

export function TeamPresentationRequestPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isLocationEditable, setIsLocationEditable] = useState(false)

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }))
    }
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, boolean>> = {}
    let isValid = true

    for (const field of REQUIRED_FIELDS) {
      if (!formData[field].trim()) {
        newErrors[field] = true
        isValid = false
      }
    }

    if (!formData.teamOption) {
      newErrors.teamOption = true
      isValid = false
    }

    // If location was changed, locationChangeReason is required
    if (isLocationEditable && !formData.locationChangeReason.trim()) {
      newErrors.locationChangeReason = true
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault()
    setSubmitted(true)

    if (!validate()) return

    const subject = `תיאום פורמט חשיפה עבור ${formData.unitRole}`

    const bodyParts = [
      '--- פרטי המתאם ---',
      `שם מלא: ${formData.fullName}`,
      `יחידה/תפקיד: ${formData.unitRole}`,
      `טלפון נייד: ${formData.mobilePhone}`,
      `טלפון אדום: ${formData.redPhone || 'לא צוין'}`,
      '',
      '--- פרטי החשיפה ---',
      `סיבת הבקשה: ${formData.reason}`,
      `סיווג משתתפי החשיפה: ${formData.participantClassification}`,
      `מספר משתתפים: ${formData.participantCount || 'לא צוין'}`,
      `מיקום החשיפה: ${formData.location}`,
    ]

    // Only include location change reason if location was edited
    if (isLocationEditable) {
      bodyParts.push(`סיבת שינוי מיקום: ${formData.locationChangeReason}`)
    }

    bodyParts.push(
      `תאריך החשיפה: ${formData.date}`,
      `שעת התחלה: ${formData.startTime}`,
      '',
      '--- ייעוד החשיפה ---',
      `צוות נבחר: ${formData.teamOption ? TEAM_LABELS[formData.teamOption as TeamOption] : 'לא נבחר'}`,
      '',
      '--- מידע נוסף ---',
      formData.additionalInfo || 'אין',
    )

    const body = bodyParts.join('\n')

    // Send to different email based on team selection
    const emailAddress = formData.teamOption === 'tamar'
      ? 'T81970979@services.idf'
      : 'T81971237@services.idf'

    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const inputClass = (field?: keyof FormData) =>
    cn(
      'w-full p-1.5 rounded-md bg-gray-50 border text-sm outline-none transition-colors',
      'focus:border-brand-purple focus:ring-1 focus:ring-brand-purple',
      field && errors[field] ? 'border-red-400' : 'border-gray-200',
    )

  const labelClass = 'flex items-center gap-2 text-sm font-semibold mb-1 text-foreground'

  return (
    <section
      className="pb-4"
      style={{
        width: '100vw',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
      }}
    >
      {/* Page Header */}
      <h1 className="text-center text-3xl md:text-4xl font-bold mb-2 text-foreground tracking-wide">
        רוצה לשמוע עוד? הגעת למקום הנכון!
      </h1>

      {/* Main Content: Form Panel + Logo Panel */}
      <div className="flex flex-col md:flex-row mx-4 md:mx-8 lg:mx-16">
        {/* Form Panel (right side in RTL = first child) */}
        <div className="flex-1 bg-white shadow-lg rounded-tr-2xl rounded-br-2xl overflow-hidden">
          <form id="presentation-form" onSubmit={handleSubmit}>
            {/* Purple Banner */}
            <div className="px-6 pt-3 pb-1">
              <div className="flex rounded-lg overflow-hidden">
                {/* Vertical line on right (RTL start) */}
                <div className="w-1.5 shrink-0" style={{ backgroundColor: '#C188FF' }} />
                {/* Banner content */}
                <div
                  className="py-2 px-6 text-sm leading-relaxed font-semibold text-foreground flex-1"
                  style={{ backgroundColor: '#F3E8FF' }}
                >
                  לורם איפסום דולור סיט אמט, קונסקטורר אדיפיסינג אלית קולורס מונפרד אדנדום סילקוף,
                  מרגשי ומרגשת. עמחליף מוסן מנת.
                </div>
              </div>
            </div>

            {/* Reason field */}
            <div className="px-6 pt-0 pb-0">
              <div className="flex items-center gap-4">
                <label className="flex items-center text-sm font-bold text-foreground whitespace-nowrap shrink-0">
                  מדוע תרצה חשיפה? <span className="text-red-500">*</span>
                </label>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="הסבר את הסיבות לבקשת החשיפה"
                    maxLength={500}
                    value={formData.reason}
                    onChange={(e) => handleChange('reason', e.target.value)}
                    className={inputClass('reason')}
                  />
                  {submitted && errors.reason && (
                    <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                  )}
                </div>
              </div>
            </div>

            {/* Two-column layout */}
            <div className="flex flex-col md:flex-row">
              {/* Right column (RTL first): פרטי המתאם + ייעוד החשיפה */}
              <div className="flex-1 px-6 pt-4 pb-3">
                {/* פרטי המתאם */}
                <h2 className="text-lg font-bold text-purple-700 mb-1 flex items-center gap-2">
                  פרטי המתאם
                </h2>
                <div className="h-0.5 bg-purple-300 mb-3.5" />

                {/* Full name + Unit/Role row */}
                <div className="flex gap-4 mb-3">
                  {/* Full name */}
                  <div className="flex-1">
                    <label className={labelClass}>
                      <User className="w-4 h-4 text-gray-500" />
                      שם מלא <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="אבי אברהמי"
                      maxLength={100}
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className={inputClass('fullName')}
                    />
                    {submitted && errors.fullName && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>

                  {/* Unit/Role */}
                  <div className="flex-1">
                    <label className={labelClass}>
                      <Building2 className="w-4 h-4 text-gray-500" />
                      יחידה/תפקיד <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="יחידה תפקיד"
                      maxLength={100}
                      value={formData.unitRole}
                      onChange={(e) => handleChange('unitRole', e.target.value)}
                      className={inputClass('unitRole')}
                    />
                    {submitted && errors.unitRole && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>
                </div>

                {/* Mobile Phone + Red Phone row */}
                <div className="flex gap-4 mb-3">
                  {/* Mobile Phone */}
                  <div className="flex-1">
                    <label className={labelClass}>
                      <Smartphone className="w-4 h-4 text-gray-500" />
                      טלפון נייד <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+975 52 123 4567"
                      maxLength={15}
                      value={formData.mobilePhone}
                      onChange={(e) => handleChange('mobilePhone', e.target.value)}
                      className={inputClass('mobilePhone')}
                    />
                    {submitted && errors.mobilePhone && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>

                  {/* Red Phone */}
                  <div className="flex-1">
                    <label className={labelClass}>
                      <img src={phoneIcon} alt="" className="w-4 h-4" />
                      טלפון אדום
                    </label>
                    <input
                      type="tel"
                      placeholder="612345"
                      maxLength={10}
                      value={formData.redPhone}
                      onChange={(e) => handleChange('redPhone', e.target.value)}
                      className={inputClass()}
                    />
                  </div>
                </div>

                {/* ייעוד החשיפה */}
                <h2 className="text-lg font-bold text-pink-700 mb-1 mt-12">
                  ייעוד החשיפה
                </h2>
                <div className="h-0.5 bg-pink-300 mb-2.5" />
                <p className="text-sm text-gray-500 mb-3">
                  לאיזה צוות תרצה/י חשיפה? אנא בחר/י אופציה אחת <span className="text-red-500">*</span>
                </p>

                {submitted && errors.teamOption && (
                  <p className="text-red-500 text-xs mb-2">יש לבחור צוות</p>
                )}

                <div className="grid grid-cols-2 gap-1.5">
                  {/* Both teams - full width */}
                  <button
                    type="button"
                    onClick={() => handleChange('teamOption', 'both')}
                    className={cn(
                      'col-span-2 flex items-center justify-center gap-2 p-2 rounded-lg border-2 transition-all cursor-pointer',
                      formData.teamOption === 'both'
                        ? 'border-brand-purple bg-purple-100 shadow-md'
                        : 'border-purple-200 bg-white hover:bg-purple-50/60 hover:border-brand-purple-light hover:shadow-sm',
                    )}
                  >
                    <span className="text-xl font-bold text-foreground leading-tight">
                      תחום יריחו -
                      <br />
                      צוותים דקל ותמ"ר
                    </span>
                    <img src={logoImage} alt="דקל ותמ״ר" className="h-14 w-auto" />
                  </button>

                  {/* Dekel team */}
                  <button
                    type="button"
                    onClick={() => handleChange('teamOption', 'dekel')}
                    className={cn(
                      'flex items-center justify-center gap-1.5 p-2 rounded-lg border-2 transition-all cursor-pointer',
                      formData.teamOption === 'dekel'
                        ? 'border-brand-purple bg-purple-100 shadow-md'
                        : 'border-purple-200 bg-white hover:bg-purple-50/60 hover:border-brand-purple-light hover:shadow-sm',
                    )}
                  >
                    <span className="text-lg font-bold text-foreground leading-tight text-center">
                      צוות
                      <br />
                      דקל
                    </span>
                    <img src={treeImage} alt="צוות דקל" className="h-12 w-auto" />
                  </button>

                  {/* Tamar team */}
                  <button
                    type="button"
                    onClick={() => handleChange('teamOption', 'tamar')}
                    className={cn(
                      'flex items-center justify-center gap-1.5 p-2 rounded-lg border-2 transition-all cursor-pointer',
                      formData.teamOption === 'tamar'
                        ? 'border-brand-purple bg-purple-100 shadow-md'
                        : 'border-purple-200 bg-white hover:bg-purple-50/60 hover:border-brand-purple-light hover:shadow-sm',
                    )}
                  >
                    <span className="text-lg font-bold text-foreground leading-tight text-center">
                      צוות
                      <br />
                      תמ"ר
                    </span>
                    <img src={houseImage} alt="צוות תמ״ר" className="h-12 w-auto" />
                  </button>
                </div>
              </div>

              {/* Left column (RTL second): פרטי החשיפה + מידע נוסף */}
              <div className="flex-1 px-6 pt-4 pb-3 flex flex-col">
                {/* פרטי החשיפה */}
                <h2 className="text-lg font-bold text-blue-700 mb-1 flex items-center gap-2">
                  פרטי החשיפה
                </h2>
                <div className="h-0.5 bg-blue-300 mb-3.5" />

                {/* Classification + Number of participants row */}
                <div className="flex gap-4 mb-3">
                  {/* Number of participants */}
                  <div className="flex-1">
                    <label className={labelClass}>
                      <Users className="w-4 h-4 text-gray-500" />
                      מספר משתתפים
                    </label>
                    <input
                      type="number"
                      placeholder="50"
                      min={1}
                      max={9999}
                      value={formData.participantCount}
                      onChange={(e) => handleChange('participantCount', e.target.value)}
                      className={inputClass()}
                    />
                  </div>

                  {/* Classification */}
                  <div className="flex-1">
                    <label className={labelClass}>
                      <ShieldBan className="w-4 h-4 text-gray-500" />
                      סיווג משתתפי החשיפה <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="ציין את רמת הסיווג"
                      maxLength={200}
                      value={formData.participantClassification}
                      onChange={(e) => handleChange('participantClassification', e.target.value)}
                      className={inputClass('participantClassification')}
                    />
                    {submitted && errors.participantClassification && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <label className={cn(labelClass, 'mb-0')}>
                      <MapPin className="w-4 h-4 text-gray-500" />
                      מיקום החשיפה
                    </label>
                    {!isLocationEditable && (
                      <button
                        type="button"
                        onClick={() => setIsLocationEditable(true)}
                        className="text-red-600 text-xs hover:underline cursor-pointer"
                      >
                        לשינוי מיקום החשיפה לחץ כאן
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="הכנס את מיקום החשיפה המבוקש"
                    maxLength={200}
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    readOnly={!isLocationEditable}
                    className={cn(
                      inputClass(),
                      !isLocationEditable && 'bg-gray-100 cursor-not-allowed',
                    )}
                  />
                </div>

                {/* Location change reason - only shown when location is being edited */}
                {isLocationEditable && (
                  <div className="mb-3">
                    <label className={labelClass}>
                      נמק על סיבת שינוי מיקום החשיפה <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={500}
                      value={formData.locationChangeReason}
                      onChange={(e) => handleChange('locationChangeReason', e.target.value)}
                      className={inputClass('locationChangeReason')}
                    />
                    {submitted && errors.locationChangeReason && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>
                )}

                {/* Date and Time row */}
                <div className="flex gap-4 mb-3">
                  <div className="flex-1">
                    <label className={labelClass}>
                      <Calendar className="w-4 h-4 text-gray-500" />
                      תאריך החשיפה <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      placeholder="בחר תאריך"
                      value={formData.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      className={inputClass('date')}
                    />
                    {submitted && errors.date && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className={labelClass}>
                      <Clock className="w-4 h-4 text-gray-500" />
                      שעת התחלה <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => handleChange('startTime', e.target.value)}
                      className={inputClass('startTime')}
                    />
                    {submitted && errors.startTime && (
                      <p className="text-red-500 text-xs mt-1">שדה חובה</p>
                    )}
                  </div>
                </div>

                {/* מידע נוסף - pushed to bottom */}
                <div className="mt-auto">
                  <h2 className="text-lg font-bold text-green-700">
                    מידע נוסף
                  </h2>
                  <div className="h-0.5 bg-green-300 mb-2.5" />
                  <textarea
                    placeholder="כל מידע אחר שתרצו שנדע או בקשות מיוחדות"
                    maxLength={1000}
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={(e) => handleChange('additionalInfo', e.target.value)}
                    className={cn(inputClass(), 'resize-none')}
                  />
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Logo Panel (left side in RTL = second child) */}
        <div
          className="hidden md:flex flex-col items-center justify-between w-[320px] lg:w-[400px] py-6 rounded-tl-2xl rounded-bl-2xl"
          style={{
            background:
              'linear-gradient(32.43deg, rgba(121, 67, 149, 0.56) -49.35%, rgba(199, 110, 244, 0.49) 3.07%, rgba(218, 168, 250, 0.49) 41.12%, rgba(233, 212, 255, 0.49) 87.79%)',
          }}
        >
          <div className="flex-1 flex items-center justify-center px-8">
            <img
              src={logoImage}
              alt="Dekel Logo"
              className="w-56 lg:w-72 h-auto opacity-90"
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="mx-6 px-10 py-3 text-foreground font-bold text-lg rounded-xl transition-colors shadow-lg cursor-pointer hover:opacity-80"
            style={{ backgroundColor: '#F3F3F5' }}
          >
            תאם חשיפה!
          </button>
        </div>
      </div>

      {/* Mobile submit button */}
      <div className="md:hidden px-4 pt-4">
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full px-10 py-3 bg-brand-purple hover:bg-brand-purple-light text-white font-bold text-lg rounded-xl transition-colors shadow-lg cursor-pointer"
        >
          תאם חשיפה!
        </button>
      </div>
    </section>
  )
}
