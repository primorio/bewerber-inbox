import { useRef, useState } from 'react'
import { Loader2, Upload } from 'lucide-react'
import { api } from '../lib/api'

interface Props {
  /** Ob gerade ein Stand geöffnet ist, der beim Laden ersetzt wird. */
  replacesCurrent: boolean
  className: string
}

/** Lädt eine zuvor heruntergeladene Datenbank (abgabe-….db) als aktuellen Stand. */
export function ImportButton({ replacesCurrent, className }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function load(file: File) {
    setError(null)
    if (
      replacesCurrent &&
      !window.confirm(
        `„${file.name}“ laden?\n\nDein aktueller Stand wird ersetzt. Eine Sicherung davon bleibt im Ordner „data“ liegen.`,
      )
    ) {
      return
    }
    setBusy(true)
    try {
      await api.importDb(file)
      // Komplett neu laden, damit kein offener Entwurf in den geladenen Stand gespeichert wird.
      window.location.replace('/inbox')
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }

  return (
    <>
      <button type="button" disabled={busy} onClick={() => input.current?.click()} className={className}>
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />} Stand aus Datei laden
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm text-flag">
          {error}
        </p>
      )}
      <input
        ref={input}
        type="file"
        accept=".db"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) void load(file)
        }}
      />
    </>
  )
}
