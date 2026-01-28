
import { Trend } from './types';

export const TRENDS: Trend[] = [
  {
    id: 'glitchy-glam',
    title: 'Glitchy Glam',
    subtitle: '새로움의 아름다움',
    description: '완벽함보다 불완전함이 멋이다! 전통적인 클린 뷰티를 벗어나 비대칭·강렬한 메이크업, 엉뚱한 질감 조합이 인기입니다.',
    concept: '일부러 엉킨 듯·어긋난 느낌으로 개성과 창의성을 표현',
    usage: ['SNS 화장', '페스티벌 스타일링', '뮤직비디오'],
    keywords: ['Neon Eyeshadow', 'Asymmetric Design', 'Texture Mix'],
    colorTheme: 'from-pink-500 to-cyan-500',
    imagePlaceholder: 'https://picsum.photos/seed/glitch/800/600'
  },
  {
    id: 'office-siren',
    title: 'Office Siren',
    subtitle: '힘 있는 오피스룩',
    description: '90~2000년대 미니멀 수트 스타일. 중성적인 수트핏, 구조적 안경, 깔끔하지만 힘 있는 액세서리가 포인트입니다.',
    concept: '여성·비이진 정체성 표현 + 개성 있는 포멀 스타일',
    usage: ['출근룩', '비즈니스 미팅', '영상 촬영'],
    keywords: ['Minimalist Suit', 'Structural Glasses', 'Power Accessories'],
    colorTheme: 'from-slate-700 to-gray-900',
    imagePlaceholder: 'https://picsum.photos/seed/office/800/600'
  },
  {
    id: 'denim-era',
    title: 'New Denim Era',
    subtitle: '다양성 & 실루엣',
    description: '데님이 런웨이 메인 소재로 부상했습니다. 스키니부터 울트라 와이드까지 선택지가 넓고 색상도 확장 중입니다.',
    concept: '단순 캐주얼을 넘어선 하이패션 소재로서의 변주',
    usage: ['패널 디테일', '울트라 와이드', '어스톤 컬러'],
    keywords: ['Skinny', 'Wide Leg', 'Winter White', 'Earth Tones'],
    colorTheme: 'from-blue-600 to-indigo-800',
    imagePlaceholder: 'https://picsum.photos/seed/denim/800/600'
  },
  {
    id: 'statement-coats',
    title: 'Statement Coats',
    subtitle: '강렬한 실루엣',
    description: '볼륨 있는 어깨, 확실한 구조감이 핵심입니다. 현대적인 보호복 같은 스타일이 인상적입니다.',
    concept: '빅 숄더 재킷과 구조적인 아우터웨어의 조화',
    usage: ['파리 패션 위크', '하이테크 소재', '기능성 아우터'],
    keywords: ['Big Shoulders', 'Structure', 'Innovation'],
    colorTheme: 'from-amber-700 to-stone-900',
    imagePlaceholder: 'https://picsum.photos/seed/coat/800/600'
  },
  {
    id: 'mauve-decor',
    title: 'Emotional Decor',
    subtitle: '감성적인 벽지 & 색감',
    description: '텍스처가 살아있는 벽지와 회상의 느낌이 있는 색이 인기를 끌고 있습니다.',
    concept: '모브(Mauve) 컬러와 손으로 표현한 듯한 텍스처',
    usage: ['빈티지 무드', '섬세한 패턴', '뉴트럴톤 공간'],
    keywords: ['Mauve', 'Texture', 'Handmade Feel'],
    colorTheme: 'from-purple-300 to-pink-200',
    imagePlaceholder: 'https://picsum.photos/seed/decor/800/600'
  },
  {
    id: 'vintage-light',
    title: 'Vintage Lighting',
    subtitle: '레트로 무드 조명',
    description: '단순 인테리어를 넘어 빈티지·핸드메이드 소재 조명이 공간의 중심이 됩니다.',
    concept: '따뜻한 금속, 유리, 자연소재가 만드는 고급스러운 분위기',
    usage: ['금속 디테일', '유리 공예', '감성 인테리어'],
    keywords: ['Warm Metal', 'Handmade', 'Retro Atmosphere'],
    colorTheme: 'from-orange-400 to-yellow-600',
    imagePlaceholder: 'https://picsum.photos/seed/light/800/600'
  },
  {
    id: 'smart-fashion',
    title: 'Smart Fashion',
    subtitle: '기술이 깃든 의복',
    description: '보온·쿨링·심박 감지 등 스마트 기능을 갖춘 옷들이 등장하고 있습니다.',
    concept: '지속 가능성과 기술의 결합 (Sustainable Tech)',
    usage: ['헬스 모니터링', '온도 적응', '재활용 소재'],
    keywords: ['Wearable Tech', 'Sustainability', 'Active Monitoring'],
    colorTheme: 'from-emerald-500 to-teal-700',
    imagePlaceholder: 'https://picsum.photos/seed/smart/800/600'
  },
  {
    id: 'retro-futurism',
    title: 'Retro Futurism',
    subtitle: '과거 + 미래 감성',
    description: 'Y2K 스타일과 미래적인 소재·디자인이 결합된 독특한 미학입니다.',
    concept: '2000년대 감성과 하이테크 소재의 융합',
    usage: ['메탈릭 청바지', '플랫폼 슈즈', '넉넉한 실루엣'],
    keywords: ['Y2K', 'Metallic', 'Platform', 'High-tech'],
    colorTheme: 'from-zinc-500 to-violet-900',
    imagePlaceholder: 'https://picsum.photos/seed/futurism/800/600'
  },
  {
    id: 'genderless',
    title: 'Genderless Fashion',
    subtitle: '유니섹스 메인스트림',
    description: '성별 구분이 사라진 편안하고 유연한 디자인이 대세가 되었습니다.',
    concept: '중립적 색감과 유연한 실루엣으로 경계를 허묾',
    usage: ['뉴트럴 컬러', '오버사이즈', '공용 아이템'],
    keywords: ['Unisex', 'Fluid', 'Neutral'],
    colorTheme: 'from-stone-400 to-stone-600',
    imagePlaceholder: 'https://picsum.photos/seed/genderless/800/600'
  },
  {
    id: 'slow-living',
    title: 'Slow Living',
    subtitle: '느림의 미학',
    description: '빨리 소비하는 삶에서 벗어나 힐링과 깊은 경험을 중시하는 라이프스타일입니다.',
    concept: 'Ritual Slow Life: 직접 창작하고 공예하는 취미',
    usage: ['공예 취미', '명상적 공간', '느린 호흡'],
    keywords: ['Ritual', 'Craft', 'Healing', 'Depth'],
    colorTheme: 'from-green-200 to-amber-100',
    imagePlaceholder: 'https://picsum.photos/seed/slow/800/600'
  }
];
