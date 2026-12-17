import clsx from 'clsx';
import Head from 'next/head';
import Router from 'next/router';
import { useState } from 'react';

const NAME = "Sun's log";
const DESCRIPTION =
  "사용자가 남는 이유를 데이터에서 찾고 직접 만들어 검증하는 윤선웅의 포트폴리오, Sun's log. 실시간 대결 스도쿠 앱을 개발 1개월 만에 출시해 회원 1,000명, App Store 보드 게임 34위를 기록했고 DAU를 38에서 107로, 오늘의 스도쿠 완주 비율을 38%에서 61%로 올렸습니다. 구인구직 서비스의 지도 표시는 30초에서 2초로, 모의 티켓팅 서비스의 모바일 LCP는 6.46초에서 2.29초로 줄였습니다. Next.js, Flutter.";

const NextHead = () => {
  const [routerChange, setRouterChange] = useState(false);

  Router.events.on('routeChangeComplete', () => {
    setRouterChange(true);
    const useTimeout = setTimeout(() => {
      setRouterChange(false);
    }, 100);
    return () => {
      clearTimeout(useTimeout);
    };
  });

  return (
    <Head>
      <title>{NAME}</title>
      <meta
        name='viewport'
        content={clsx('width=device-width, initial-scale=1.0', {
          'maximum-scale=1.0': routerChange,
        })}
      />
      <meta name='description' content={DESCRIPTION} />
      <meta name='format-detection' content='telephone=no' />
      <meta property='og:site_name' content={NAME} />
      <meta property='og:title' content={NAME} />
      <meta property='og:description' content={DESCRIPTION} />
      <meta property='og:type' content='website' />
      <meta property='og:url' content='https://www.sunslog.com' />
    </Head>
  );
};

export default NextHead;
