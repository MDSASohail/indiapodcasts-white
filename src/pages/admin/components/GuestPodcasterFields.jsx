// client/src/pages/admin/components/GuestPodcasterFields.jsx

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { MdPeople, MdMic } from 'react-icons/md'
import { fetchAllGuestsForDropdown } from '@store/slices/guestsSlice'
import { fetchAllTeamForDropdown }   from '@store/slices/teamSlice'

// ─── Avatar helper ────────────────────────────────────────────────────────────

function OptionAvatar({ name, photo }) {
  const src = typeof photo === 'object' ? photo?.url : photo
  const initials = name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?'
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className="w-7 h-7 rounded-full object-cover border border-border flex-shrink-0"
        onError={e => { e.target.style.display = 'none' }}
      />
    )
  }
  return (
    <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
      <span className="text-primary font-bold text-[10px] font-heading">{initials}</span>
    </div>
  )
}

// ─── Searchable select ────────────────────────────────────────────────────────

function PersonSelect({ value, onChange, options, placeholder, loading, icon: Icon, color }) {
  const selected = options.find(o => o._id === value)

  return (
    <div className="space-y-2">
      {/* Selected preview */}
      {selected && (
        <div className="flex items-center gap-3 p-3 bg-darker border border-border rounded-lg">
          <OptionAvatar name={selected.name} photo={selected.photo} />
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{selected.name}</p>
            <p className="text-muted text-xs truncate">
              {selected.designation || selected.role || ''}
              {(selected.designation || selected.role) && selected.organization ? ' · ' : ''}
              {selected.organization || ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-muted hover:text-white transition-colors text-xs flex-shrink-0 px-2 py-1 rounded border border-border hover:border-white/30"
          >
            Clear
          </button>
        </div>
      )}

      {/* Dropdown */}
      <div className="relative">
        <Icon className={`absolute left-3 top-1/2 -translate-y-1/2 ${color} text-lg pointer-events-none`} />
        <select
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          className="w-full bg-darker border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
        >
          <option value="">{loading ? 'Loading…' : placeholder}</option>
          {options.map(o => (
            <option key={o._id} value={o._id}>
              {o.name}
              {o.designation ? ` - ${o.designation}` : ''}
              {o.role        ? ` - ${o.role}`        : ''}
              {o.organization ? ` (${o.organization})` : ''}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

/**
 * Props:
 *   guestId      - current guest _id value
 *   podcasterId  - current podcaster _id value
 *   onGuestChange     - (id) => void
 *   onPodcasterChange - (id) => void
 *   required     - bool (shows * on labels)
 */
export default function GuestPodcasterFields({
  guestId,
  podcasterId,
  onGuestChange,
  onPodcasterChange,
  required = false,
}) {
  const dispatch = useDispatch()

  const { adminAll: guests, adminLoading: guestsLoading } = useSelector(s => s.guests)
  const { adminAll: team,   adminLoading: teamLoading   } = useSelector(s => s.team)

  // Fetch on mount if not already loaded
  useEffect(() => {
    if (guests.length === 0) dispatch(fetchAllGuestsForDropdown())
    if (team.length   === 0) dispatch(fetchAllTeamForDropdown())
  }, [])

  // Filter only active guests
  const activeGuests = guests.filter(g => g.isActive !== false)
  const activeTeam   = team.filter(m => m.isActive !== false)

  return (
    <div className="space-y-4 pt-2 border-t border-border mt-2">
      <p className="text-xs font-semibold text-white/60 uppercase tracking-wider flex items-center gap-2">
        <span className="flex-1 h-px bg-border" />
        People
        <span className="flex-1 h-px bg-border" />
      </p>

      {/* Guest */}
      <div>
        <label className="block text-xs font-medium text-white/80 mb-1.5 flex items-center gap-1.5">
          <MdPeople className="text-purple-400 text-sm" />
          Guest {required && <span className="text-red-400">*</span>}
        </label>
        <PersonSelect
          value={guestId}
          onChange={onGuestChange}
          options={activeGuests}
          placeholder="Select a guest…"
          loading={guestsLoading}
          icon={MdPeople}
          color="text-purple-400"
        />
      </div>

      {/* Podcaster */}
      <div>
        <label className="block text-xs font-medium text-white/80 mb-1.5 flex items-center gap-1.5">
          <MdMic className="text-primary text-sm" />
          Podcaster / Host {required && <span className="text-red-400">*</span>}
        </label>
        <PersonSelect
          value={podcasterId}
          onChange={onPodcasterChange}
          options={activeTeam}
          placeholder="Select a podcaster…"
          loading={teamLoading}
          icon={MdMic}
          color="text-primary"
        />
      </div>
    </div>
  )
}