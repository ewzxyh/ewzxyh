"use client"

import { type Act, Bar, Button, Collapse, Meter, Phone, Row, Stage } from "@/components/stageshow"
import { CheckCircleIcon } from "@/components/ui/icons"
import { useI18n } from "@/lib/i18n"
import "./look.css"
import "./lotohub.css"

// The retailer photographs a lottery pool, the product reads the photo, fills in the pool and publishes it on the
// retailer's site.
type S = { read: boolean; pool: boolean; press: boolean; live: boolean }

const START: S = { read: false, pool: false, press: false, live: false }
const POSTER: S = { read: true, pool: true, press: false, live: true }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark("read")
  a.put({ read: true })
  await a.wait(950)
  a.mark("pool")
  a.put({ pool: true })
  await a.wait(1400)
  a.put({ press: true })
  await a.wait(160)
  a.mark("live")
  a.put({ press: false, live: true })
  await a.wait(3200)
  a.put({ live: false, pool: false })
  await a.wait(450)
  a.put({ read: false })
  await a.wait(900)
}

const NUMBERS = ["06", "13", "24", "35", "47", "58"]

export function LotoHubScene() {
  const { t } = useI18n()

  return (
    <Stage<S> compact={{ below: 400, height: 410, width: 358 }} className="cc-look lh" height={460} initial={START} poster={POSTER} script={script} width={420}>
      {(s, _rect, layout) => (
        <Phone className="lh-phone" time="18:02" wallpaper="#f5f5f4" width={layout === "compact" ? 310 : 340}>
          <div className="lh-app">
            <div className="lh-top">
              {/* biome-ignore lint/performance/noImgElement: a 28px vector mark inside an illustration. */}
              <img alt="" className="lh-mark" height={28} src="/brand/lotohub-mark.svg" width={28} />
              <Bar h={9} tone={2} w={96} />
            </div>

            <div className="lh-card lh-photo">
              <span aria-hidden="true" className="lh-ticket">
                <Bar h={5} tone={3} w={26} />
                <Bar h={4} tone={2} w={34} />
                <Bar h={4} tone={2} w={30} />
                <Bar h={4} tone={2} w={34} />
                <Bar h={4} tone={2} w={22} />
              </span>
              <span className="lh-photo-text">
                <span className="lh-label">{t("scene.lotohub.photo")}</span>
                <span className="lh-reading">{t("scene.lotohub.reading")}</span>
                <Meter value={s.read ? 1 : 0.06} />
              </span>
            </div>

            <Collapse open={s.pool} reveal="drop">
              <div className="lh-card lh-pool">
                <span className="lh-pool-head">
                  <span className="lh-pool-name">{t("scene.lotohub.pool")}</span>
                  <span className="lh-quotas">{t("scene.lotohub.quotas")}</span>
                </span>
                <span className="lh-balls">
                  {NUMBERS.map((number) => (
                    <span key={number}>{number}</span>
                  ))}
                </span>
                <Button
                  className="lh-publish"
                  data-live={s.live || undefined}
                  data-press={s.press || undefined}
                  icon={s.live ? <CheckCircleIcon /> : undefined}
                  size="large"
                  variant="primary"
                >
                  {s.live ? t("scene.lotohub.published") : t("scene.lotohub.publish")}
                </Button>
              </div>
            </Collapse>

            {[132, 104].map((w) => (
              <div className="lh-card" key={w}>
                <Row lead={<Bar h={36} r={10} tone={1} w={36} />} meta={<Bar h={7} tone={1} w={40} />} subtitle={<Bar h={6} tone={1} w={w - 40} />} title={<Bar h={8} tone={2} w={w} />} />
              </div>
            ))}
          </div>
        </Phone>
      )}
    </Stage>
  )
}
