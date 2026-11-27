'use client'

import { useCharacter } from '@/store/character-store'
import {
  abilityModifier,
  proficiencyBonusByLevel,
  passivePerception,
  signed,
} from '@/lib/dnd'

/**
 * The 5-cell horizontal stat bar that appears below the identity header
 * on page 1: PROFICIENCY BONUS, INITIATIVE, SPEED, SIZE,
 * PASSIVE PERCEPTION.
 *
 * PROFICIENCY BONUS is auto-derived from level.
 * INITIATIVE is auto-derived from DEX modifier.
 * PASSIVE PERCEPTION is auto-derived from 10 + WIS mod + (PB if Perception is proficient).
 * SPEED and SIZE are editable.
 */
export function StatsBar() {
  const sheet = useCharacter((s) => s.sheet)
  const setField = useCharacter((s) => s.setField)

  // --- Derived values ---
  const level = typeof sheet.level === 'number' ? sheet.level : 1
  const prof = proficiencyBonusByLevel(level)

  const dexScore = typeof sheet.abilities.dex.score === 'number' ? sheet.abilities.dex.score : 10
  const dexMod = abilityModifier(dexScore)

  const wisScore = typeof sheet.abilities.wis.score === 'number' ? sheet.abilities.wis.score : 10
  const wisMod = abilityModifier(wisScore)
  const perceptionProficient = sheet.skills.perception.proficient
  const pp = passivePerception(wisMod, prof, perceptionProficient)

  // Initiative = DEX modifier + (proficiency bonus if Alert feat is active).
  const initiative = dexMod + (sheet.alertFeat ? prof : 0)

  // Speed = base speed + 10 if Bladesong is active.
  const baseSpeed = parseInt(sheet.speed, 10)
  const speed = (Number.isNaN(baseSpeed) ? 30 : baseSpeed) + (sheet.bladesongActive ? 10 : 0)

  // Read-only derived cells
  const derivedCells: { label: string; value: string; title: string }[] = [
    { label: 'PROFICIENCY BONUS', value: signed(prof), title: 'Auto-derived from level' },
    {
      label: 'INITIATIVE',
      value: signed(initiative),
      title: sheet.alertFeat
        ? `DEX mod ${signed(dexMod)} + Alert feat PB ${signed(prof)} = ${signed(initiative)}`
        : 'Auto-derived from DEX modifier (toggle Alert feat to add PB)',
    },
    { label: 'PASSIVE PERCEPTION', value: String(pp), title: '10 + WIS mod + (PB if Perception proficient)' },
  ]

  // Editable cells (Speed gets +10 when Bladesong is active, shown as read-only display)
  const editableCells: { label: string; value: string; onChange: (v: string) => void; title?: string; readOnly?: boolean }[] = [
    {
      label: 'SPEED',
      value: String(speed),
      onChange: (v) => setField('speed', v),
      title: sheet.bladesongActive
        ? `Base ${sheet.speed || 30} + Bladesong +10 = ${speed}`
        : undefined,
      readOnly: sheet.bladesongActive,
    },
    { label: 'SIZE', value: sheet.size, onChange: (v) => setField('size', v) },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-1.5">
      {derivedCells.map((c) => (
        <div
          key={c.label}
          className="sheet-panel flex flex-col items-center justify-center py-1.5 px-1"
        >
          <div className="sheet-label">{c.label}</div>
          <div
            className="text-base font-extrabold mt-0.5"
            style={{ color: 'var(--ink)' }}
            aria-label={c.label}
            title={c.title}
          >
            {c.value}
          </div>
        </div>
      ))}
      {editableCells.map((c) => (
        <div
          key={c.label}
          className="sheet-panel flex flex-col items-center justify-center py-1.5 px-1"
        >
          <div className="sheet-label">{c.label}</div>
          {c.readOnly ? (
            <div
              className="text-base font-extrabold mt-0.5"
              style={{ color: 'var(--gold)' }}
              aria-label={c.label}
              title={c.title}
            >
              {c.value}
            </div>
          ) : (
            <input
              type="text"
              value={c.value}
              onChange={(e) => c.onChange(e.target.value)}
              className="w-full bg-transparent border-0 outline-none text-center text-base font-extrabold mt-0.5"
              style={{ color: 'var(--ink)' }}
              aria-label={c.label}
            />
          )}
        </div>
      ))}
    </div>
  )
}
