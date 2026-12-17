import clsx from 'clsx';
import { useRef, useState, type CSSProperties } from 'react';
import Container from '@/components/elements/container';
import Reveal from '@/components/elements/reveal';

const EMAIL = 'ysw5202222@gmail.com';

/* 오른쪽에 떠 있는 성과 카드. case-{id} 클래스로 accent가 프로젝트 색을 따른다.
   넓은 화면에서는 position으로 살짝 겹쳐 흩어 두고, 좁은 화면에서는 2열로 정리한다. */
const HERO_CARDS = [
  {
    id: 'go2work',
    name: '출근하자',
    label: '지도 표시 시간',
    before: '30초',
    after: '2초',
    position: 'lg:left-0 lg:top-0',
  },
  {
    id: 'sudoku',
    name: '스도쿠 리그',
    label: 'DAU',
    before: '38',
    after: '107',
    position: 'lg:left-[170px] lg:top-[70px]',
  },
  {
    id: 'companeer',
    name: 'Companeer',
    label: '입력 1회당 에디터 트랜잭션',
    before: '2회',
    after: '0.02회',
    position: 'lg:left-[10px] lg:top-[180px]',
  },
  {
    id: 'kkulkkuk',
    name: '꿀꺽',
    label: '통화 연결 후 재활 음원까지',
    before: '15초',
    after: '0초',
    position: 'lg:left-[170px] lg:top-[250px]',
  },
];
const AWARDS = [
  'ICT 이노베이션 스퀘어 개별역량강화 대상',
  'TECH DISCOVERY 실험실 창업 경진대회 우수상',
];
const PILL_CLASS =
  'inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-[14px] text-fg transition-colors hover:border-accent';

export default function Hero() {
  const [copyLabel, setCopyLabel] = useState('복사');
  const emailRef = useRef<HTMLSpanElement>(null);

  // 클립보드를 쓸 수 없는 환경이면 주소 글자를 선택해 두어 직접 복사하게 한다.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel('복사됨');
    } catch {
      const el = emailRef.current;
      const selection = window.getSelection();
      if (!el || !selection) return;
      const range = document.createRange();
      range.selectNodeContents(el);
      selection.removeAllRanges();
      selection.addRange(range);
      setCopyLabel('선택됨');
    }
  };

  return (
    <Reveal as='section' stagger staggerStep={110} className='hero-seq'>
      <Container
        wide
        className='grid gap-12 pb-12 pt-16 md:pb-16 md:pt-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center'
      >
        <div>
          <p data-reveal-item className='m-0 mb-4 text-[15px] font-medium text-muted'>
            윤선웅 · 프로덕트 엔지니어
          </p>
          <h1 className='text-[28px] font-semibold leading-[1.3] tracking-[-0.02em] md:text-[38px] lg:text-[30px] xl:text-[38px]'>
            <span data-reveal-item className='block'>
              사용자가 남는 이유를 데이터에서 찾고
            </span>
            <span data-reveal-item className='block'>
              직접 만들어 검증합니다.
            </span>
          </h1>
          <p data-reveal-item className='mt-5 max-w-[620px] text-[17px] leading-[1.7] text-muted'>
            실시간 대결 스도쿠 앱을 개발 1개월 만에 출시해 회원 1,000명, App Store 보드 게임
            34위를 기록했고 DAU를 38에서 107로, 오늘의 스도쿠 완주 비율을 38%에서 61%로
            올렸습니다. 구인구직 서비스의 지도 표시는 30초에서 2초로, 모의 티켓팅 서비스의
            모바일 LCP는 6.46초에서 2.29초로 줄였습니다.
          </p>
          <ul
            data-reveal-item
            className='case-kkulkkuk m-0 mt-4 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-[14px]'
          >
            {AWARDS.map(award => (
              <li key={award} className='flex items-center gap-1.5'>
                <span className='h-[7px] w-[7px] rounded-full bg-accent' aria-hidden />
                꿀꺽 · {award}
              </li>
            ))}
          </ul>
          <div data-reveal-item className='mt-6 flex flex-wrap gap-2.5'>
            <button type='button' onClick={copyEmail} className={PILL_CLASS}>
              <span ref={emailRef}>{EMAIL}</span>
              <span className='text-[12px] text-muted' aria-live='polite'>
                {copyLabel}
              </span>
            </button>
            <a
              href='https://github.com/Sun970324'
              target='_blank'
              rel='noreferrer'
              className={PILL_CLASS}
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <ul className='m-0 grid list-none grid-cols-2 gap-3 p-0 lg:relative lg:block lg:h-[350px]'>
          {HERO_CARDS.map((card, i) => (
            <li
              key={card.id}
              data-reveal-item
              className={clsx(
                'hero-card lg:absolute lg:w-[230px]',
                `case-${card.id}`,
                card.position,
              )}
              style={{ transitionDelay: `${i * 250}ms` }}
            >
              {/* 등장 뒤에는 카드마다 다른 박자로 몇 픽셀만 떠 있는다. */}
              <div
                className='hero-float rounded-[14px] border border-line bg-subtle px-4 py-3.5'
                style={
                  {
                    '--float-duration': `${6 + i * 1.3}s`,
                    '--float-delay': `${-i * 1.7}s`,
                  } as CSSProperties
                }
              >
                <p className='m-0 flex items-center gap-1.5 text-[12px] text-muted'>
                  <span className='h-[7px] w-[7px] rounded-full bg-accent' aria-hidden />
                  {card.name}
                </p>
                <p className='m-0 mt-2 text-[13px] text-muted'>{card.label}</p>
                <p className='m-0 mt-0.5 flex flex-wrap items-baseline gap-x-2'>
                  <s className='text-[15px] text-muted decoration-1'>{card.before}</s>
                  <span className='text-[22px] font-semibold tracking-[-0.02em] text-accent md:text-[24px]'>
                    {card.after}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Reveal>
  );
}
