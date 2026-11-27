'use client'

import { useCharacter } from '@/store/character-store'
import { proficiencyBonusByLevel, abilityModifier, signed } from '@/lib/dnd'
import { Clover, RefreshCw, Plus, Minus, Sword } from 'lucide-react'

/**
 * Lucky feat tracker — shows on Page 1 only when the Lucky feat is toggled on
 * (from Page 4 · Toggles). Displays how many Luck Points remain, scaling with
 * the character's Proficiency Bonus. Each spent point can be tracked via +/-
 * buttons. Resets on Long Rest (not automatic — user clicks Reset).
 */
export function LuckyTracker() {
  const sheet = useCharacter((s) => s.sheet)
  const setLuckyPointsUsed = useCharacter((s) => s.setLuckyPointsUsed)

  if (!sheet.luckyFeat) return null

  const level = typeof sheet.level === 'number' ? sheet.level : 1
  const prof = proficiencyBonusByLevel(level)
  const maxPoints = prof
  const used = sheet.luckyPointsUsed
  const remaining = Math.max(0, maxPoints - used)

  return (
    <div
      className="sheet-panel p-2 flex items-center gap-3"
      style={{ borderColor: 'var(--gold)' }}
    >
      <Clover className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--gold)' }} />
      <div className="flex-1">
        <div className="sheet-label-lg" style={{ color: 'var(--ink)' }}>
          LUCK POINTS
        </div>
        <div className="text-[10px]" style={{ color: 'var(--ink-faint)' }}>
          Lucky feat · {maxPoints} per Long Rest (PB {signed(prof)})
        </div>
      </div>

      {/* Point dots */}
      <div className="flex items-center gap-1">
        {Array.from({ length: maxPoints }, (_, i) => {
          const isAvailable = i < remaining
          return (
            <div
              key={i}
              className="w-4 h-4 rounded-full border-2 transition-colors"
              style={{
                borderColor: 'var(--gold)',
                backgroundColor: isAvailable ? 'var(--gold)' : 'transparent',
                boxShadow: isAvailable ? '0 0 6px rgba(212, 169, 73, 0.5)' : 'none',
              }}
              title={isAvailable ? `Point ${i + 1} — available` : `Point ${i + 1} — spent`}
            />
          )
        })}
      </div>

      {/* +/- buttons and counter.
          + adds a point (regain), - removes a point (spend). */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setLuckyPointsUsed(used - 1)}
          disabled={used <= 0}
          className="w-6 h-6 flex items-center justify-center border"
          style={{
            borderColor: 'var(--rule)',
            color: 'var(--ink)',
            opacity: used <= 0 ? 0.3 : 1,
            cursor: used <= 0 ? 'not-allowed' : 'pointer',
          }}
          aria-label="Regain a luck point (un-spend)"
          title="Regain a luck point"
        >
          <Plus className="w-3 h-3" />
        </button>
        <span
          className="text-sm font-bold w-12 text-center"
          style={{ color: 'var(--ink)' }}
        >
          {remaining}/{maxPoints}
        </span>
        <button
          type="button"
          onClick={() => setLuckyPointsUsed(used + 1)}
          disabled={remaining <= 0}
          className="w-6 h-6 flex items-center justify-center border"
          style={{
            borderColor: 'var(--rule)',
            color: 'var(--ink)',
            opacity: remaining <= 0 ? 0.3 : 1,
            cursor: remaining <= 0 ? 'not-allowed' : 'pointer',
          }}
          aria-label="Spend a luck point"
          title="Spend a luck point"
        >
          <Minus className="w-3 h-3" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setLuckyPointsUsed(0)}
        className="text-[9px] uppercase font-bold tracking-wider px-2 py-1 border"
        style={{
          borderColor: 'var(--rule-light)',
          color: 'var(--ink-faint)',
        }}
        title="Reset on Long Rest"
      >
        Long Rest Reset
      </button>
    </div>
  )
}

/**
 * Arcane Recovery tracker — shows on Page 1 only when the Arcane Recovery
 * feature is toggled on (from Page 4 · Toggles, Wizard category). Shows
 * whether Arcane Recovery has been used since the last Long Rest.
 *
 * Wizard level-1 feature: Once per day during a Short Rest, you can choose
 * expended spell slots to recover. The slots can have a combined level up to
 * half your Wizard level (rounded up), and none can be level 6 or higher.
 */
export function ArcaneRecoveryTracker() {
  const sheet = useCharacter((s) => s.sheet)
  const toggleUsed = useCharacter((s) => s.toggleArcaneRecoveryUsed)

  if (!sheet.arcaneRecovery) return null

  const level = typeof sheet.level === 'number' ? sheet.level : 1
  const wizardLevel = level // assumes full wizard; could be multiclassed but we keep it simple
  const recoverableSlots = Math.ceil(wizardLevel / 2)
  const used = sheet.arcaneRecoveryUsed

  return (
    <div
      className="sheet-panel p-2 flex items-center gap-3"
      style={{ borderColor: used ? 'var(--rule-light)' : 'var(--gold)' }}
    >
      <RefreshCw
        className={`w-5 h-5 flex-shrink-0 ${used ? 'opacity-40' : ''}`}
        style={{ color: 'var(--gold)' }}
      />
      <div className="flex-1">
        <div className="sheet-label-lg" style={{ color: 'var(--ink)' }}>
          ARCANE RECOVERY
        </div>
        <div className="text-[10px]" style={{ color: 'var(--ink-faint)' }}>
          Wizard level-1 · Recover up to {recoverableSlots} level{recoverableSlots > 1 ? 's' : ''} of spell slots on a Short Rest · once per Long Rest
        </div>
      </div>

      <button
        type="button"
        onClick={toggleUsed}
        className="flex items-center gap-2 py-1.5 px-3 border transition-colors"
        style={{
          borderColor: used ? 'var(--rule-light)' : 'var(--gold)',
          color: used ? 'var(--ink-faint)' : 'var(--gold)',
          backgroundColor: used ? 'transparent' : 'rgba(212, 169, 73, 0.10)',
        }}
        aria-pressed={used}
        title={used ? 'Click to reset (Long Rest)' : 'Click to mark as used'}
      >
        <span className="text-xs font-bold uppercase tracking-wider">
          {used ? 'Used' : 'Available'}
        </span>
      </button>
    </div>
  )
}

/**
 * Bladesong tracker — shows on Page 1 only when Bladesinging is toggled on
 * (from Page 4 · Toggles, Wizard category). Displays uses (equal to PB) and
 * an Activate/Deactivate button. When active:
 *   - Speed +10
 *   - AC + INT modifier
 * Uses are consumed on activation (not on deactivation). Resets on Long Rest.
 */
export function BladesongTracker() {
  const sheet = useCharacter((s) => s.sheet)
  const toggleActive = useCharacter((s) => s.toggleBladesongActive)
  const setUsesUsed = useCharacter((s) => s.setBladesongUsesUsed)

  if (!sheet.bladesinging) return null

  const level = typeof sheet.level === 'number' ? sheet.level : 1
  // Bladesong uses per Long Rest = INT modifier (minimum 1).
  const intScore = typeof sheet.abilities.int.score === 'number' ? sheet.abilities.int.score as number : 10
  const intMod = abilityModifier(intScore)
  const maxUses = Math.max(1, intMod)
  const used = sheet.bladesongUsesUsed
  const remaining = Math.max(0, maxUses - used)
  const active = sheet.bladesongActive

  return (
    <div
      className="sheet-panel p-2 flex items-center gap-3"
      style={{
        borderColor: active ? 'var(--gold)' : 'var(--rule)',
        boxShadow: active ? '0 0 12px rgba(212, 169, 73, 0.3)' : 'none',
      }}
    >
      <Sword
        className={`w-5 h-5 flex-shrink-0 ${active ? 'animate-pulse' : ''}`}
        style={{ color: active ? 'var(--gold)' : 'var(--ink-faint)' }}
      />
      <div className="flex-1">
        <div className="sheet-label-lg" style={{ color: 'var(--ink)' }}>
          BLADESONG
        </div>
        <div className="text-[10px]" style={{ color: 'var(--ink-faint)' }}>
          Bladesinger · {maxUses} uses per Long Rest (INT mod {signed(intMod)})
          {active && ` · ACTIVE: +10 speed, +${intMod > 0 ? '+' : ''}${intMod} AC (INT mod)`}
        </div>
      </div>

      {/* Use dots */}
      <div className="flex items-center gap-1">
        {Array.from({ length: maxUses }, (_, i) => {
          const isAvailable = i < remaining
          return (
            <div
              key={i}
              className="w-4 h-4 rounded-full border-2 transition-colors"
              style={{
                borderColor: 'var(--gold)',
                backgroundColor: isAvailable ? 'var(--gold)' : 'transparent',
                boxShadow: isAvailable ? '0 0 6px rgba(212, 169, 73, 0.5)' : 'none',
              }}
              title={isAvailable ? `Use ${i + 1} — available` : `Use ${i + 1} — spent`}
            />
          )
        })}
      </div>

      {/* Activate/Deactivate button */}
      <button
        type="button"
        onClick={toggleActive}
        disabled={!active && remaining <= 0}
        className="flex items-center gap-1 py-1.5 px-3 border transition-colors"
        style={{
          borderColor: active ? 'var(--gold)' : 'var(--rule-light)',
          color: active ? 'var(--parchment)' : 'var(--gold)',
          backgroundColor: active ? 'var(--gold)' : 'rgba(212, 169, 73, 0.10)',
          opacity: (!active && remaining <= 0) ? 0.3 : 1,
          cursor: (!active && remaining <= 0) ? 'not-allowed' : 'pointer',
        }}
        aria-pressed={active}
        title={active ? 'Deactivate Bladesong' : remaining > 0 ? 'Activate Bladesong (+10 speed, +INT mod to AC)' : 'No uses remaining'}
      >
        <span className="text-xs font-bold uppercase tracking-wider">
          {active ? 'Active' : remaining > 0 ? 'Activate' : 'No Uses'}
        </span>
      </button>

      {/* Long rest reset */}
      <button
        type="button"
        onClick={() => { setUsesUsed(0); if (active) toggleActive() }}
        className="text-[9px] uppercase font-bold tracking-wider px-2 py-1 border"
        style={{
          borderColor: 'var(--rule-light)',
          color: 'var(--ink-faint)',
        }}
        title="Reset uses on Long Rest"
      >
        Long Rest
      </button>
    </div>
  )
}
