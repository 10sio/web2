import type { Locale, LocalizedText } from "@/types/i18n";

export const dictionary = {
  en: {
    searchPlaceholder: "Search calculators, topics, or keywords",
    searchButton: "Search",
    calculateButton: "Calculate",
    language: "Language",
    navHome: "Home",
    navAbout: "About",
    navContact: "Contact",
    navPrivacy: "Privacy",
    navTerms: "Terms",
    heroTitle: "Professional calculators with guide-first content",
    heroDescription:
      "Compare trusted formulas, learn how results work, and publish scalable calculator pages that feel like real tools instead of thin content.",
    featured: "Featured calculators",
    latest: "Latest tools",
    browseAll: "Browse all calculators",
    guideTitle: "Why this hub is built for durable SEO",
    guideDescription:
      "Every tool page combines accurate formulas, internal links, FAQs, and long-form interpretation blocks so users can stay, read, and act with confidence.",
    articleToc: "On this page",
    faqTitle: "Frequently asked questions",
    relatedTitle: "Related calculators",
    adPlaceholder: "Reserved space for future ad placement",
    notFoundTitle: "Calculator not found",
    notFoundDescription:
      "The requested calculator page does not exist or is not published yet.",
    backHome: "Back to home",
    resultHeading: "Calculation result",
    interpretationHeading: "How to interpret this result",
    categoryLabel: "Category",
    aboutTitle: "About OmniCal",
    contactTitle: "Contact",
    policyUpdated: "Last updated: March 24, 2026",
    recommended: "Recommended",
    trustedStatsTitle: "Built for credibility and growth",
    trustedStatsOne: "Guide-rich calculator pages designed for long-tail discovery",
    trustedStatsTwo: "Structured metadata, schema, and internal linking out of the box",
    trustedStatsThree: "A data-first calculator catalog ready for rapid expansion",
    noMatches: "No matching calculators found."
  },
  ko: {
    searchPlaceholder: "계산기, 주제, 키워드를 검색하세요",
    searchButton: "검색",
    calculateButton: "계산하기",
    language: "언어",
    navHome: "홈",
    navAbout: "소개",
    navContact: "문의",
    navPrivacy: "개인정보처리방침",
    navTerms: "이용약관",
    heroTitle: "가이드 중심으로 설계된 전문 계산기 허브",
    heroDescription:
      "신뢰할 수 있는 공식과 해석 가이드를 함께 제공하여, 단순 계산을 넘어 체류 시간과 검색 품질까지 고려한 도구형 콘텐츠를 제공합니다.",
    featured: "추천 계산기",
    latest: "최신 도구",
    browseAll: "전체 계산기 보기",
    guideTitle: "이 허브가 장기 SEO에 유리한 이유",
    guideDescription:
      "모든 계산기 페이지는 정확한 계산 로직, 풍부한 해석 블록, FAQ, 내부 링크를 함께 제공해 얇은 페이지가 아닌 정보형 도구 페이지로 작동합니다.",
    articleToc: "목차",
    faqTitle: "자주 묻는 질문",
    relatedTitle: "관련 계산기",
    adPlaceholder: "향후 광고 배치를 위한 영역",
    notFoundTitle: "계산기를 찾을 수 없습니다",
    notFoundDescription:
      "요청한 계산기 페이지가 존재하지 않거나 아직 게시되지 않았습니다.",
    backHome: "홈으로 돌아가기",
    resultHeading: "계산 결과",
    interpretationHeading: "결과 해석",
    categoryLabel: "카테고리",
    aboutTitle: "OmniCal 소개",
    contactTitle: "문의하기",
    policyUpdated: "최종 업데이트: 2026년 3월 24일",
    recommended: "추천",
    trustedStatsTitle: "신뢰성과 성장성을 함께 고려한 구조",
    trustedStatsOne: "롱테일 검색 유입을 고려한 가이드형 계산기 페이지",
    trustedStatsTwo: "구조화 데이터, 메타데이터, 내부 링크를 기본 제공",
    trustedStatsThree: "데이터 중심 카탈로그로 손쉬운 계산기 확장",
    noMatches: "일치하는 계산기를 찾지 못했습니다."
  }
} as const;

export function t(locale: Locale, key: keyof (typeof dictionary)["en"]): string {
  return dictionary[locale][key];
}

export function pickLocalizedText(locale: Locale, text: LocalizedText): string {
  return text[locale] ?? text.en;
}
