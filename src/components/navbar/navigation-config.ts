export interface NavItem {
  name: string
  href: string
  isExternal?: boolean
}

// External link constant - used in navbar and services section
export const YAHALOM_NG_URL = 'http://s3-prod.services.idf/yahalom-ng/prod/Website/index.html'

export const navigationItems: NavItem[] = [
  { name: 'בית', href: '/' },
  { name: 'פורמט ציו״ח', href: '/request-form' },
  { name: 'תיאום חשיפה', href: '/team-presentation-request' },
  { name: 'יהל"ם NG', href: YAHALOM_NG_URL, isExternal: true },
]

