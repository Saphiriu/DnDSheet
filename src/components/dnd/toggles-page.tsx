'use client'

import { useCharacter } from '@/store/character-store'
import {
  Sparkles, Zap, Clover, Wand2, RefreshCw, Star, Sword,
} from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Page 4 · Toggles — feature toggles organized by category.
 * Each category is a panel with toggle buttons for the relevant features.
 * Toggling a feature on/off here controls whether its tracker/indicator
 * appears on Page 1.
 */
export function TogglesPage() {
  return (
    <div className="flex flex-col gap-3">
      <div className="sheet-banner text-xl md:text-2xl py-2 mb-1">
        FEATURE TOGGLES
        <span className="block text-xs font-normal tracking-normal mt-0.5"
              style={{ color: 'var(--ink-soft)' }}>
          Turn class features and feats on/off · trackers appear on Page 1
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <ToggleCategory title="Wizard" icon={<Wand2 className="w-5 h-5" />}>
          <ArcaneRecoveryToggle />
          <BladesingingToggle />
        </ToggleCategory>

        <ToggleCategory title="Bard" icon={<Sparkles className="w-5 h-5" />}>
          <JackOfAllTradesToggle />
        </ToggleCategory>

        <ToggleCategory title="Feats" icon={<Zap className="w-5 h-5" />}>
          <AlertToggle />
          <LuckyToggle />
        </ToggleCategory>

        <ToggleCategory title="Misc" icon={<Star className="w-5 h-5" />}>
          <HeroicInspirationToggle />
        </ToggleCategory>
      </div>
    </div>
  )
}

function ToggleCategory({
  title,
  icon,
  children,
}: {
  title: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <div className="sheet-panel p-3 flex flex-col gap-2">
      <div className="flex items-center gap-2 mb-1">
        <span style={{ color: 'var(--gold)' }}>{icon}</span>
        <span className="sheet-label-lg" style={{ color: 'var(--ink)' }}>{title}</span>
      </div>
      {children}
    </div>
  )
}

function ToggleRow({
  label,
  description,
  active,
  onToggle,
  icon,
  color = 'var(--gold)',
}: {
  label: string
  description: string
  active: boolean
  onToggle: () => void
  icon: ReactNode
  color?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center gap-3 py-2 px-3 border text-left transition-colors"
      style={{
        borderColor: active ? color : 'var(--rule-light)',
        backgroundColor: active ? `${color === 'var(--gold)' ? 'rgba(212, 169, 73, 0.12)' : 'rgba(212, 69, 63, 0.12)'}` : 'transparent',
      }}
      aria-pressed={active}
      title={description}
    >
      <span style={{ color: active ? color : 'var(--ink-faint)' }}>{icon}</span>
      <div className="flex-1 min-w-0">
        <div
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: active ? 'var(--ink)' : 'var(--ink-faint)' }}
        >
          {label}
        </div>
        <div
          className="text-[10px] leading-tight"
          style={{ color: 'var(--ink-faint)' }}
        >
          {description}
        </div>
      </div>
      {/* Toggle switch */}
      <div
        className="relative w-10 h-5 rounded-full flex-shrink-0 transition-colors"
        style={{
          backgroundColor: active ? color : 'var(--rule-light)',
        }}
      >
        <div
          className="absolute top-0.5 w-4 h-4 rounded-full transition-transform"
          style={{
            backgroundColor: 'var(--parchment)',
            transform: active ? 'translateX(22px)' : 'translateX(2px)',
          }}
        />
      </div>
    </button>
  )
}

// --- Individual toggles ---

function ArcaneRecoveryToggle() {
  const active = useCharacter((s) => s.sheet.arcaneRecovery)
  const toggle = useCharacter((s) => s.toggleArcaneRecovery)
  return (
    <ToggleRow
      label="Arcane Recovery"
      description="Wizard level-1: recover spell slots on a Short Rest (once per long rest). Shows a tracker on Page 1."
      active={active}
      onToggle={toggle}
      icon={<RefreshCw className="w-4 h-4" />}
      color="var(--gold)"
    />
  )
}

function JackOfAllTradesToggle() {
  const active = useCharacter((s) => s.sheet.jackOfAllTrades)
  const toggle = useCharacter((s) => s.toggleJackOfAllTrades)
  return (
    <ToggleRow
      label="Jack of All Trades"
      description="Bard level-2: +1 to non-proficient ability checks (skills only, not saves)."
      active={active}
      onToggle={toggle}
      icon={<Sparkles className="w-4 h-4" />}
      color="var(--gold)"
    />
  )
}

function AlertToggle() {
  const active = useCharacter((s) => s.sheet.alertFeat)
  const toggle = useCharacter((s) => s.toggleAlertFeat)
  return (
    <ToggleRow
      label="Alert"
      description="Feat: add your Proficiency Bonus to Initiative rolls."
      active={active}
      onToggle={toggle}
      icon={<Zap className="w-4 h-4" />}
      color="var(--blood)"
    />
  )
}

function LuckyToggle() {
  const active = useCharacter((s) => s.sheet.luckyFeat)
  const toggle = useCharacter((s) => s.toggleLuckyFeat)
  return (
    <ToggleRow
      label="Lucky"
      description="Feat: gain Luck Points equal to your Proficiency Bonus. Spend to re-roll. Tracker appears on Page 1."
      active={active}
      onToggle={toggle}
      icon={<Clover className="w-4 h-4" />}
      color="var(--gold)"
    />
  )
}

function HeroicInspirationToggle() {
  const active = useCharacter((s) => s.sheet.heroicInspiration)
  const toggle = useCharacter((s) => s.toggleHeroicInspiration)
  return (
    <ToggleRow
      label="Heroic Inspiration"
      description="You currently have Heroic Inspiration — gain advantage on one roll."
      active={active}
      onToggle={toggle}
      icon={<Star className="w-4 h-4" />}
      color="var(--gold)"
    />
  )
}

function BladesingingToggle() {
  const active = useCharacter((s) => s.sheet.bladesinging)
  const toggle = useCharacter((s) => s.toggleBladesinging)
  return (
    <ToggleRow
      label="Bladesinging"
      description="Wizard Bladesinger subclass: can use Bladesong (uses = Proficiency Bonus). While active: +10 speed and +INT mod to AC. Tracker appears on Page 1."
      active={active}
      onToggle={toggle}
      icon={<Sword className="w-4 h-4" />}
      color="var(--gold)"
    />
  )
}
