'use client'

import { useActionState, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { submitRsvp, type RsvpState } from '@/app/actions/rsvp'
import { cn } from '@/lib/utils'

const initialState: RsvpState = { status: 'idle', message: '' }

const fieldClass =
  'w-full rounded-md border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none aria-[invalid=true]:border-destructive'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-sm text-destructive">
      {message}
    </p>
  )
}

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(submitRsvp, initialState)
  const [attending, setAttending] = useState<'yes' | 'no' | null>(null)
  const errors = state.errors ?? {}

  if (state.status === 'success') {
    return (
      <div role="status" className="arch flex flex-col items-center gap-4 border border-gold/60 bg-card px-8 pt-20 pb-12 text-center">
        <p className="font-serif text-4xl">{state.attending ? 'JazakAllahu khayran' : 'Thank you'}</p>
        <p className="text-lg">{state.name},</p>
        <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 md:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <fieldset className="flex flex-col gap-3" aria-describedby={errors.attending ? 'attending-error' : undefined}>
        <legend className="mb-1 text-sm font-medium">Will you be joining us?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { value: 'yes' as const, label: 'Joyfully accepts' },
            { value: 'no' as const, label: 'Regretfully declines' },
          ].map((option) => (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/30',
                attending === option.value ? 'border-primary bg-primary text-primary-foreground' : 'border-input hover:border-primary/50',
              )}
            >
              <input
                type="radio"
                name="attending"
                value={option.value}
                checked={attending === option.value}
                onChange={() => setAttending(option.value)}
                className="size-4 accent-gold"
              />
              {option.label}
            </label>
          ))}
        </div>
        <FieldError id="attending-error" message={errors.attending} />
      </fieldset>

      {attending === 'yes' && (
        <div className="grid gap-6 sm:grid-cols-2">
          <fieldset className="flex flex-col gap-3" aria-describedby={errors.events ? 'events-error' : undefined}>
            <legend className="mb-1 text-sm font-medium">Attending</legend>
            {[
              { value: 'nikkah', label: 'Nikkah · 1:00 PM' },
              { value: 'walima', label: 'Walima · 6:30 PM' },
            ].map((event) => (
              <label key={event.value} className="flex cursor-pointer items-center gap-3">
                <input type="checkbox" name="events" value={event.value} defaultChecked className="size-4 accent-gold" />
                {event.label}
              </label>
            ))}
            <FieldError id="events-error" message={errors.events} />
          </fieldset>
          <div className="flex flex-col gap-2">
            <label htmlFor="guests" className="text-sm font-medium">
              Number in your party
            </label>
            <select
              id="guests"
              name="guests"
              defaultValue="1"
              aria-invalid={!!errors.guests}
              aria-describedby={errors.guests ? 'guests-error' : undefined}
              className={fieldClass}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'guest' : 'guests'}
                </option>
              ))}
            </select>
            <FieldError id="guests-error" message={errors.guests} />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="note" className="text-sm font-medium">
          A note for the couple <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows={4}
          maxLength={500}
          placeholder="Dietary needs, duas, or warm wishes"
          aria-invalid={!!errors.note}
          aria-describedby={errors.note ? 'note-error' : undefined}
          className={cn(fieldClass, 'resize-none leading-relaxed')}
        />
        <FieldError id="note-error" message={errors.note} />
      </div>

      {state.status === 'error' && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm tracking-widest text-primary-foreground uppercase transition-colors hover:bg-primary/90 disabled:opacity-70"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {pending ? 'Sending' : 'Send RSVP'}
      </button>
    </form>
  )
}
