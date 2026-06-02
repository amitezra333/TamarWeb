import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '@/components/coming-soon'

export const Route = createFileRoute('/_layout/request-form')({
  component: RequestFormPage,
})

function RequestFormPage() {
  return <ComingSoon />
}
