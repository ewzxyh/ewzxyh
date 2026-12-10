"use client"

import { type Act, Avatar, Bar, Collapse, Row, Stage, States, Window } from "@/components/stageshow"
import { CheckCircleIcon, QrCodeIcon, WhatsappIcon } from "@/components/ui/icons"
import { useI18n } from "@/lib/i18n"
import "./look.css"
import "./casepay.css"

// A PIX charge is paid, the sale lands in the day's list and the customer is told: the product's one flow.
type S = { paid: boolean; sale: boolean; told: boolean }

const START: S = { paid: false, sale: false, told: false }
const POSTER: S = { paid: true, sale: true, told: true }

async function script(a: Act<S>) {
  await a.wait(1100)
  a.mark("paid")
  a.put({ paid: true })
  await a.wait(650)
  a.mark("sale")
  a.put({ sale: true })
  await a.wait(800)
  a.put({ told: true })
  await a.wait(3000)
  a.put({ sale: false, told: false })
  await a.wait(500)
  a.put({ paid: false })
  await a.wait(1000)
}

const OLD = [
  { amount: 58, name: 104 },
  { amount: 46, name: 88 },
  { amount: 52, name: 120 },
  { amount: 40, name: 96 },
  { amount: 56, name: 78 },
  { amount: 44, name: 112 },
] as const

export function CasePayScene() {
  const { t } = useI18n()
  const status = {
    paid: (
      <span className="cy-status" data-paid>
        <CheckCircleIcon size={14} />
        {t("scene.casepay.paid")}
      </span>
    ),
    waiting: <span className="cy-status">{t("scene.casepay.waiting")}</span>,
  }

  return (
    <Stage<S> compact={{ below: 400, height: 330, width: 358 }} className="cc-look cy" height={440} initial={START} poster={POSTER} script={script} width={520}>
      {(s) => (
        <>
          <Window className="cc-win cy-win" title={t("scene.casepay.sales")}>
            <div className="cy-list">
              <Collapse from="above" open={s.sale} reveal="drop">
                <Row
                  className="cy-row"
                  lead={<Avatar name="Ana Paula" size={32} />}
                  meta={<span className="cy-amount">R$ 25,00</span>}
                  subtitle={
                    <span className="cy-told" data-on={s.told || undefined}>
                      <WhatsappIcon strokeWidth={2} />
                      {t("scene.casepay.notified")}
                    </span>
                  }
                  title="Ana Paula"
                />
              </Collapse>
              {OLD.map((row) => (
                <Row
                  className="cy-row"
                  key={row.name}
                  lead={<Bar h={32} r={16} tone={1} w={32} />}
                  meta={<Bar h={7} tone={2} w={row.amount} />}
                  subtitle={<Bar h={6} tone={1} w={64} />}
                  title={<Bar h={8} tone={2} w={row.name} />}
                />
              ))}
            </div>
          </Window>
          <div className="cc-card cy-charge" data-paid={s.paid || undefined}>
            <span className="cy-qr">
              <QrCodeIcon size={24} />
            </span>
            <span className="cy-charge-text">
              <span className="cy-charge-label">{t("scene.casepay.charge")}</span>
              <span className="cy-charge-amount">R$ 25,00</span>
            </span>
            <States align="end" states={status} value={s.paid ? "paid" : "waiting"} />
          </div>
        </>
      )}
    </Stage>
  )
}
