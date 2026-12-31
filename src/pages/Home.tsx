import React from "react";
import Link from "../components/AppLink";
import SEO from "../components/SEO";
import { ServiceIcon } from "../components/icons";
import { Accordion, ArrowLink, CTABand, SectionHead } from "../components/ui";
import { blogPosts } from "../data/blogPosts";
import { services } from "../data/services";
import { site } from "../data/site";
import { openConsult } from "../lib/consult";

const heroValues = [
  { value: "4", unit: "곳", label: "이용 창구", note: "수단마다 다른 창구" },
  { value: "24", unit: "시간", label: "상담 접수", note: "채널톡 1:1" },
  { value: "1:1", unit: "", label: "조건 확인", note: "확인한 뒤 안내" },
  { value: "0", unit: "원", label: "상담 비용", note: "진행 전까지 무료" },
];

const steps = [
  {
    no: "01",
    title: "상황 말하기",
    body: "무엇을 하려는지 한 줄로 적고 성함과 연락처를 남겨 주세요. 상담창이 바로 열립니다.",
  },
  {
    no: "02",
    title: "가진 것·결제 수단 확인",
    body: "이미 가진 상품권을 정리하는 것인지, 결제해서 살 것인지에 따라 확인할 항목이 갈립니다. 사진이나 링크로 보여주셔도 됩니다.",
  },
  {
    no: "03",
    title: "조건 먼저 안내",
    body: "가능한지, 어떤 순서로 진행하는지, 무엇이 필요한지 먼저 말씀드립니다. 확인되지 않은 부분은 확정해서 말하지 않습니다.",
  },
  {
    no: "04",
    title: "동의한 뒤 진행",
    body: "안내받은 조건을 확인하고 동의하셨을 때만 다음 단계로 넘어갑니다.",
  },
];

const promises = [
  {
    title: "출처가 확인되지 않으면 진행하지 않습니다",
    body: "출처를 확인할 수 없는 상품권, 다른 사람 명의의 결제, 부정하게 취득한 것으로 의심되는 거래는 상담 단계에서 멈춥니다.",
  },
  {
    title: "금액과 조건은 확인한 뒤에 말씀드립니다",
    body: "사이트에 수수료나 처리 시간을 미리 적어 두지 않습니다. 상품과 상태를 확인한 뒤 조건을 안내하고 동의를 받습니다.",
  },
  {
    title: "꼭 필요한 정보만 여쭙습니다",
    body: "성함과 연락처, 진행에 꼭 필요한 최소한의 정보만 확인합니다. 주민등록번호나 비밀번호는 묻지 않습니다.",
  },
];

const moments = [
  {
    title: "쓰지 않은 상품권이 남아 있다면",
    body: "발행사와 잔액, 남은 사용 기간부터 확인하고 정리하는 순서를 안내합니다.",
  },
  {
    title: "휴대폰 결제 한도가 궁금하다면",
    body: "이번 달에 얼마나 썼고 한도가 얼마나 남았는지 확인하는 방법부터 알려드립니다.",
  },
  {
    title: "카드 할부로 결제할지 고민 중이라면",
    body: "할부 개월 수와 수수료를 더한 총액을 먼저 계산해 드립니다.",
  },
  {
    title: "게임 재화를 결제하기 전이라면",
    body: "스토어 계정 상태와 환불 기준을 함께 확인합니다.",
  },
];

const homeFaq = [
  {
    q: "상담 비용이 있나요?",
    a: "아니요, 상담과 조건 안내까지는 비용이 들지 않습니다. 어떤 수단으로 할지 정하지 못한 상태에서 물어보셔도 괜찮습니다.",
  },
  {
    q: "상담을 시작하려면 무엇을 준비해야 하나요?",
    a: "성함과 연락처면 충분합니다. 하려는 일을 한 줄로 적어 주시면 맞는 창구로 연결해 드립니다.",
  },
  {
    q: "어떤 상품권을 확인할 수 있나요?",
    a: "모바일 상품권과 기프트카드, 문화·도서 상품권을 주로 다룹니다. 발행사와 잔액, 남은 기간에 따라 가능한 범위가 달라집니다.",
  },
  {
    q: "금액과 조건은 어떻게 정해지나요?",
    a: "상황을 확인한 다음에 말씀드립니다. 통신사와 카드사, 발행사 정책에 따라 달라서 사이트에 미리 적어 두지 않습니다.",
  },
];

const HeroConsultCard: React.FC = () => {
  const [pulsing, setPulsing] = React.useState(false);
  const pulseTimer = React.useRef<number | null>(null);

  React.useEffect(
    () => () => {
      if (pulseTimer.current) window.clearTimeout(pulseTimer.current);
    },
    [],
  );

  /** 클릭·엔터: 반동 효과를 재생하며 채널톡 상담 연결 */
  const handleConsult = () => {
    setPulsing(false);
    window.requestAnimationFrame(() => {
      setPulsing(true);
      if (pulseTimer.current) window.clearTimeout(pulseTimer.current);
      pulseTimer.current = window.setTimeout(() => setPulsing(false), 740);
    });
    openConsult();
  };

  return (
    <div className="mx-auto w-full max-w-[420px] animate-fade lg:max-w-none">
      <button
        type="button"
        aria-label={`${site.name} 채널톡 1:1 상담 연결`}
        onClick={handleConsult}
        className={`group relative block w-full cursor-pointer select-none border-0 bg-transparent p-0 text-left transition-transform duration-300 ease-out hover:scale-[1.02] focus-visible:scale-[1.02] active:scale-[0.995] ${
          pulsing ? "animate-consult-bounce" : ""
        }`}
      >
        {/* 바깥 프레임 */}
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-[22px] border border-line bg-gradient-to-b from-white/80 to-transparent transition-colors duration-300 group-hover:border-violet/40"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-2 rounded-[20px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
            pulsing ? "animate-consult-glow" : ""
          }`}
          style={{ boxShadow: "0 0 0 1px rgba(79,70,229,0.3), 0 34px 74px -32px rgba(15,23,42,0.45)" }}
        />

        <div className="relative overflow-hidden rounded-2xl border border-night-soft/60 bg-gradient-to-b from-night-soft to-night shadow-[0_44px_84px_-48px_rgba(10,14,26,0.6)] transition-shadow duration-300 group-hover:shadow-[0_48px_90px_-44px_rgba(79,70,229,0.5)]">
          <span aria-hidden="true" className="grid-bg-dark absolute inset-0 opacity-70" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-60 w-60 rounded-full opacity-80"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(10,14,26,0) 70%)" }}
          />

          <div className="relative flex items-start justify-between px-6 pt-6">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-sky-light">
                Consult ticket
              </p>
              <p className="mt-2 text-[13.5px] font-semibold text-white">상담 접수증</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10.5px] font-medium text-white/85">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              24시간 접수
            </span>
          </div>

          <div className="relative mt-4 px-6">
            <img
              src="/gongryong-mascot-cut.webp"
              alt={`${site.name} 마스코트`}
              width={900}
              height={900}
              className="mx-auto h-[228px] w-auto object-contain drop-shadow-[0_20px_34px_rgba(0,0,0,0.5)] sm:h-[262px]"
              loading="eager"
            />
          </div>

          <div className="relative border-t border-white/10 bg-night-deep/70 px-6 pb-5 pt-4">
            <div className="my-1 border-t border-dashed border-white/15" />
            <dl className="mt-3 space-y-2 text-[12px]">
              {[
                ["이용 안내", "상품권 · 결제 · 게임재화 4종"],
                ["상담 비용", "무료"],
                ["연결 채널", "채널톡 1:1 · 24시간"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4">
                  <dt className="text-white/60">{k}</dt>
                  <dd className="text-right font-medium text-white/90">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">Click to connect</span>
              <span className="num text-[11px] tabular-nums text-white/70">{site.phone}</span>
            </div>
          </div>
        </div>

        <span className="mt-4 flex items-center justify-center gap-1.5 text-[12px] font-semibold text-ink-muted transition-colors duration-300 group-hover:text-violet">
          카드를 누르면 상담창이 열립니다
          <span aria-hidden="true" className="text-[12px] transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </button>
    </div>
  );
};

const HeroSection: React.FC = () => (
  <section className="relative overflow-hidden border-b border-line bg-white">
    <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-40 -top-52 h-[620px] w-[620px] rounded-full"
      style={{ background: "radial-gradient(circle, rgba(79,70,229,0.18) 0%, rgba(255,255,255,0) 66%)" }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-40 top-28 h-[440px] w-[440px] rounded-full"
      style={{ background: "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(255,255,255,0) 70%)" }}
    />

    <div className="wrap relative grid items-center gap-14 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <div className="animate-rise">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/85 px-3.5 py-1.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet" />
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
            Voucher · Mobile · Card · Digital
          </p>
        </div>

        <h1 className="display-hero mt-7 break-keep text-ink">
          휴대폰 소액결제·정보이용료·카드·상품권,
          <br />
          <span className="bg-gradient-to-r from-violet-deep via-violet to-violet-light bg-clip-text text-transparent">
            수단별로 확인할 것부터 안내합니다.
          </span>
        </h1>

        <p className="lead mt-7 max-w-xl">
          상품권 매입, 휴대폰 소액결제, 신용카드 할부, 정보이용료 게임재화. 어느 쪽인지 알려주시면
          그 창구에서 먼저 확인할 순서와 조건을 채널톡 1:1 상담으로 짚어 드립니다.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => openConsult()}
            className="group relative flex h-[58px] items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-violet-deep via-violet to-violet-light px-7 text-[15.5px] font-bold text-white shadow-[0_22px_44px_-20px_rgba(79,70,229,1)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background: "radial-gradient(circle at 85% 15%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 55%)",
              }}
            />
            <svg className="relative h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M20.5 11.6c0 4.2-3.8 7.6-8.5 7.6-.9 0-1.8-.1-2.6-.4L5 20.5l1.1-3.3C4.8 15.9 3.5 13.9 3.5 11.6c0-4.2 3.8-7.6 8.5-7.6s8.5 3.4 8.5 7.6Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="8.8" cy="11.6" r="0.95" fill="currentColor" />
              <circle cx="12" cy="11.6" r="0.95" fill="currentColor" />
              <circle cx="15.2" cy="11.6" r="0.95" fill="currentColor" />
            </svg>
            <span className="relative">채널톡 1:1 상담 시작</span>
            <span aria-hidden="true" className="relative text-[17px] transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </button>
          <Link
            to="/how-to-use"
            className="inline-flex h-[58px] items-center justify-center gap-2 rounded-xl border border-steel bg-white/80 px-7 text-[14.5px] font-semibold text-ink transition-colors hover:border-violet hover:text-violet"
          >
            이용 절차 보기
            <span aria-hidden="true" className="text-[15px]">
              →
            </span>
          </Link>
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-muted">
          <span>상담 무료</span>
          <span aria-hidden="true" className="h-2.5 w-px bg-steel" />
          <span>{site.hours}</span>
          <span aria-hidden="true" className="h-2.5 w-px bg-steel" />
          <a href={site.phoneHref} className="num font-medium text-ink-soft hover:text-violet">
            전화 {site.phone}
          </a>
        </p>
      </div>

      <HeroConsultCard />
    </div>

    <div className="wrap relative">
      <dl className="grid grid-cols-2 gap-y-8 border-t border-line py-8 md:grid-cols-4 md:py-9">
        {heroValues.map((v) => (
          <div key={v.label} className="border-l border-line px-4 first:border-l-0 first:pl-0 md:px-6">
            <dt className="flex items-baseline gap-1 text-ink">
              <span className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] md:text-[2rem]">
                {v.value}
              </span>
              <span className="text-[12px] font-semibold text-violet">{v.unit}</span>
            </dt>
            <dd className="mt-2.5 text-[13px] font-semibold text-ink">{v.label}</dd>
            <dd className="mt-0.5 text-[11.5px] text-ink-muted">{v.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const ServicesSection: React.FC = () => (
  <section className="border-b border-line bg-white">
    <div className="wrap py-20 md:py-28">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHead
          eyebrow="Four desks"
          title={
            <>
              수단이 다르면,
              <br className="hidden md:block" /> 확인하는 것도 다릅니다.
            </>
          }
          lead="남은 상품권, 휴대폰 결제 한도, 카드 할부, 게임 재화. 네 가지 경우를 한자리에 모았습니다. 어느 쪽인지 정하지 못한 상태로 물어보셔도 괜찮습니다."
        />
        <div className="hidden shrink-0 md:block">
          <ArrowLink to="/how-to-use">이용 절차 한눈에 보기</ArrowLink>
        </div>
      </div>

      <div className="mt-14 overflow-hidden rounded-card border border-line">
        {services.map((s) => (
          <Link
            key={s.slug}
            to={s.slug}
            className="group relative grid gap-4 border-b border-line px-6 py-7 transition-colors last:border-b-0 hover:bg-frost md:grid-cols-[64px_1.05fr_1.45fr_auto] md:items-center md:gap-7 md:px-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-gradient-to-b from-violet to-sky transition-transform duration-300 group-hover:scale-y-100"
            />
            <div className="flex items-center justify-between md:block">
              <span className="num text-[11px] font-bold text-violet/70">{s.no}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet/[0.07] text-violet ring-1 ring-violet/10 transition-colors group-hover:bg-violet group-hover:text-white md:hidden">
                <ServiceIcon name={s.icon} className="h-[18px] w-[18px]" />
              </span>
            </div>
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {s.cardKicker}
              </p>
              <h3 className="mt-1.5 text-[1.16rem] font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-violet">
                {s.title}
              </h3>
            </div>
            <p className="text-[13px] leading-[1.85] text-ink-soft">{s.cardBody}</p>
            <div className="flex items-center justify-between gap-4 md:justify-end">
              <div className="hidden flex-wrap gap-1.5 xl:flex">
                {s.tags.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-frost px-2 py-0.5 text-[10.5px] font-medium text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-[13px] text-ink-muted transition-all duration-300 group-hover:border-violet group-hover:text-violet"
              >
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const ProcessSection: React.FC = () => (
  <section className="border-b border-line bg-frost">
    <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              접수부터 진행까지,
              <br />네 단계면 충분합니다.
            </>
          }
          lead="말하고, 확인하고, 조건을 듣고, 동의합니다. 단계마다 확인하는 항목을 적어 두었습니다."
        />
        <div className="mt-8 hidden lg:block">
          <ArrowLink to="/how-to-use">이용 절차 자세히 보기</ArrowLink>
        </div>
      </div>

      <ol className="relative">
        <span aria-hidden="true" className="absolute left-[19px] top-3 bottom-3 w-px bg-line" />
        {steps.map((s) => (
          <li key={s.no} className="relative flex gap-6 pb-9 last:pb-0">
            <span className="num relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-[11px] font-bold text-violet">
              {s.no}
            </span>
            <div className="pt-1.5">
              <h3 className="text-[1.08rem] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 max-w-lg text-[13.5px] leading-[1.9] text-ink-soft">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const PromiseSection: React.FC = () => (
  <section className="border-b border-line bg-white">
    <div className="wrap py-20 md:py-28">
      <SectionHead
        eyebrow="What we keep"
        title={
          <>
            공룡페이가 지키는
            <br className="hidden md:block" /> 세 가지 기준.
          </>
        }
        lead="안내가 빠른 것보다 먼저 지켜야 할 기준이 있습니다."
      />
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {promises.map((p, i) => (
          <div
            key={p.title}
            className="relative overflow-hidden rounded-card border border-line bg-night p-7 text-white md:p-8"
          >
            <span aria-hidden="true" className="grid-bg-dark absolute inset-0 opacity-60" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full opacity-70"
              style={{ background: "radial-gradient(circle, rgba(79,70,229,0.6) 0%, rgba(10,14,26,0) 70%)" }}
            />
            <div className="relative">
              <span className="num text-[11px] font-semibold text-sky-light">0{i + 1}</span>
              <h3 className="mt-5 text-[1.1rem] font-semibold leading-snug tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-3 text-[13px] leading-[1.9] text-white/55">{p.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const MomentsSection: React.FC = () => (
  <section className="border-b border-line bg-frost">
    <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
      <SectionHead
        eyebrow="For these moments"
        title={
          <>
            이런 상황이라면
            <br />
            먼저 확인하세요.
          </>
        }
        lead="수단은 달라도 시작은 같습니다. 지금 처한 상황을 그대로 말씀해 주시면 맞는 창구로 이어 드립니다."
      />
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {moments.map((m) => (
          <div key={m.title} className="border-t border-line pt-5">
            <h3 className="text-[1.01rem] font-semibold leading-snug text-ink">{m.title}</h3>
            <p className="mt-2 text-[13px] leading-[1.9] text-ink-soft">{m.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const JournalSection: React.FC = () => {
  const latest = [...blogPosts].sort((a, b) => (a.fields.date < b.fields.date ? 1 : -1)).slice(0, 3);
  return (
    <section className="border-b border-line bg-white">
      <div className="wrap py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Journal" title={<>상담 전에 읽어 두면 좋은 이야기</>} />
          <ArrowLink to="/blog">이야기 더 보기</ArrowLink>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
          {latest.map((p) => (
            <Link key={p.fields.id} to={`/blog/${p.fields.id}`} className="group block bg-white p-7 transition-colors hover:bg-frost">
              <div className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                <span className="text-violet">{p.fields.category}</span>
                <span className="h-px w-5 bg-steel" />
                <span>{p.fields.readTime}</span>
              </div>
              <h3 className="mt-4 text-[1.08rem] font-semibold leading-[1.5] text-ink transition-colors group-hover:text-violet">
                {p.fields.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-[13px] leading-[1.85] text-ink-soft">{p.fields.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQTeaserSection: React.FC = () => (
  <section className="border-b border-line bg-frost">
    <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <SectionHead
          eyebrow="FAQ"
          title={<>자주 묻는 질문</>}
          lead="문의 전에 미리 확인해 두면 상담이 수월합니다."
        />
        <div className="mt-8">
          <ArrowLink to="/faq">FAQ 더 보기</ArrowLink>
        </div>
      </div>
      <Accordion items={homeFaq.map((f) => ({ q: f.q, a: f.a }))} />
    </div>
  </section>
);

const Home: React.FC = () => (
  <>
    <SEO
      title="휴대폰 소액결제·정보이용료·카드·상품권 창구 안내"
      description="휴대폰 소액결제, 정보이용료, 신용카드 할부, 남은 상품권 정리까지. 네 가지 수단마다 먼저 확인할 항목이 다릅니다. 하려는 일을 한 줄로 남기면 맞는 창구에서 확인 순서와 조건을 차례로 안내합니다."
      ogDescription="성함과 연락처만 남기면 채널톡 1:1 상담이 열립니다. 상품권·휴대폰 결제·카드·게임재화 중 어느 쪽인지 함께 짚어 드립니다."
      keywords="공룡페이,휴대폰 소액결제 안내,정보이용료 결제,신용카드 할부 안내,상품권 잔액 확인,게임재화 구매,채널톡 1:1 상담"
      faqItems={homeFaq.map((f) => ({ question: f.q, answer: f.a }))}
    />
    <HeroSection />
    <ServicesSection />
    <ProcessSection />
    <PromiseSection />
    <MomentsSection />
    <JournalSection />
    <FAQTeaserSection />
    <CTABand
      title={
        <>
          어느 창구로 가야 할지
          <br />
          아직 모르겠다면.
        </>
      }
      body="지금 상황을 한 줄로 적어 주세요. 맞는 창구로 연결해 진행 순서를 안내합니다."
    />
  </>
);

export default Home;
