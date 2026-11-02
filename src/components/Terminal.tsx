import { useState, useEffect, useRef, useCallback } from 'react'
import { DATA } from '../data'

interface Line { t: string; cls?: string }

function renderLines(lines: (Line | null)[]) {
  return lines.map((l, i) => {
    if (l == null) return <span key={i} className="term-line">&nbsp;</span>
    const t = l.t === '' ? ' ' : l.t
    return <span key={i} className={`term-line ${l.cls || ''}`}>{t}</span>
  })
}

function helpOut(): Line[] {
  return [
    { t: "AVAILABLE COMMANDS", cls: "ok" },
    { t: "  help        ─ list commands" },
    { t: "  whoami      ─ identity card" },
    { t: "  skills      ─ stack matrix" },
    { t: "  projects    ─ shipped projects" },
    { t: "  experience  ─ work history" },
    { t: "  awards      ─ hackathon wins" },
    { t: "  contact     ─ how to reach me" },
    { t: "  neofetch    ─ system info" },
    { t: "  matrix      ─ toggle scanline effect" },
    { t: "  clear       ─ wipe terminal" },
    { t: "" },
    { t: "TIP: scroll to explore the rendered portfolio below.", cls: "dim" },
  ]
}

function whoamiOut(): Line[] {
  const d = DATA.identity
  return [
    { t: `NAME       ${d.name}` },
    { t: `ROLE       ${d.role}`, cls: "ok" },
    { t: `LOCATION   ${d.location} · ${d.tz}` },
    { t: `STATUS     ${d.status}`, cls: "ok" },
    { t: "" },
    { t: d.statement, cls: "dim" },
  ]
}

function skillsOut(): Line[] {
  const out: Line[] = []
  DATA.skills.forEach((g) => {
    out.push({ t: `[${g.group}]`, cls: "ok" })
    g.items.forEach((s) => {
      const filled = Math.round(s.level / 5)
      const bar = "█".repeat(filled) + "░".repeat(20 - filled)
      out.push({ t: `  ${s.name.padEnd(20)} ${bar}  ${s.level}%  ${s.yrs}y` })
    })
    out.push({ t: "" })
  })
  return out
}

function projectsOut(): Line[] {
  const out: Line[] = [{ t: "ACTIVE DEPLOYMENTS", cls: "ok" }, { t: "" }]
  DATA.projects.forEach((p) => {
    const status = p.status === "live" ? "● LIVE   " : "● BETA   "
    out.push({ t: `  ${status} ${p.name.padEnd(18)}  ${p.tag}`, cls: p.status === "live" ? "ok" : "warn" })
  })
  return out
}

function expOut(): Line[] {
  const out: Line[] = []
  DATA.experience.forEach((e) => {
    out.push({ t: `${e.from} → ${e.to}`, cls: "dim" })
    out.push({ t: `  ${e.title}` })
    out.push({ t: `  @ ${e.org} · ${e.tag}`, cls: "ok" })
    out.push({ t: `  ${e.desc}`, cls: "dim" })
    out.push({ t: "" })
  })
  return out
}

function awardsOut(): Line[] {
  const out: Line[] = [{ t: "HACKATHON LOG", cls: "ok" }, { t: "" }]
  DATA.awards.forEach((a) => {
    out.push({ t: `  [${a.yr}]  ${a.name}` })
    out.push({ t: `           ${a.by}`, cls: "dim" })
  })
  return out
}

function contactOut(): Line[] {
  const out: Line[] = [{ t: "REACH OUT", cls: "ok" }, { t: "" }]
  DATA.links.forEach((l) => {
    out.push({ t: `  ${l.label.padEnd(10)} → ${l.val}` })
  })
  out.push({ t: "" })
  out.push({ t: "// open to: protocol work, design-engineering, hackathon collabs", cls: "dim" })
  return out
}

function neofetchOut(): Line[] {
  return [
    { t: "        ▄▄▄▄▄▄▄▄         otaiki@otfolio", cls: "ok" },
    { t: "      ▄█████████▄         ─────────────" },
    { t: "     ███████████▌         OS:       OtaikiOS v4.2 (kernel: otfolio)" },
    { t: "     ███▀▀▀▀▀████         HOST:     Minna, NG · UTC+1" },
    { t: "     ███      ███         SHELL:    bash + tmux + neovim" },
    { t: "     ███   ▄  ███         EDITOR:   nvim (lazy.nvim)" },
    { t: "     ▀██████████          STACK:    React · Solidity · Cairo · TS" },
    { t: "       █▀█▀█▀█            CHAINS:   EVM · Starknet · Celo · Base" },
    { t: "       █ █ █ █            UPTIME:   4y shipping" },
    { t: "                          STATUS:   AVAILABLE", cls: "ok" },
  ]
}

const BOOT: Line[] = [
  { t: "[ OK ]  loading otfolio.kernel ...", cls: "ok" },
  { t: "[ OK ]  mounting /skills /projects /awards ...", cls: "ok" },
  { t: "[ OK ]  hydrating identity ...", cls: "ok" },
  { t: "[ OK ]  type 'help' to explore. system ready.", cls: "ok" },
  { t: "" },
]

export default function Terminal() {
  const [history, setHistory] = useState<Line[]>([])
  const [input, setInput] = useState("")
  const [recall, setRecall] = useState<string[]>([])
  const [recallIdx, setRecallIdx] = useState(-1)
  const [booted, setBooted] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (booted) return
    if (history.length >= BOOT.length) { setBooted(true); return }
    const id = setTimeout(() => {
      setHistory((h) => h.length < BOOT.length ? [...h, BOOT[h.length]] : h)
    }, 220)
    return () => clearTimeout(id)
  }, [history.length, booted])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [history])

  const focus = () => inputRef.current?.focus()

  const runCmd = useCallback((raw: string) => {
    const cmd = raw.trim().toLowerCase()
    const tag: Line = { t: `otaiki@otfolio:~$ ${raw}`, cls: "cmd" }
    let out: Line[] = []
    switch (cmd) {
      case "": return setHistory((h) => [...h, tag])
      case "help": out = helpOut(); break
      case "whoami": case "about": out = whoamiOut(); break
      case "skills": case "stack": out = skillsOut(); break
      case "projects": case "ls": out = projectsOut(); break
      case "experience": case "xp": case "work": out = expOut(); break
      case "awards": case "wins": out = awardsOut(); break
      case "contact": case "links": out = contactOut(); break
      case "neofetch": out = neofetchOut(); break
      case "matrix":
        document.body.classList.toggle("no-scan")
        out = [{ t: "→ scanlines toggled.", cls: "ok" }]; break
      case "clear": case "cls": return setHistory([])
      default:
        out = [{ t: `command not found: ${raw}. try 'help'.`, cls: "warn" }]
    }
    setHistory((h) => [...h, tag, ...out, { t: "" }])
  }, [])

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCmd(input)
      if (input.trim()) setRecall((r) => [input, ...r].slice(0, 30))
      setInput(""); setRecallIdx(-1)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      const next = Math.min(recall.length - 1, recallIdx + 1)
      if (next >= 0 && recall[next] != null) { setInput(recall[next]); setRecallIdx(next) }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      const next = recallIdx - 1
      if (next < 0) { setInput(""); setRecallIdx(-1) } else { setInput(recall[next]); setRecallIdx(next) }
    } else if (e.key === "Tab") {
      e.preventDefault()
      const cands = ["help","whoami","skills","projects","experience","awards","contact","neofetch","matrix","clear"]
      const match = cands.find((c) => c.startsWith(input.toLowerCase()))
      if (match) setInput(match)
    }
  }

  const chips = ["help","whoami","skills","projects","awards","contact"]

  return (
    <div className="terminal" onClick={focus}>
      <div className="term-bar">
        <div className="dots">
          <span className="dot g"></span><span className="dot"></span><span className="dot"></span>
        </div>
        <span>tmux · 0:bash*</span>
        <span className="path">~/otfolio <b>$</b></span>
      </div>
      <div className="term-body" ref={bodyRef}>
        {renderLines(history)}
        {booted && (
          <div className="term-prompt-row">
            <span className="term-prompt">
              <span className="user">otaiki</span><span className="at">@</span>
              <span className="host">otfolio</span><span className="at">:</span>
              <span className="path">~</span><span className="sigil">$</span>
            </span>
            <input ref={inputRef} className="term-input" autoFocus spellCheck={false}
              value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} aria-label="terminal input" />
            <span className="caret" aria-hidden="true"></span>
          </div>
        )}
        {booted && (
          <div className="hint-chips">
            {chips.map((c) => (
              <button key={c} className="hint-chip" onClick={(e) => { e.stopPropagation(); runCmd(c); focus() }}>{c}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
