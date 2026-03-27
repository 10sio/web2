import type { CalculationContext, CalculationOutput } from "@/types/calculator";
import {
  formatCurrency,
  formatNumber,
  safeNumber,
  safePositive
} from "@/lib/calculators/utils";

type CalculatorHandler = (context: CalculationContext) => CalculationOutput;

function ensureValue(value: number | null, message: string) {
  if (value === null) {
    throw new Error(message);
  }
  return value;
}

function monthlyPayment(principal: number, monthlyRate: number, months: number) {
  if (monthlyRate === 0) {
    return principal / months;
  }
  return (
    (principal * monthlyRate * (1 + monthlyRate) ** months) /
    ((1 + monthlyRate) ** months - 1)
  );
}

function getBmiCategory(bmi: number, locale: "en" | "ko") {
  if (bmi < 18.5) return locale === "ko" ? "저체중" : "Underweight";
  if (bmi < 25) return locale === "ko" ? "정상 범위" : "Healthy range";
  if (bmi < 30) return locale === "ko" ? "과체중" : "Overweight";
  return locale === "ko" ? "비만 범위" : "Obesity range";
}

function getActivityMultiplier(level: string) {
  return (
    {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      athlete: 1.9
    }[level] ?? 1.2
  );
}

const unitScale = {
  length: {
    meter: 1,
    kilometer: 1000,
    mile: 1609.344,
    foot: 0.3048
  },
  weight: {
    kilogram: 1,
    gram: 0.001,
    pound: 0.45359237,
    ounce: 0.028349523125
  }
} as const;

const timezoneOffsets = {
  UTC: 0,
  KST: 9,
  PST: -8,
  EST: -5,
  CET: 1,
  IST: 5.5,
  JST: 9
} as const;

export const calculatorRegistry: Record<string, CalculatorHandler> = {
  bmi: ({ locale, values }) => {
    const weight = ensureValue(
      safePositive(values.weight),
      locale === "ko"
        ? "체중은 0 이상의 숫자여야 합니다."
        : "Weight must be a valid positive number."
    );
    const heightCm = ensureValue(
      safePositive(values.height),
      locale === "ko"
        ? "키는 0보다 큰 숫자여야 합니다."
        : "Height must be a valid positive number."
    );
    if (heightCm === 0) {
      throw new Error(locale === "ko" ? "키는 0일 수 없습니다." : "Height cannot be zero.");
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    const category = getBmiCategory(bmi, locale);

    return {
      primaryValue: formatNumber(bmi, locale, 1),
      summary:
        locale === "ko"
          ? `BMI는 ${category}에 해당합니다.`
          : `Your BMI falls into the ${category} category.`,
      interpretationTitle: locale === "ko" ? "BMI 판정 기준" : "BMI classification",
      interpretation:
        locale === "ko"
          ? "BMI는 체중과 키의 비율을 바탕으로 한 선별 지표입니다. 다른 건강 지표와 함께 해석하는 것이 좋습니다."
          : "BMI is a screening metric based on weight relative to height. Interpret it alongside other health markers.",
      details: [
        locale === "ko" ? `현재 판정: ${category}` : `Current category: ${category}`,
        locale === "ko"
          ? "일반적으로 18.5 미만은 저체중, 18.5-24.9는 정상, 25.0-29.9는 과체중, 30 이상은 비만 범위입니다."
          : "Typical reference bands are under 18.5, healthy 18.5-24.9, overweight 25.0-29.9, and obesity at 30+."
      ]
    };
  },
  bmr: ({ locale, values }) => {
    const age = ensureValue(
      safePositive(values.age),
      locale === "ko" ? "나이를 확인해 주세요." : "Enter a valid age."
    );
    const weight = ensureValue(
      safePositive(values.weight),
      locale === "ko" ? "체중을 확인해 주세요." : "Enter a valid weight."
    );
    const height = ensureValue(
      safePositive(values.height),
      locale === "ko" ? "키를 확인해 주세요." : "Enter a valid height."
    );
    const gender = values.gender;

    const bmr =
      gender === "female"
        ? 10 * weight + 6.25 * height - 5 * age - 161
        : 10 * weight + 6.25 * height - 5 * age + 5;

    return {
      primaryValue: `${formatNumber(bmr, locale, 0)} kcal/day`,
      summary:
        locale === "ko"
          ? "기초대사량은 완전 휴식 상태에서 소모되는 에너지의 추정치입니다."
          : "BMR estimates how many calories your body uses at complete rest.",
      interpretationTitle: locale === "ko" ? "BMR 활용 가이드" : "How to use BMR",
      interpretation:
        locale === "ko"
          ? "BMR은 체중 감량, 유지, 증량 계획의 출발점입니다. 실제 필요 열량은 활동량과 함께 봐야 합니다."
          : "BMR is the baseline for planning maintenance, fat loss, or muscle gain. Combine it with activity level.",
      details: [
        locale === "ko"
          ? "미플린-세인트조르 공식을 사용했습니다."
          : "Calculated with the Mifflin-St Jeor equation.",
        locale === "ko"
          ? "실제 필요 열량은 체성분과 생활 패턴에 따라 달라질 수 있습니다."
          : "Actual energy needs can differ because of body composition and lifestyle."
      ]
    };
  },
  calorie: ({ locale, values }) => {
    const age = ensureValue(
      safePositive(values.age),
      locale === "ko" ? "나이를 확인해 주세요." : "Enter a valid age."
    );
    const weight = ensureValue(
      safePositive(values.weight),
      locale === "ko" ? "체중을 확인해 주세요." : "Enter a valid weight."
    );
    const height = ensureValue(
      safePositive(values.height),
      locale === "ko" ? "키를 확인해 주세요." : "Enter a valid height."
    );
    const gender = values.gender;
    const activity = values.activity;
    const bmr =
      gender === "female"
        ? 10 * weight + 6.25 * height - 5 * age - 161
        : 10 * weight + 6.25 * height - 5 * age + 5;
    const calories = bmr * getActivityMultiplier(activity);

    return {
      primaryValue: `${formatNumber(calories, locale, 0)} kcal/day`,
      summary:
        locale === "ko"
          ? "현재 활동 수준을 반영한 하루 유지 칼로리 추정치입니다."
          : "This is your estimated maintenance calorie target based on activity.",
      interpretationTitle: locale === "ko" ? "칼로리 목표 해석" : "Interpreting calorie goals",
      interpretation:
        locale === "ko"
          ? "유지 칼로리는 출발점입니다. 감량이나 증량은 이 값을 기준으로 조정합니다."
          : "Maintenance calories are a planning baseline. Adjust from here for cutting or bulking goals.",
      details: [
        locale === "ko"
          ? `활동 계수: ${getActivityMultiplier(activity)}`
          : `Activity multiplier: ${getActivityMultiplier(activity)}`,
        locale === "ko"
          ? `추정 BMR: ${formatNumber(bmr, locale, 0)} kcal/day`
          : `Estimated BMR: ${formatNumber(bmr, locale, 0)} kcal/day`
      ]
    };
  },
  age: ({ locale, values }) => {
    const birthDate = new Date(values.birthDate);
    const compareDate = new Date(values.compareDate);
    if (Number.isNaN(birthDate.getTime()) || Number.isNaN(compareDate.getTime())) {
      throw new Error(locale === "ko" ? "날짜 형식을 확인해 주세요." : "Please enter valid dates.");
    }
    if (compareDate < birthDate) {
      throw new Error(
        locale === "ko"
          ? "기준일은 생년월일 이후여야 합니다."
          : "Comparison date must be after the birth date."
      );
    }

    let years = compareDate.getFullYear() - birthDate.getFullYear();
    let months = compareDate.getMonth() - birthDate.getMonth();
    let days = compareDate.getDate() - birthDate.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(compareDate.getFullYear(), compareDate.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const diffDays = Math.floor(
      (compareDate.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    return {
      primaryValue:
        locale === "ko" ? `${years}년 ${months}개월` : `${years} years ${months} months`,
      summary:
        locale === "ko"
          ? `총 ${diffDays.toLocaleString("ko-KR")}일 경과했습니다.`
          : `A total of ${diffDays.toLocaleString("en-US")} days have elapsed.`,
      interpretationTitle: locale === "ko" ? "연령 계산 해석" : "Age calculation notes",
      interpretation:
        locale === "ko"
          ? "공식 문서에는 기관이 요구하는 기준일과 산정 기준을 함께 확인하는 것이 좋습니다."
          : "For official use, confirm the exact age-counting rule required by the organization.",
      details: [
        locale === "ko" ? `추가 일수: ${days}일` : `Additional days: ${days}`,
        locale === "ko" ? `추가 개월 수: ${months}개월` : `Additional months: ${months}`
      ]
    };
  },
  percentage: ({ locale, values }) => {
    const value = ensureValue(
      safeNumber(values.value),
      locale === "ko" ? "기준값을 확인해 주세요." : "Enter a valid base value."
    );
    const percent = ensureValue(
      safeNumber(values.percent),
      locale === "ko" ? "퍼센트를 확인해 주세요." : "Enter a valid percent."
    );
    const mode = values.mode;

    let result = 0;
    let summary = "";

    if (mode === "what-is") {
      result = (value * percent) / 100;
      summary =
        locale === "ko"
          ? `${percent}%는 기준값의 일부 비중을 의미합니다.`
          : `${percent}% represents this portion of the base value.`;
    } else if (mode === "increase") {
      result = value * (1 + percent / 100);
      summary =
        locale === "ko"
          ? "기준값에 지정한 퍼센트 증가를 반영한 결과입니다."
          : "This value includes the selected percentage increase.";
    } else if (mode === "decrease") {
      result = value * (1 - percent / 100);
      summary =
        locale === "ko"
          ? "기준값에 지정한 퍼센트 감소를 반영한 결과입니다."
          : "This value reflects the selected percentage decrease.";
    } else {
      const original = ensureValue(
        safeNumber(values.original),
        locale === "ko"
          ? "비교 기준값을 입력해 주세요."
          : "Enter the original comparison value."
      );
      if (original === 0) {
        throw new Error(
          locale === "ko" ? "비교 기준값은 0일 수 없습니다." : "Original value cannot be zero."
        );
      }
      result = ((value - original) / original) * 100;
      summary =
        locale === "ko" ? "두 값 사이의 증감률입니다." : "This is the percentage change.";
    }

    return {
      primaryValue: `${formatNumber(result, locale, 2)}${mode === "change" ? "%" : ""}`,
      summary,
      interpretationTitle: locale === "ko" ? "퍼센트 해석" : "Understanding percentages",
      interpretation:
        locale === "ko"
          ? "퍼센트는 비중, 증감, 변화율 등 서로 다른 의미를 가지므로 올바른 모드 선택이 중요합니다."
          : "Percentages can describe shares, increases, decreases, or change rates, so picking the right mode matters.",
      details: [
        locale === "ko" ? `선택 모드: ${mode}` : `Selected mode: ${mode}`,
        locale === "ko"
          ? `입력 비율: ${formatNumber(percent, locale, 2)}%`
          : `Input rate: ${formatNumber(percent, locale, 2)}%`
      ]
    };
  },
  loan: ({ locale, values }) => {
    const principal = ensureValue(
      safePositive(values.principal),
      locale === "ko" ? "대출 원금을 확인해 주세요." : "Enter a valid principal."
    );
    const annualRate = ensureValue(
      safePositive(values.annualRate),
      locale === "ko" ? "금리를 확인해 주세요." : "Enter a valid interest rate."
    );
    const years = ensureValue(
      safePositive(values.years),
      locale === "ko" ? "기간을 확인해 주세요." : "Enter a valid loan term."
    );
    if (years === 0) {
      throw new Error(locale === "ko" ? "기간은 0보다 커야 합니다." : "Loan term must be greater than zero.");
    }
    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;
    const payment = monthlyPayment(principal, monthlyRate, months);
    const total = payment * months;
    const interest = total - principal;

    return {
      primaryValue: `${formatCurrency(payment, locale)}/mo`,
      summary:
        locale === "ko"
          ? "원리금균등 상환 기준의 월 납입액입니다."
          : "This is the estimated monthly payment for an amortizing loan.",
      interpretationTitle:
        locale === "ko" ? "대출 상환 해석" : "Loan repayment interpretation",
      interpretation:
        locale === "ko"
          ? "월 납입액만이 아니라 총이자와 총 상환액을 함께 봐야 실제 부담을 이해할 수 있습니다."
          : "Monthly payment is only one part of affordability. Review total interest and repayment too.",
      details: [
        locale === "ko"
          ? `총 상환액: ${formatCurrency(total, locale)}`
          : `Total repayment: ${formatCurrency(total, locale)}`,
        locale === "ko"
          ? `총 이자: ${formatCurrency(interest, locale)}`
          : `Total interest: ${formatCurrency(interest, locale)}`
      ]
    };
  },
  mortgage: ({ locale, values }) => {
    const homePrice = ensureValue(
      safePositive(values.homePrice),
      locale === "ko" ? "주택 가격을 확인해 주세요." : "Enter a valid home price."
    );
    const downPayment = ensureValue(
      safePositive(values.downPayment),
      locale === "ko" ? "계약금을 확인해 주세요." : "Enter a valid down payment."
    );
    const annualRate = ensureValue(
      safePositive(values.annualRate),
      locale === "ko" ? "금리를 확인해 주세요." : "Enter a valid interest rate."
    );
    const years = ensureValue(
      safePositive(values.years),
      locale === "ko" ? "상환 기간을 확인해 주세요." : "Enter a valid mortgage term."
    );
    const tax = ensureValue(
      safePositive(values.annualTax),
      locale === "ko" ? "연간 세금을 확인해 주세요." : "Enter a valid annual tax."
    );
    const insurance = ensureValue(
      safePositive(values.annualInsurance),
      locale === "ko" ? "보험료를 확인해 주세요." : "Enter a valid insurance."
    );

    const principal = homePrice - downPayment;
    if (principal <= 0 || years === 0) {
      throw new Error(
        locale === "ko"
          ? "대출 원금과 기간을 다시 확인해 주세요."
          : "Please verify the loan amount and term."
      );
    }

    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;
    const payment = monthlyPayment(principal, monthlyRate, months);
    const monthlyHousingCost = payment + tax / 12 + insurance / 12;

    return {
      primaryValue: `${formatCurrency(monthlyHousingCost, locale)}/mo`,
      summary:
        locale === "ko"
          ? "원리금, 세금, 보험료를 포함한 월 주거비 추정치입니다."
          : "This monthly housing estimate includes principal, interest, taxes, and insurance.",
      interpretationTitle:
        locale === "ko" ? "모기지 부담 해석" : "Mortgage affordability notes",
      interpretation:
        locale === "ko"
          ? "현실적인 예산을 위해서는 원리금뿐 아니라 세금과 보험까지 함께 고려해야 합니다."
          : "A realistic housing budget needs more than principal and interest alone.",
      details: [
        locale === "ko"
          ? `대출 원금: ${formatCurrency(principal, locale)}`
          : `Loan amount: ${formatCurrency(principal, locale)}`,
        locale === "ko"
          ? `원리금만 기준 월 납입액: ${formatCurrency(payment, locale)}`
          : `Principal and interest only: ${formatCurrency(payment, locale)}`
      ]
    };
  },
  vat: ({ locale, values }) => {
    const amount = ensureValue(
      safeNumber(values.amount),
      locale === "ko" ? "금액을 확인해 주세요." : "Enter a valid amount."
    );
    const rate = ensureValue(
      safePositive(values.rate),
      locale === "ko" ? "세율을 확인해 주세요." : "Enter a valid VAT rate."
    );
    const mode = values.mode;
    let net = amount;
    let vat = 0;
    let gross = amount;

    if (mode === "add") {
      vat = amount * (rate / 100);
      gross = amount + vat;
    } else {
      gross = amount;
      net = amount / (1 + rate / 100);
      vat = gross - net;
    }

    return {
      primaryValue: formatCurrency(gross, locale),
      summary:
        locale === "ko"
          ? "부가가치세를 반영한 최종 금액입니다."
          : "This is the final amount after applying VAT handling.",
      interpretationTitle: locale === "ko" ? "부가세 해석" : "VAT interpretation",
      interpretation:
        locale === "ko"
          ? "세전 금액과 세후 금액을 구분하면 가격 정책과 청구 구조를 더 명확하게 관리할 수 있습니다."
          : "Separating net and gross values improves pricing clarity and invoice accuracy.",
      details: [
        locale === "ko"
          ? `세전 금액: ${formatCurrency(net, locale)}`
          : `Net amount: ${formatCurrency(net, locale)}`,
        locale === "ko"
          ? `VAT 금액: ${formatCurrency(vat, locale)}`
          : `VAT amount: ${formatCurrency(vat, locale)}`
      ]
    };
  },
  "unit-converter": ({ locale, values }) => {
    const category = values.category;
    const from = values.fromUnit;
    const to = values.toUnit;
    const amount = ensureValue(
      safeNumber(values.value),
      locale === "ko" ? "변환할 값을 확인해 주세요." : "Enter a valid value."
    );

    if (category === "temperature") {
      const toCelsius = (value: number, unit: string) => {
        if (unit === "fahrenheit") return ((value - 32) * 5) / 9;
        if (unit === "kelvin") return value - 273.15;
        return value;
      };
      const fromCelsius = (value: number, unit: string) => {
        if (unit === "fahrenheit") return (value * 9) / 5 + 32;
        if (unit === "kelvin") return value + 273.15;
        return value;
      };
      const converted = fromCelsius(toCelsius(amount, from), to);
      return {
        primaryValue: formatNumber(converted, locale, 3),
        summary:
          locale === "ko"
            ? `${from}에서 ${to}로 변환한 결과입니다.`
            : `Converted from ${from} to ${to}.`,
        interpretationTitle: locale === "ko" ? "단위 변환 해석" : "Unit conversion notes",
        interpretation:
          locale === "ko"
            ? "온도는 기준점 이동이 포함되므로 단순 비율 변환이 아닙니다."
            : "Temperature conversion is formula-based because the scales use different zero points.",
        details: [
          locale === "ko" ? `입력값: ${amount}` : `Input value: ${amount}`,
          locale === "ko" ? "변환 카테고리: 온도" : "Conversion category: temperature"
        ]
      };
    }

    if (!(category in unitScale)) {
      throw new Error(locale === "ko" ? "지원하지 않는 카테고리입니다." : "Unsupported category.");
    }
    const scales = unitScale[category as keyof typeof unitScale] as Record<string, number>;
    if (!(from in scales) || !(to in scales)) {
      throw new Error(
        locale === "ko"
          ? "선택한 단위 조합이 유효하지 않습니다."
          : "The selected unit combination is not valid."
      );
    }
    const converted = (amount * scales[from]) / scales[to];
    return {
      primaryValue: formatNumber(converted, locale, 4),
      summary:
        locale === "ko"
          ? `${from}에서 ${to}로 변환한 결과입니다.`
          : `Converted from ${from} to ${to}.`,
      interpretationTitle: locale === "ko" ? "단위 변환 해석" : "Unit conversion notes",
      interpretation:
        locale === "ko"
          ? "입력 단위와 출력 단위가 같은 측정 카테고리에 속하는지 먼저 확인하세요."
          : "Always confirm that both units belong to the same measurement category.",
      details: [
        locale === "ko" ? `변환 카테고리: ${category}` : `Conversion category: ${category}`,
        locale === "ko" ? `입력값: ${amount}` : `Input value: ${amount}`
      ]
    };
  },
  "time-difference": ({ locale, values }) => {
    const dateTime = new Date(values.startDateTime);
    if (Number.isNaN(dateTime.getTime())) {
      throw new Error(locale === "ko" ? "날짜와 시간을 확인해 주세요." : "Please enter a valid date and time.");
    }
    const fromOffset = timezoneOffsets[values.startTimezone as keyof typeof timezoneOffsets];
    const toOffset = timezoneOffsets[values.endTimezone as keyof typeof timezoneOffsets];
    if (fromOffset === undefined || toOffset === undefined) {
      throw new Error(
        locale === "ko"
          ? "시간대 선택을 확인해 주세요."
          : "Please verify the selected timezones."
      );
    }

    const utcTime = dateTime.getTime() - fromOffset * 60 * 60 * 1000;
    const target = new Date(utcTime + toOffset * 60 * 60 * 1000);
    const difference = toOffset - fromOffset;

    return {
      primaryValue: target.toLocaleString(locale === "ko" ? "ko-KR" : "en-US"),
      summary:
        locale === "ko"
          ? `두 시간대의 차이는 ${difference}시간입니다.`
          : `The timezone gap is ${difference} hours.`,
      interpretationTitle: locale === "ko" ? "시간대 차이 해석" : "Timezone difference notes",
      interpretation:
        locale === "ko"
          ? "국제 회의와 협업에서는 날짜 변경 여부와 업무 시간 겹침도 함께 확인해야 합니다."
          : "For meetings and remote work, also check whether the converted time changes the date or leaves business hours.",
      details: [
        locale === "ko"
          ? `기준 시간대: ${values.startTimezone}`
          : `Origin timezone: ${values.startTimezone}`,
        locale === "ko"
          ? `대상 시간대: ${values.endTimezone}`
          : `Target timezone: ${values.endTimezone}`
      ]
    };
  }
};

export function runCalculator(context: CalculationContext & { formulaKey: string }) {
  const handler = calculatorRegistry[context.formulaKey];
  if (!handler) {
    throw new Error(
      context.locale === "ko"
        ? "계산 로직이 아직 준비되지 않았습니다."
        : "This calculator formula is not available yet."
    );
  }
  return handler(context);
}
