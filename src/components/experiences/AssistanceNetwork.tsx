import { Container, StatusTag } from "@/components/ui/primitives";

const paths = [
  { name: "Employment resources", line: "Independent job-search, career and skills services", y: 44 },
  { name: "Financial counseling", line: "Independent budgeting and counseling support", y: 132 },
  { name: "Legal professionals", line: "Independent attorneys and legal-aid organizations", y: 220 },
  { name: "Hardship assistance", line: "Hardship programs and community support", y: 308 },
  { name: "Business dispute support", line: "Independent commercial dispute professionals", y: 396 },
] as const;

const SPLIT_X = 210;
const SPLIT_Y = 220;

/** The ribbon, branching: one path in, five ways onward. */
export function AssistanceNetwork({ as: H = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="connect" aria-labelledby="assist-title" className="relative overflow-hidden bg-ivory-dim py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="font-display text-lg font-bold tracking-tight text-mint-deep">Dueora Connect</p>
              <StatusTag status="future" />
            </div>
            <H id="assist-title" className="display t-section">
              Sometimes repayment starts somewhere else.
            </H>
          </div>
          <p className="self-end text-lg leading-relaxed text-muted lg:col-span-4">
            A missed payment is often a symptom. Our longer-term plan is an opt-in way to reach
            independent help with what sits behind it.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Wide screens: the branching ribbon */}
          <div className="relative hidden lg:block" style={{ height: 440 }}>
            <svg aria-hidden viewBox="0 0 560 440" preserveAspectRatio="none" className="absolute left-0 top-0 h-full w-[46%]">
              <path d={`M0,${SPLIT_Y + 9} L${SPLIT_X},${SPLIT_Y + 9}`} stroke="#102B29" strokeWidth="22" strokeLinecap="round" fill="none" />
              <path d={`M0,${SPLIT_Y} L${SPLIT_X},${SPLIT_Y}`} stroke="#B5E8C8" strokeWidth="22" strokeLinecap="round" fill="none" />
              {paths.map((p) => (
                <g key={p.name}>
                  <path d={`M${SPLIT_X},${SPLIT_Y + 4} C380,${SPLIT_Y + 4} 360,${p.y + 4} 560,${p.y + 4}`} stroke="#102B29" strokeWidth="6" fill="none" opacity="0.9" />
                  <path d={`M${SPLIT_X},${SPLIT_Y} C380,${SPLIT_Y} 360,${p.y} 560,${p.y}`} stroke="#B5E8C8" strokeWidth="6" fill="none" />
                </g>
              ))}
            </svg>
            <ul>
              {paths.map((p) => (
                <li key={p.name} className="absolute left-[48%] right-0 -translate-y-1/2" style={{ top: p.y }}>
                  <span className="block font-display text-[2rem] font-bold leading-none tracking-tight">{p.name}</span>
                  <span className="mt-1.5 block text-[15px] text-muted">{p.line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Small screens: a vertical branch */}
          <ul className="border-l-[5px] border-mint lg:hidden">
            {paths.map((p) => (
              <li key={p.name} className="relative py-4 pl-6">
                <span aria-hidden className="absolute left-0 top-8 h-[3px] w-4 bg-mint" />
                <span className="block font-display text-2xl font-bold leading-tight tracking-tight">{p.name}</span>
                <span className="mt-1 block text-[15px] text-muted">{p.line}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-14 grid gap-6 border-t border-ink/15 pt-8 text-[15px] leading-relaxed text-ink/80 sm:grid-cols-3">
          <li>
            <span className="font-semibold text-ink">Always opt-in.</span> Nobody is enrolled, and nothing is shared, without choosing it.
          </li>
          <li>
            <span className="font-semibold text-ink">Never a condition.</span> Taking part is not required for any repayment option.
          </li>
          <li>
            <span className="font-semibold text-ink">Not available yet.</span> No partnerships are active. This is the network we intend to build.
          </li>
        </ul>
      </Container>
    </section>
  );
}
