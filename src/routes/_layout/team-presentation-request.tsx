import { createFileRoute } from '@tanstack/react-router'
import { TeamPresentationRequestPage } from '@/components/team-presentation-request'

export const Route = createFileRoute('/_layout/team-presentation-request')({
  component: TeamPresentationRequestPage,
})
