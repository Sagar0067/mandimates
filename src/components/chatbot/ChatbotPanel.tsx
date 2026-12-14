import { useCropProfit, useFarm, useFinanceSummary } from '@/context/FarmContext'
import { useI18n } from '@/context/LanguageContext'
import { replyTo, type ChatMessage } from '@/components/chatbot/engine'
import { Button } from '@/components/ui/button'
import { crops } from '@/data/mock'
import { askGemini } from '@/services/gemini'
import { Mic, Volume2, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export function ChatbotPanel({ embedded = false }: { embedded?: boolean }) {
  const { tr, lang } = useI18n()
  const { stock, payments, bookings } = useFarm()
  const profits = useCropProfit()
  const finance = useFinanceSummary()
  const location = useLocation()
  const [open, setOpen] = useState(embedded)
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'hi',
      role: 'assistant',
      text: 'Namaste. I am MandiMitra, your farming assistant. Ask about prices, buyers, stock or profit.',
      source: 'AI RECOMMENDATION',
    },
  ])
  const recRef = useRef<{ start: () => void } | null>(null)

  const ctx = useMemo(() => {
    const tomato = stock.find((s) => s.cropId === 'tomato')
    const top = [...profits].sort((a, b) => b.netProfit - a.netProfit)[0]
    const next = bookings[0]
    return {
      tomatoStock: tomato?.availableKg ?? 0,
      tomatoProfit: profits.find((p) => p.cropId === 'tomato')?.netProfit ?? 0,
      nextBooking: next ? `${next.marketName}, ${next.date}, ${next.slot}, token ${next.token}` : 'No booking',
      abcPaid: payments.some((p) => p.buyerName.includes('ABC') && p.status === 'Paid'),
      topCrop: crops.find((c) => c.id === top?.cropId)?.name ?? 'Tomato',
    }
  }, [stock, profits, bookings, payments])

  const send = (text: string) => {
    if (!text.trim() || busy) return
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', text }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setBusy(true)
    const fallback = replyTo(text, lang, location.pathname, ctx)
    const system = `You are MandiMitra, a farming assistant for Mandimates in India.
Answer in the farmer's language (${lang}). Be concise and practical.
Use rupees (₹) and kg. Never guarantee profit or buyer payments.
Farm snapshot: tomato stock ${ctx.tomatoStock} kg; tomato profit ~₹${ctx.tomatoProfit}; next booking ${ctx.nextBooking}; ABC Foods paid=${ctx.abcPaid}; top crop ${ctx.topCrop}.
Finance: net profit ₹${finance.netProfit}, gross margin ${finance.grossMargin.toFixed(1)}%, EBITDA ₹${finance.ebitda}, net margin ${finance.netMargin.toFixed(1)}%.
Current page: ${location.pathname}.
Prefer live mandi prices and farm records when relevant.`
    const history = [...messages, userMsg].filter((m) => m.id !== 'hi').map((m) => ({ role: m.role, text: m.text }))
    askGemini(system, history, text)
      .then((aiText) => {
        setMessages((m) => [
          ...m,
          { id: crypto.randomUUID(), role: 'assistant', text: aiText, source: 'AI RECOMMENDATION', actions: fallback.actions },
        ])
      })
      .catch(() => {
        setMessages((m) => [...m, fallback])
      })
      .finally(() => setBusy(false))
  }

  const speak = (text: string) => {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-IN'
    window.speechSynthesis.speak(u)
  }

  const startVoice = () => {
    const w = window as Window & {
      SpeechRecognition?: new () => {
        lang: string
        start: () => void
        onresult: ((ev: { results: { 0: { 0: { transcript: string } } } }) => void) | null
        onend: (() => void) | null
      }
      webkitSpeechRecognition?: new () => {
        lang: string
        start: () => void
        onresult: ((ev: { results: { 0: { 0: { transcript: string } } } }) => void) | null
        onend: (() => void) | null
      }
    }
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition
    if (!SR) {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: 'assistant', text: 'Voice input is not available on this browser. Please type your question.' },
      ])
      return
    }
    const rec = new SR()
    rec.lang = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-IN'
    rec.onresult = (e) => {
      const said = e.results[0][0].transcript
      send(said)
    }
    rec.onend = () => setListening(false)
    recRef.current = rec
    setListening(true)
    rec.start()
  }

  const panel = (
    <div className={embedded ? 'flex h-[70vh] flex-col' : 'flex h-[min(72vh,640px)] w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl border border-leaf-100 bg-white shadow-2xl'}>
      <div className="flex items-center justify-between bg-leaf-700 px-4 py-3 text-white">
        <div>
          <p className="font-display font-bold">MandiMitra 🌾</p>
          <p className="text-xs text-leaf-100">{tr('assistantSub')}</p>
        </div>
        {!embedded && (
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-10 w-10 place-items-center">
            <X />
          </button>
        )}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.map((m) => (
          <div key={m.id} className={m.role === 'user' ? 'ml-8 rounded-2xl bg-leaf-600 px-3 py-2 text-sm text-white' : 'mr-4 rounded-2xl bg-leaf-50 px-3 py-2 text-sm'}>
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.source && m.role === 'assistant' && (
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-leaf-800/70">{m.source}</p>
            )}
            {m.actions?.length ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {m.actions.map((a) => (
                  <Link key={a.to} to={a.to} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-leaf-800 shadow">
                    {a.label}
                  </Link>
                ))}
              </div>
            ) : null}
            {m.role === 'assistant' && (
              <button type="button" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-leaf-700" onClick={() => speak(m.text)}>
                <Volume2 className="h-3.5 w-3.5" /> {tr('listen')}
              </button>
            )}
          </div>
        ))}
        {busy && <p className="mr-4 rounded-2xl bg-leaf-50 px-3 py-2 text-sm text-leaf-800/70">MandiMitra is thinking…</p>}
      </div>
      <form
        className="flex gap-2 border-t border-leaf-100 p-3"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <button type="button" onClick={startVoice} className={`grid h-11 w-11 place-items-center rounded-xl ${listening ? 'bg-red-100 text-red-700' : 'bg-leaf-100 text-leaf-800'}`} aria-label={tr('speak')}>
          <Mic className="h-5 w-5" />
        </button>
        <input value={input} onChange={(e) => setInput(e.target.value)} className="h-11 flex-1 rounded-xl border border-leaf-200 px-3" placeholder="आज टोमॅटोचा भाव कुठे जास्त आहे?" />
        <Button type="submit" disabled={busy}>{tr('send')}</Button>
      </form>
    </div>
  )

  if (embedded) return panel
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-leaf-700 px-4 font-semibold text-white shadow-lg lg:bottom-6"
      >
        💬 {tr('askMandi')}
      </button>
      {open && <div className="fixed bottom-24 right-4 z-50 lg:bottom-24">{panel}</div>}
    </>
  )
}
