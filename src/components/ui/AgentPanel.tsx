import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { experience, profile, projects, skillGroups } from '../../data/portfolio'
import { AgentMascot } from './AgentMascot'

type Step =
  | { kind: 'tool'; call: string; result: string }
  | { kind: 'answer'; text: ReactNode }

type Prompt = { id: string; question: string; steps: Step[] }

const current = experience.find((item) => item.current) ?? experience[0]
const best = projects[0]
const skillCount = skillGroups.reduce((sum, group) => sum + group.skills.length, 0)

// Every answer is built from portfolio.ts, so the panel never says anything the page doesn't.
const prompts: Prompt[] = [
  {
    id: 'now',
    question: "What's Ankit working on?",
    steps: [
      { kind: 'tool', call: 'experience.current()', result: current.company },
      {
        kind: 'answer',
        text: `${current.role} at ${current.company} since ${current.period.split(' –')[0]}. Before that, iOS development at Infosys.`,
      },
    ],
  },
  {
    id: 'project',
    question: 'Show me his best project',
    steps: [
      { kind: 'tool', call: 'projects.featured()', result: `${projects.filter((p) => p.featured).length} found` },
      { kind: 'tool', call: 'projects.top()', result: best.title },
      {
        kind: 'answer',
        text: (
          <>
            {best.title}. {best.summary[0]}{' '}
            <a href="#projects">See all projects</a>
          </>
        ),
      },
    ],
  },
  {
    id: 'stack',
    question: 'What does he build with?',
    steps: [
      { kind: 'tool', call: 'skills.list()', result: `${skillCount} skills` },
      {
        kind: 'answer',
        text: 'Spring Boot, Node.js and Next.js for backends, SwiftUI for iOS, and Python with FastAPI for AI work.',
      },
    ],
  },
  {
    id: 'resume',
    question: 'Can I get his resume?',
    steps: [
      { kind: 'tool', call: 'resume.fetch()', result: 'PDF, 1 page' },
      {
        kind: 'answer',
        text: (
          <>
            Here it is:{' '}
            <a href={profile.resumePath} download="Ankit-Bansal-Resume.pdf">
              Ankit-Bansal-Resume.pdf
            </a>
          </>
        ),
      },
    ],
  },
]

// shown: 1 = question visible, 2..n+1 = steps visible, n+2 = finished (stamp)
const totalFor = (prompt: Prompt) => prompt.steps.length + 2

const pop = {
  initial: { opacity: 0, y: 10, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: 'spring' as const, stiffness: 380, damping: 26 },
}

export const AgentPanel = () => {
  const reduceMotion = useReducedMotion()
  const [promptId, setPromptId] = useState(prompts[0].id)
  const [shown, setShown] = useState(0)

  const prompt = prompts.find((p) => p.id === promptId) ?? prompts[0]
  const total = totalFor(prompt)
  const done = reduceMotion || shown >= total
  const visible = reduceMotion ? total : shown

  useEffect(() => {
    if (reduceMotion || shown >= total) return
    const next = prompt.steps[shown - 1]
    // first step waits for the hero entrance; answers take a beat longer than tool calls
    const delay = shown === 0 ? 1000 : next?.kind === 'answer' ? 900 : 650
    const timer = window.setTimeout(() => setShown((s) => s + 1), delay)
    return () => window.clearTimeout(timer)
  }, [prompt, reduceMotion, shown, total])

  const ask = (id: string) => {
    setPromptId(id)
    setShown(1)
  }

  const askNext = () => {
    const index = prompts.findIndex((p) => p.id === prompt.id)
    ask(prompts[(index + 1) % prompts.length].id)
  }

  return (
    <div className="agent">
      <div className="agent-head">
        <p className="agent-title">Ask my agent</p>
        <p className="agent-status">
          <span className={done ? 'agent-dot' : 'agent-dot is-busy'} aria-hidden="true" />
          {done ? 'Ready' : 'Working'}
        </p>
      </div>

      <div className="agent-stage">
        <div className="speedlines" aria-hidden="true" />
        <AgentMascot busy={!done && shown >= 1} onPoke={askNext} />
      </div>

      <div className="agent-log" aria-live="polite">
        <AnimatePresence mode="popLayout">
          <motion.div key={prompt.id} className="agent-run" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            {visible >= 1 && (
              <motion.p className="bubble bubble-user" {...pop}>
                {prompt.question}
              </motion.p>
            )}

            {prompt.steps.map((step, i) =>
              visible >= i + 2 ? (
                step.kind === 'tool' ? (
                  <motion.p key={step.call} className="narration" {...pop}>
                    <code>{step.call}</code>
                    <span className="narration-result">{step.result}</span>
                  </motion.p>
                ) : (
                  <motion.p key="answer" className="bubble bubble-agent" {...pop}>
                    {step.text}
                  </motion.p>
                )
              ) : null,
            )}

            {visible >= 1 && visible <= prompt.steps.length && (
              <p className="bubble bubble-agent bubble-typing" aria-label="Agent is working">
                <span /><span /><span />
              </p>
            )}

            {done && visible >= 1 && (
              <motion.span
                className="stamp"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: -8 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                完了
              </motion.span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="agent-prompts" role="group" aria-label="Questions to ask">
        {prompts.map((p) => (
          <button
            key={p.id}
            type="button"
            className="agent-chip"
            aria-pressed={p.id === promptId}
            onClick={() => ask(p.id)}
          >
            {p.question}
          </button>
        ))}
      </div>
    </div>
  )
}
