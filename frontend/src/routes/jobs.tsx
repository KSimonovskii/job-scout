import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/jobs')({
  component: Jobs,
})

function Jobs() {
  return <div>Hello "/table"!</div>
}
