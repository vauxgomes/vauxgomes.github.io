import { Footer } from './components/Footer'
import { MeetingScheduler } from './components/MeetingScheduler'
import { NavBar } from './components/NavBar'
import { WorkSection } from './components/WorkSection'
import { CurrentlySection } from './components/CurrentlySection'
import { HardSkillsSection } from './components/HardSkillsSection'
import { HeroSection } from './components/HeroSection'
import { KeyAchievementsSection } from './components/KeyAchievementsSection'
import { SoftSkillsSection } from './components/SoftSkillsSection'

export default function App() {
  return (
    <div className="bg-zinc-50 min-h-screen px-0 md:px-8 flex justify-center manrope-family">
      <div className="flex-1 px-12 py-6 space-y-12 bg-white border-x border-zinc-100 md:px-24 max-w-[1200px]">
        <NavBar />
        <HeroSection />

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8">
          <div className="flex flex-col gap-8">
            <KeyAchievementsSection />
            <CurrentlySection />
            <SoftSkillsSection />
            <HardSkillsSection />
          </div>

          <div className="flex flex-col gap-8">
            <div id="meetings">
              <MeetingScheduler />
            </div>

            <div id="work">
              <WorkSection />
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  )
}
