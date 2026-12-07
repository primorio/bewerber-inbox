import { generateHTML, generateJSON } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'

/** Was eine Antwort enthalten darf. Gilt für den Editor und für die Anzeige. */
export const replyExtensions = [
  StarterKit.configure({ link: { openOnClick: false, autolink: true } }),
  Image.configure({ allowBase64: true }),
]

/**
 * Lässt nur durch, was der Editor selbst erzeugen kann. Nötig, weil Antworten aus einer
 * geladenen Datei stammen können und sonst fremde Skripte ausgeführt würden.
 */
export const sanitizeReply = (html: string) => generateHTML(generateJSON(html, replyExtensions), replyExtensions)
