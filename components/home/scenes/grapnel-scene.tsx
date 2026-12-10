"use client"

import { type Act, Bar, Bubble, Row, Stage, Thread, Window } from "@/components/stageshow"
import { CheckIcon, WhatsappIcon } from "@/components/ui/icons"
import { useI18n } from "@/lib/i18n"
import "./look.css"
import "./grapnel.css"

// A customer writes on WhatsApp and an AI agent answers through Grapnel's MCP server: three real tool calls, then
// the reply in the chat.
type S = { active: number; calls: number; done: boolean; reply: 0 | 1 | 2 }

const START: S = { active: -1, calls: 0, done: false, reply: 0 }
const POSTER: S = { active: -1, calls: 3, done: true, reply: 2 }

// Tool names as the MCP server lists them.
const TOOLS = ["list_chats", "read_chat_messages", "send_text"] as const

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark("first")
  a.put({ active: 0 })
  await a.wait(650)
  a.put({ active: 1, calls: 1 })
  await a.wait(750)
  a.put({ active: 2, calls: 2, reply: 1 })
  await a.wait(950)
  a.mark("sent")
  a.put({ active: -1, calls: 3, reply: 2 })
  await a.wait(650)
  a.put({ done: true })
  await a.wait(3200)
  a.put({ done: false, reply: 0 })
  await a.wait(350)
  a.put({ calls: 0 })
  await a.wait(900)
}

export function GrapnelScene() {
  const { t } = useI18n()

  return (
    <Stage<S> compact={{ below: 400, height: 384, width: 358 }} className="cc-look gp" height={440} initial={START} poster={POSTER} script={script} width={520}>
      {(s) => (
        <>
          <Window
            className="cc-win gp-win"
            title={t("scene.grapnel.agent")}
            toolbar={
              <span className="cc-tag" data-on={s.done || undefined} data-tone="green">
                {t("scene.grapnel.done")}
              </span>
            }
          >
            <div className="gp-list">
              {TOOLS.map((tool, index) => {
                const state = index < s.calls ? "done" : index === s.active ? "running" : "idle"
                return (
                  <Row
                    className="gp-row"
                    data-state={state}
                    key={tool}
                    lead={
                      <span className="gp-step">
                        <CheckIcon size={14} strokeWidth={3} />
                      </span>
                    }
                    meta={<Bar h={6} tone={1} w={34} />}
                    subtitle={<Bar h={6} tone={1} w={96 + index * 22} />}
                    title={<span className="gp-tool">{tool}</span>}
                  />
                )
              })}
              {[118, 92].map((w) => (
                <Row
                  className="gp-row"
                  key={w}
                  lead={<Bar h={28} r={8} tone={1} w={28} />}
                  meta={<Bar h={6} tone={1} w={34} />}
                  subtitle={<Bar h={6} tone={1} w={w - 30} />}
                  title={<Bar h={8} tone={2} w={w} />}
                />
              ))}
            </div>
          </Window>
          <div className="cc-card gp-chat">
            <div className="gp-chat-head">
              <span className="gp-wa">
                <WhatsappIcon strokeWidth={2} />
              </span>
              <Bar h={8} tone={2} w={84} />
            </div>
            <Thread className="gp-thread">
              <Bubble from="them">{t("scene.grapnel.customer")}</Bubble>
              {s.reply > 0 ? (
                <Bubble from="me" typing={s.reply === 1}>
                  {t("scene.grapnel.reply")}
                </Bubble>
              ) : null}
            </Thread>
          </div>
        </>
      )}
    </Stage>
  )
}
