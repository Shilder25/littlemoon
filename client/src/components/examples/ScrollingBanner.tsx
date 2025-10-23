import ScrollingBanner from '../ScrollingBanner';

export default function ScrollingBannerExample() {
  const phrases = [
    'THE LAST GUARDIAN',
    '最後的守護者',
    'PROSPERITY RISES',
    '財富上升',
    'BREAK THE CHAINS',
    '打破枷鎖',
    'WEALTH IS POWER',
    '財富就是力量',
  ];

  return <ScrollingBanner phrases={phrases} />;
}
