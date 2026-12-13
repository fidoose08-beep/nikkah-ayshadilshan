'use server'

export type RsvpState = {
  status: 'idle' | 'success' | 'error'
  message: string
  errors?: Partial<Record<'name' | 'email' | 'attending' | 'guests' | 'events' | 'note', string>>
  name?: string
  attending?: boolean
}

const EVENTS = ['nikkah', 'walima'] as const
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const attendingRaw = String(formData.get('attending') ?? '')
  const guestsRaw = String(formData.get('guests') ?? '1')
  const note = String(formData.get('note') ?? '').trim()
  const events = formData
    .getAll('events')
    .map(String)
    .filter((e): e is (typeof EVENTS)[number] => (EVENTS as readonly string[]).includes(e))

  const errors: RsvpState['errors'] = {}

  if (name.length < 2 || name.length > 100) errors.name = 'Please enter your full name.'
  if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = 'Please enter a valid email address.'
  if (attendingRaw !== 'yes' && attendingRaw !== 'no') errors.attending = 'Please let us know if you can attend.'

  const attending = attendingRaw === 'yes'
  const guests = Number(guestsRaw)
  if (attending) {
    if (!Number.isInteger(guests) || guests < 1 || guests > 6) errors.guests = 'Party size must be between 1 and 6.'
    if (events.length === 0) errors.events = 'Select at least one event.'
  }
  if (note.length > 500) errors.note = 'Please keep your message under 500 characters.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please review the highlighted fields.', errors }
  }

  // No database is connected yet, so responses are validated but not stored.
  // Connect a database (e.g. Neon) and insert the RSVP here to keep responses.

  return {
    status: 'success',
    name: name.split(' ')[0],
    attending,
    message: attending
      ? 'Your RSVP has been received. We cannot wait to celebrate with you.'
      : 'Thank you for letting us know. You will be in our duas.',
  }
}
