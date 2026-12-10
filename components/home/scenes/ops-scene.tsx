"use client"

import { type Act, Bar, Row, Stage, Window } from "@/components/stageshow"
import { CheckIcon } from "@/components/ui/icons"
import { useI18n } from "@/lib/i18n"
import "./look.css"
import "./ops.css"

// A push goes live: the build runs the checks that gate the deploy, one after another, and the window says "live".
// Beside it, the agents OpenBot runs on the same server, by group, with their real counts.
type S = { active: number; steps: number; live: boolean }

const START: S = { active: -1, steps: 0, live: false }
const POSTER: S = { active: -1, steps: 3, live: true }

// What the build runs, as the API's Dockerfile does: the push, Go's checks, then the Bun tests.
const STEPS = ["git push origin main", "go vet && go test", "bun test"] as const
// Agent groups and how many agents each has (OpenBot's agent API, 10 Dec 2026).
const GROUPS = [
  ["scene.ops.g1", 8],
  ["scene.ops.g2", 8],
  ["scene.ops.g3", 5],
] as const

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark("first")
  a.put({ active: 0 })
  await a.wait(650)
  a.put({ active: 1, steps: 1 })
  await a.wait(900)
  a.put({ active: 2, steps: 2 })
  await a.wait(900)
  a.mark("live")
  a.put({ active: -1, steps: 3 })
  await a.wait(450)
  a.put({ live: true })
  await a.wait(3200)
  a.put({ live: false })
  await a.wait(350)
  a.put({ steps: 0 })
  await a.wait(900)
}

export function OpsScene() {
  const { t } = useI18n()

  return (
    <Stage<S> compact={{ below: 400, height: 384, width: 358 }} className="cc-look op" height={440} initial={START} poster={POSTER} script={script} width={520}>
      {(s) => (
        <>
          <Window
            className="cc-win op-win"
            title={t("scene.ops.deploy")}
            toolbar={
              <span className="cc-tag" data-on={s.live || undefined} data-tone="green">
                {t("scene.ops.live")}
              </span>
            }
          >
            <div className="op-list">
              {STEPS.map((step, index) => {
                const state = index < s.steps ? "done" : index === s.active ? "running" : "idle"
                return (
                  <Row
                    className="op-row"
                    data-state={state}
                    key={step}
                    lead={
                      <span className="op-step">
                        <CheckIcon size={14} strokeWidth={3} />
                      </span>
                    }
                    meta={<Bar h={6} tone={1} w={34} />}
                    subtitle={<Bar h={6} tone={1} w={96 + index * 22} />}
                    title={<span className="op-cmd">{step}</span>}
                  />
                )
              })}
              {[118, 92].map((w) => (
                <Row
                  className="op-row"
                  key={w}
                  lead={<Bar h={28} r={8} tone={1} w={28} />}
                  meta={<Bar h={6} tone={1} w={34} />}
                  subtitle={<Bar h={6} tone={1} w={w - 30} />}
                  title={<Bar h={8} tone={2} w={w} />}
                />
              ))}
            </div>
          </Window>
          <div className="cc-card op-agents">
            <p className="op-agents-head">{t("scene.ops.agents")}</p>
            <ul className="op-groups">
              {GROUPS.map(([key, count]) => (
                <li key={key}>
                  <span className="op-dot" />
                  <span className="op-name">{t(key)}</span>
                  <span className="op-count">{count}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </Stage>
  )
}
