import { CalendarDays } from 'lucide-react'

export function MeetingScheduler() {
  return (
    <section className="border border-zinc-100 rounded-2xl p-5">
      <header className="flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-gray-400" />
        <span className="text-sm font-semibold text-zinc-900">Meetings</span>
      </header>

      <p className="mt-2 mb-4 text-sm text-zinc-600">
        Use the following link to schedule a 15min call with me.
      </p>

      <a
        href="https://calendly.com/vauxsandino/15-minutes-meeting"
        target="blank"
        className="text-sm font-medium text-teal-500"
      >
        Calendly 15 min call
      </a>
    </section>
  )
}
