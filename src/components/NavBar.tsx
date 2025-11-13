import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger
} from '@radix-ui/react-dropdown-menu'
import { ChevronDown } from 'lucide-react'

const navLinks = [
  { href: '#key-achievements', label: 'Achievements' },
  { href: '#soft-skills', label: 'Skills' },
  { href: '#work', label: 'Work History' },
  { href: '#meetings', label: 'Contact' }
]

export function NavBar() {
  return (
    <div className="flex items-center gap-4 px-2 relative">
      {/* Avatar */}
      <div className="flex flex-1">
        <img src="avatar.png" className="h-12 w-12 rounded-full shadow-sm" />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm cursor-pointer"
          aria-expanded="false"
        >
          Menu
          <ChevronDown size={16} className="text-zinc-400" />
        </DropdownMenuTrigger>

        <DropdownMenuPortal>
          <DropdownMenuContent className="flex flex-col gap-2 absolute right-[-45px] top-2 w-[300px] p-3 rounded-xl bg-white/90 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm">
            {navLinks.map((link) => (
              <DropdownMenuItem asChild key={link.href}>
                <a
                  href={link.href}
                  className="p-2 rounded transition hover:bg-zinc-50 hover:text-teal-500 "
                >
                  {link.label}
                </a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenuPortal>
      </DropdownMenu>
    </div>
  )
}

{
  /* <div className="pointer-events-auto md:hidden">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm cursor-pointer"
            aria-expanded="false"
          >
            Menu
            <ChevronDown size={16} className="text-zinc-400" />
          </button>
        </div> */
}

{
  /* <nav className="pointer-events-auto hidden md:block">
          <ul className="flex rounded-full bg-white/90 px-3 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm">
            <li>
              <a
                className="relative block px-3 py-2 transition hover:text-teal-500"
                href="/about"
              >
                About
              </a>
            </li>
            <li>
              <a
                className="relative block px-3 py-2 transition hover:text-teal-500"
                href="/articles"
              >
                Articles
              </a>
            </li>
            <li>
              <a
                className="relative block px-3 py-2 transition hover:text-teal-500"
                href="/projects"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                className="relative block px-3 py-2 transition hover:text-teal-500"
                href="/speaking"
              >
                Speaking
              </a>
            </li>
            <li>
              <a
                className="relative block px-3 py-2 transition hover:text-teal-500"
                href="/uses"
              >
                Uses
              </a>
            </li>
          </ul>
        </nav> 
      </div>
    </div>*/
}
