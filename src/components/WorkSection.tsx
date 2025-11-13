import { BriefcaseIcon } from 'lucide-react'

const work = [
  {
    name: 'IART',
    role: 'Senior Software Engineer',
    startYear: 2019,
    logoUrl: '/companies/iart.png'
  },
  {
    name: 'Elógica Data Processing',
    role: 'Software Engineer',
    startYear: 2018,
    endYear: 2019,
    logoUrl: '/companies/elogica.png'
  },
  {
    name: 'Accenture Brazil',
    role: 'Junior Developer',
    startYear: 2017,
    endYear: 2018,
    logoUrl: '/companies/accenture.png'
  }
]

export function WorkSection() {
  return (
    <section className="border border-zinc-100 rounded-2xl p-5">
      <header className="flex items-center gap-2">
        <BriefcaseIcon className="h-5 w-5 text-gray-400" />
        <span className="text-sm font-semibold text-zinc-900">Work</span>
      </header>

      <ul className="mt-6 space-y-4">
        {work.map((item, index) => (
          <CompanyItem key={index} {...item} />
        ))}
      </ul>
    </section>
  )
}

function CompanyItem({
  name,
  role,
  startYear,
  endYear,
  logoUrl
}: {
  name: string
  role: string
  startYear: number
  endYear?: number
  logoUrl?: string
}) {
  return (
    <li className="flex gap-4">
      <div className="flex items-center justify-center w-10 h-10 p-2 rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5">
        <img
          src={logoUrl}
          alt={name}
          className="h-7 w-7 object-contain"
          loading="lazy"
        />
      </div>

      <dl className="flex flex-auto flex-wrap gap-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900">
          {name}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500">{role}</dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="flex gap-0.5 ml-auto text-xs text-zinc-400"
          aria-label={`${startYear} until ${endYear || 'present'}`}
        >
          <time dateTime={startYear.toString()}>{startYear}</time>
          <span aria-hidden="true">—</span>
          <time dateTime={endYear?.toString() || 'present'}>
            {endYear || 'present'}
          </time>
        </dd>
      </dl>
    </li>
  )
}
