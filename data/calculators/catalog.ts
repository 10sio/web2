import type {
  CalculatorDefinition,
  FAQItem,
  GuideSection
} from "@/types/calculator";

const text = (en: string, ko: string) => ({ en, ko });

const faq = (
  questionEn: string,
  questionKo: string,
  answerEn: string,
  answerKo: string
): FAQItem => ({
  question: text(questionEn, questionKo),
  answer: text(answerEn, answerKo)
});

const guide = (
  id: string,
  headingEn: string,
  headingKo: string,
  paragraphs: Array<[string, string]>,
  bullets?: Array<[string, string]>
): GuideSection => ({
  id,
  heading: text(headingEn, headingKo),
  paragraphs: paragraphs.map(([en, ko]) => text(en, ko)),
  bullets: bullets?.map(([en, ko]) => text(en, ko))
});

export const calculators: CalculatorDefinition[] = [
  {
    slug: "bmi-calculator",
    category: "Health",
    title: text("BMI Calculator", "BMI 계산기"),
    shortDescription: text(
      "Estimate body mass index using height and weight, then review category guidance and interpretation tips.",
      "키와 체중으로 BMI를 계산하고, 체중 범위 해석과 참고 기준을 함께 확인하세요."
    ),
    metaTitle: text(
      "BMI Calculator with Healthy Weight Interpretation | OmniCal",
      "BMI 계산기 및 체중 범위 해석 | OmniCal"
    ),
    metaDescription: text(
      "Use this BMI calculator to estimate body mass index, understand common BMI categories, and read a guide on healthy weight interpretation.",
      "BMI를 계산하고 정상 범위, 과체중, 비만 기준을 해석할 수 있는 정보형 BMI 계산기입니다."
    ),
    keywords: [
      text("BMI calculator", "BMI 계산기"),
      text("body mass index", "체질량지수"),
      text("healthy weight", "정상 체중")
    ],
    inputs: [
      {
        id: "weight",
        type: "number",
        label: text("Weight (kg)", "체중(kg)"),
        placeholder: text("70", "70"),
        min: 0,
        step: 0.1,
        required: true
      },
      {
        id: "height",
        type: "number",
        label: text("Height (cm)", "키(cm)"),
        placeholder: text("175", "175"),
        min: 0,
        step: 0.1,
        required: true
      }
    ],
    resultLabel: text("Your BMI", "BMI 결과"),
    formulaKey: "bmi",
    guide: [
      guide(
        "what-is-bmi",
        "What BMI measures",
        "BMI란 무엇인가",
        [
          [
            "BMI, or body mass index, is a screening formula that compares weight to height. It does not directly measure body fat, but it gives a fast way to estimate whether someone may fall into a lower, moderate, or higher weight range relative to population norms.",
            "BMI는 체중과 키의 비율을 바탕으로 산출하는 선별 지표입니다. 체지방률을 직접 측정하는 것은 아니지만, 인구 집단 기준에서 저체중인지 정상 범위인지, 또는 과체중 가능성이 있는지를 빠르게 파악하는 데 유용합니다."
          ],
          [
            "Because BMI is simple, it is widely used in public health screening, primary care, fitness content, and wellness applications. That simplicity is also why it should be interpreted carefully rather than treated as a complete health diagnosis.",
            "BMI는 계산이 간단하기 때문에 공중보건, 1차 진료, 피트니스 콘텐츠, 웰니스 앱 등에서 널리 쓰입니다. 다만 단순한 지표인 만큼, 이것만으로 건강 상태 전체를 단정하지 않고 신중하게 해석해야 합니다."
          ]
        ],
        [
          [
            "Best used as a screening tool, not a diagnosis.",
            "진단이 아니라 선별 지표로 활용하는 것이 적절합니다."
          ],
          [
            "Most useful when combined with waist size, labs, and lifestyle data.",
            "허리둘레, 검사 수치, 생활 습관과 함께 볼 때 더 유용합니다."
          ]
        ]
      ),
      guide("bmi-limits", "Limits of BMI", "BMI의 한계", [
        [
          "A muscular athlete can have a high BMI without excess fat, while an older adult can show a normal BMI but still have low muscle mass and higher metabolic risk. This is why body composition and clinical context matter.",
          "근육량이 많은 운동선수는 체지방이 높지 않아도 BMI가 높게 나올 수 있고, 반대로 고령자는 BMI가 정상이어도 근육량 감소와 대사 위험이 함께 존재할 수 있습니다. 그래서 체성분과 임상 맥락이 중요합니다."
        ],
        [
          "If your BMI result surprises you, do not jump straight to conclusions. Review your waist measurement, dietary pattern, training status, medical history, and how your weight has changed over time.",
          "BMI 결과가 예상과 다르더라도 성급히 결론 내릴 필요는 없습니다. 허리둘레, 식습관, 운동 상태, 병력, 최근 체중 변화 추이를 함께 확인하는 것이 더 중요합니다."
        ]
      ]),
      guide("bmi-how-to-use", "How to use the result", "BMI 결과를 활용하는 방법", [
        [
          "For personal planning, BMI is most helpful when paired with a realistic goal. Someone below the healthy range may focus on energy intake and resistance training, while someone above the healthy range may review calorie balance, sleep, and sustainable activity habits.",
          "개인 건강 계획에서 BMI는 현실적인 목표와 함께 볼 때 가장 유용합니다. 정상 범위보다 낮다면 충분한 에너지 섭취와 근력 운동을 점검하고, 높다면 칼로리 균형, 수면, 지속 가능한 활동 습관을 함께 살펴보는 식입니다."
        ],
        [
          "On content sites, a strong BMI page can keep users engaged by answering the next question immediately: What does my number mean, how reliable is it, and what should I compare it with next?",
          "콘텐츠 사이트 관점에서도 좋은 BMI 페이지는 계산값만 보여주지 않고 다음 질문까지 연결해 줍니다. 내 수치는 무엇을 뜻하는지, 얼마나 신뢰할 수 있는지, 다음에 어떤 지표와 비교해야 하는지까지 안내해야 체류 시간이 늘어납니다."
        ]
      ]),
      guide("bmi-next-step", "Recommended next steps", "추천 다음 단계", [
        [
          "If your BMI sits outside the common healthy range, that does not automatically mean poor health. It means the result deserves context. Compare it with resting blood pressure, sleep quality, physical activity, and professional advice if needed.",
          "BMI가 일반적인 정상 범위를 벗어난다고 해서 곧바로 건강이 나쁘다는 뜻은 아닙니다. 다만 추가 맥락이 필요하다는 신호로 볼 수 있습니다. 혈압, 수면의 질, 신체 활동량, 필요 시 전문가 상담과 함께 비교해 보세요."
        ],
        [
          "Users who want a more complete energy picture can move naturally from this page to a BMR or calorie calculator, which is why internal linking matters for both usability and SEO.",
          "보다 구체적인 에너지 계획이 필요한 사용자는 자연스럽게 BMR 계산기나 칼로리 계산기로 이어질 수 있습니다. 이런 내부 링크 구조는 사용성뿐 아니라 SEO 측면에서도 중요합니다."
        ]
      ])
    ],
    faq: [
      faq(
        "Is BMI accurate for athletes?",
        "BMI는 운동선수에게 정확한가요?",
        "Not always. High muscle mass can push BMI upward even when body fat is moderate.",
        "항상 그렇지는 않습니다. 근육량이 많으면 체지방이 높지 않아도 BMI가 높게 나올 수 있습니다."
      ),
      faq(
        "Should BMI be used for children?",
        "BMI를 어린이에게도 같은 기준으로 쓰나요?",
        "Children usually require age- and sex-specific percentile charts rather than adult BMI bands.",
        "어린이는 성인 BMI 기준 대신 연령과 성별을 반영한 백분위 기준을 사용하는 것이 일반적입니다."
      )
    ],
    relatedCalculators: ["bmr-calculator", "calorie-calculator", "age-calculator"]
  },
  {
    slug: "bmr-calculator",
    category: "Health",
    title: text("BMR Calculator", "BMR 계산기"),
    shortDescription: text(
      "Estimate basal metabolic rate using age, sex, height, and weight.",
      "나이, 성별, 키, 체중으로 기초대사량을 계산합니다."
    ),
    metaTitle: text(
      "BMR Calculator for Basal Metabolic Rate | OmniCal",
      "기초대사량 BMR 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Calculate BMR with the Mifflin-St Jeor equation and learn how to use basal metabolic rate in nutrition planning.",
      "미플린-세인트조르 공식으로 BMR을 계산하고 영양 계획에 활용하는 방법을 확인하세요."
    ),
    keywords: [
      text("BMR calculator", "BMR 계산기"),
      text("basal metabolic rate", "기초대사량"),
      text("metabolism", "대사량")
    ],
    inputs: [
      {
        id: "age",
        type: "number",
        label: text("Age", "나이"),
        placeholder: text("30", "30"),
        min: 0,
        required: true
      },
      {
        id: "gender",
        type: "select",
        label: text("Sex", "성별"),
        required: true,
        options: [
          { value: "male", label: text("Male", "남성") },
          { value: "female", label: text("Female", "여성") }
        ]
      },
      {
        id: "weight",
        type: "number",
        label: text("Weight (kg)", "체중(kg)"),
        placeholder: text("70", "70"),
        min: 0,
        step: 0.1,
        required: true
      },
      {
        id: "height",
        type: "number",
        label: text("Height (cm)", "키(cm)"),
        placeholder: text("175", "175"),
        min: 0,
        step: 0.1,
        required: true
      }
    ],
    resultLabel: text("Estimated BMR", "추정 BMR"),
    formulaKey: "bmr",
    guide: [
      guide("bmr-basics", "What BMR means", "BMR의 의미", [
        [
          "BMR estimates the calories needed to keep your body alive at rest, covering essential functions such as breathing, circulation, and cellular repair.",
          "BMR은 완전한 휴식 상태에서 호흡, 혈액순환, 세포 회복 같은 기본 생명 활동을 유지하는 데 필요한 칼로리를 추정합니다."
        ],
        [
          "It is not the same as your full daily calorie need because it does not include structured exercise, work movement, digestion, or lifestyle activity.",
          "BMR은 하루 전체 필요 열량과 같지 않습니다. 운동, 업무 중 움직임, 소화, 생활 활동량이 포함되지 않기 때문입니다."
        ]
      ]),
      guide("bmr-equation", "Why the formula matters", "공식이 중요한 이유", [
        [
          "The Mifflin-St Jeor formula is commonly used because it offers a practical balance between simplicity and usefulness for general adults.",
          "미플린-세인트조르 공식은 일반 성인 기준에서 단순성과 실용성의 균형이 좋아 널리 사용됩니다."
        ],
        [
          "No predictive formula is perfect, but using a recognized equation creates a consistent baseline for planning and comparison.",
          "어떤 예측 공식도 완벽하지는 않지만, 널리 검증된 공식을 사용하면 계획과 비교의 기준점을 안정적으로 만들 수 있습니다."
        ]
      ]),
      guide("bmr-application", "How to apply BMR", "BMR 활용법", [
        [
          "Once you know your BMR, the next step is multiplying it by an activity factor to estimate total daily energy expenditure. That is why BMR and calorie calculators often work best together.",
          "BMR을 알게 되면 다음 단계는 활동 계수를 곱해 TDEE를 추정하는 것입니다. 그래서 BMR 계산기와 칼로리 계산기는 함께 보는 것이 가장 효과적입니다."
        ],
        [
          "People trying to lose weight, maintain performance, or support recovery can all use BMR as a starting benchmark before refining intake based on real-world results.",
          "감량, 유지, 퍼포먼스, 회복을 목표로 하는 사람 모두 BMR을 출발점으로 삼고 실제 변화를 보며 섭취량을 조정할 수 있습니다."
        ]
      ]),
      guide("bmr-caution", "Important cautions", "해석 시 주의점", [
        [
          "Metabolic adaptation, thyroid conditions, medication use, and body composition can all shift real calorie needs away from formula estimates.",
          "대사 적응, 갑상선 질환, 약물, 체성분 차이는 실제 필요 열량을 공식 추정치와 다르게 만들 수 있습니다."
        ],
        [
          "Treat the result as a planning number, then observe your weight trend, energy, hunger, and workout quality over several weeks.",
          "결과는 계획 수치로 활용하고, 이후 몇 주간 체중 추이, 에너지 수준, 식욕, 운동 품질을 함께 관찰하면서 보정하는 것이 좋습니다."
        ]
      ])
    ],
    faq: [
      faq(
        "Is BMR the same as maintenance calories?",
        "BMR과 유지 칼로리는 같은가요?",
        "No. Maintenance calories are higher because they include activity and digestion.",
        "아닙니다. 유지 칼로리는 활동량과 소화 에너지까지 포함하므로 더 높습니다."
      ),
      faq(
        "Why does sex affect BMR formulas?",
        "왜 성별이 BMR 공식에 반영되나요?",
        "Most predictive equations use sex because average body composition differs across large populations.",
        "대부분의 예측 공식은 평균적인 체성분 차이를 반영하기 위해 성별 요소를 사용합니다."
      )
    ],
    relatedCalculators: ["calorie-calculator", "bmi-calculator", "age-calculator"]
  },
  {
    slug: "calorie-calculator",
    category: "Health",
    title: text("Calorie Calculator", "칼로리 계산기"),
    shortDescription: text(
      "Estimate daily maintenance calories using BMR and activity level.",
      "기초대사량과 활동 수준을 바탕으로 하루 유지 칼로리를 추정합니다."
    ),
    metaTitle: text(
      "Calorie Calculator for Daily Energy Needs | OmniCal",
      "하루 필요 칼로리 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Estimate maintenance calories from age, sex, height, weight, and activity level. Great for diet planning and goal setting.",
      "나이, 성별, 키, 체중, 활동 수준을 반영한 하루 필요 칼로리 계산기입니다."
    ),
    keywords: [
      text("calorie calculator", "칼로리 계산기"),
      text("maintenance calories", "유지 칼로리"),
      text("TDEE", "TDEE")
    ],
    inputs: [
      {
        id: "age",
        type: "number",
        label: text("Age", "나이"),
        required: true,
        placeholder: text("30", "30")
      },
      {
        id: "gender",
        type: "select",
        label: text("Sex", "성별"),
        required: true,
        options: [
          { value: "male", label: text("Male", "남성") },
          { value: "female", label: text("Female", "여성") }
        ]
      },
      {
        id: "weight",
        type: "number",
        label: text("Weight (kg)", "체중(kg)"),
        required: true,
        placeholder: text("70", "70"),
        step: 0.1
      },
      {
        id: "height",
        type: "number",
        label: text("Height (cm)", "키(cm)"),
        required: true,
        placeholder: text("175", "175"),
        step: 0.1
      },
      {
        id: "activity",
        type: "select",
        label: text("Activity level", "활동 수준"),
        required: true,
        options: [
          { value: "sedentary", label: text("Sedentary", "거의 앉아서 생활") },
          { value: "light", label: text("Lightly active", "가벼운 활동") },
          { value: "moderate", label: text("Moderately active", "보통 활동") },
          { value: "active", label: text("Very active", "활동량 많음") },
          {
            value: "athlete",
            label: text("Athlete / extra active", "운동선수 수준")
          }
        ]
      }
    ],
    resultLabel: text("Estimated daily calories", "하루 추정 칼로리"),
    formulaKey: "calorie",
    guide: [
      guide("calorie-definition", "What maintenance calories mean", "유지 칼로리란 무엇인가", [
        [
          "Maintenance calories represent the approximate amount of energy needed to keep body weight stable at your current activity level.",
          "유지 칼로리는 현재 활동 수준에서 체중을 대체로 유지하기 위해 필요한 에너지의 대략적인 양입니다."
        ],
        [
          "This number is useful because it turns vague nutrition goals into something measurable, adjustable, and trackable over time.",
          "이 수치는 막연한 식단 목표를 측정 가능하고 조정 가능한 계획으로 바꿔 준다는 점에서 중요합니다."
        ]
      ]),
      guide("calorie-factors", "Why calorie needs change", "필요 칼로리가 달라지는 이유", [
        [
          "Two people with the same weight can still require different calories because of age, body composition, movement, job demands, training volume, and hormonal status.",
          "같은 체중이라도 나이, 체성분, 일상 활동량, 직업 특성, 운동량, 호르몬 상태에 따라 필요 칼로리는 달라질 수 있습니다."
        ],
        [
          "That is why calculators should be treated as smart estimates rather than perfect prescriptions.",
          "그래서 계산기 결과는 정답이라기보다 정교한 추정치로 받아들이는 것이 적절합니다."
        ]
      ]),
      guide("calorie-goals", "Using calorie targets for goals", "목표별 칼로리 활용법", [
        [
          "For weight loss, many users start with a modest deficit to reduce the chance of burnout and poor adherence. For muscle gain, a small surplus often works better than aggressive overfeeding.",
          "감량 목표라면 과도한 제한보다 완만한 적자로 시작하는 편이 지속 가능성이 높습니다. 증량 목표도 지나친 과식보다 소폭 흑자로 시작하는 것이 더 효율적인 경우가 많습니다."
        ],
        [
          "A good calculator page keeps users on site by helping them move from a single number to a realistic weekly action plan.",
          "좋은 계산기 페이지는 숫자 하나를 보여주는 데 그치지 않고, 이를 주간 실행 계획으로 연결해 줌으로써 체류 시간을 높입니다."
        ]
      ]),
      guide("calorie-tracking", "How to validate the estimate", "계산값을 검증하는 방법", [
        [
          "Track body weight trends, hunger, training output, and energy levels for two to four weeks. Then adjust intake based on what actually happens.",
          "2주에서 4주 정도 체중 추이, 식욕, 운동 퍼포먼스, 에너지 수준을 추적한 뒤 실제 반응에 맞게 섭취량을 조정하세요."
        ],
        [
          "This feedback loop matters more than any single formula because real physiology is dynamic.",
          "실제 생리는 계속 변하기 때문에, 단일 공식보다 이런 피드백 루프가 더 중요합니다."
        ]
      ])
    ],
    faq: [
      faq(
        "Should I eat exactly this number every day?",
        "매일 이 숫자만큼 정확히 먹어야 하나요?",
        "Not necessarily. Many people do well with a weekly average instead of identical daily intake.",
        "반드시 그렇지는 않습니다. 많은 사람들은 매일 같은 섭취량보다 주간 평균 개념으로 접근해도 충분합니다."
      ),
      faq(
        "Why did my weight not change at the predicted pace?",
        "예상한 속도로 체중이 변하지 않는 이유는 무엇인가요?",
        "Water balance, tracking error, and metabolic adaptation can all shift real progress.",
        "수분 변화, 기록 오차, 대사 적응 등이 실제 변화 속도에 영향을 줄 수 있습니다."
      )
    ],
    relatedCalculators: ["bmr-calculator", "bmi-calculator", "percentage-calculator"]
  },
  {
    slug: "age-calculator",
    category: "Everyday",
    title: text("Age Calculator", "나이 계산기"),
    shortDescription: text(
      "Calculate age in years, months, and days between two dates.",
      "두 날짜 사이의 나이를 연, 월, 일 단위로 계산합니다."
    ),
    metaTitle: text("Age Calculator by Birth Date | OmniCal", "생년월일 기반 나이 계산기 | OmniCal"),
    metaDescription: text(
      "Find exact age from a birth date to any comparison date, including total elapsed days.",
      "생년월일부터 기준일까지의 만 나이와 총 경과 일수를 계산합니다."
    ),
    keywords: [
      text("age calculator", "나이 계산기"),
      text("date difference", "날짜 차이"),
      text("birth date age", "생년월일 나이")
    ],
    inputs: [
      {
        id: "birthDate",
        type: "date",
        label: text("Birth date", "생년월일"),
        required: true
      },
      {
        id: "compareDate",
        type: "date",
        label: text("Compare to", "기준일"),
        required: true,
        defaultValue: "2026-03-24"
      }
    ],
    resultLabel: text("Calculated age", "계산된 나이"),
    formulaKey: "age",
    guide: [
      guide("age-purpose", "Why exact age calculation matters", "정확한 나이 계산이 중요한 이유", [
        [
          "Age calculation appears simple until formal use cases appear. Enrollment, insurance, visa processing, and employment forms often need a clear standard tied to a specific date.",
          "나이 계산은 단순해 보이지만 공식 문서가 개입되면 복잡해질 수 있습니다. 입학, 보험, 비자, 고용 서류 등에서는 특정 기준일을 전제로 한 명확한 산정이 필요합니다."
        ],
        [
          "A reliable age calculator helps users avoid mistakes caused by rough mental math or confusing local conventions.",
          "정확한 나이 계산기는 대충 계산하거나 지역별 관행을 혼동해서 생기는 실수를 줄여 줍니다."
        ]
      ]),
      guide("age-method", "How the result is derived", "결과 산출 방식", [
        [
          "This calculator compares the birth date and reference date by year, month, and day, adjusting when the current month or day has not yet been reached.",
          "이 계산기는 생년월일과 기준일을 연, 월, 일 단위로 비교하며, 아직 해당 월이나 날짜가 지나지 않았으면 이를 반영해 조정합니다."
        ],
        [
          "That approach provides a practical exact-age output for most everyday and administrative contexts.",
          "이 방식은 대부분의 일상 및 행정 상황에서 활용하기 좋은 정확한 나이 결과를 제공합니다."
        ]
      ]),
      guide("age-use-cases", "Common use cases", "대표 활용 사례", [
        [
          "Parents use age calculations for school readiness, vaccination schedules, and pediatric milestones. Adults often use them for pension rules, legal forms, or anniversary planning.",
          "부모는 입학 시기, 예방접종 일정, 성장 발달 확인에 나이 계산을 활용하고, 성인은 연금 규정, 법적 서류, 기념일 계산 등에 자주 사용합니다."
        ],
        [
          "On an SEO-focused utility site, this kind of broad-use tool attracts recurring search demand throughout the year.",
          "SEO 관점에서도 이런 범용 도구는 연중 꾸준한 검색 수요를 만들 수 있는 강점이 있습니다."
        ]
      ]),
      guide("age-caution", "Points to confirm", "확인해야 할 점", [
        [
          "Some official systems use inclusive counting or define age differently for legal purposes. Always check the policy when the output is used for compliance or contracts.",
          "일부 제도는 세는 나이처럼 포함 계산을 사용하거나, 법적 목적에 따라 다른 연령 기준을 적용할 수 있습니다. 계약이나 규정 준수 목적이라면 반드시 해당 기준을 확인하세요."
        ],
        [
          "If your audience is global, it helps to explain these differences directly on the page to build trust and reduce bounce.",
          "글로벌 사용자를 대상으로 한다면 이런 차이를 페이지에서 직접 설명해 주는 것이 신뢰 형성과 이탈률 감소에 도움이 됩니다."
        ]
      ])
    ],
    faq: [
      faq(
        "Can I calculate age on a future date?",
        "미래 날짜 기준으로도 나이를 계산할 수 있나요?",
        "Yes, as long as the comparison date is after the birth date.",
        "네. 기준일이 생년월일보다 이후라면 계산할 수 있습니다."
      ),
      faq(
        "Does this use international age?",
        "이 계산기는 만 나이 기준인가요?",
        "Yes. It follows an exact elapsed-date approach similar to international age counting.",
        "네. 경과 날짜를 기준으로 하는 일반적인 만 나이 방식에 가깝습니다."
      )
    ],
    relatedCalculators: ["time-difference-calculator", "percentage-calculator", "bmi-calculator"]
  },
  {
    slug: "percentage-calculator",
    category: "Math",
    title: text("Percentage Calculator", "퍼센트 계산기"),
    shortDescription: text(
      "Calculate percentages, percentage increase, decrease, and change rate.",
      "퍼센트, 증가율, 감소율, 변화율을 계산합니다."
    ),
    metaTitle: text(
      "Percentage Calculator for Increase and Change | OmniCal",
      "퍼센트 증가율 및 변화율 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Solve common percentage questions including increase, decrease, what is X percent of Y, and percentage change.",
      "증가율, 감소율, 특정 비율 계산, 변화율 계산을 한 번에 처리할 수 있는 퍼센트 계산기입니다."
    ),
    keywords: [
      text("percentage calculator", "퍼센트 계산기"),
      text("percentage increase", "퍼센트 증가"),
      text("percentage change", "변화율")
    ],
    inputs: [
      {
        id: "mode",
        type: "select",
        label: text("Calculation mode", "계산 모드"),
        required: true,
        options: [
          { value: "what-is", label: text("What is X% of Y?", "X% of Y") },
          { value: "increase", label: text("Increase by X%", "X% 증가") },
          { value: "decrease", label: text("Decrease by X%", "X% 감소") },
          { value: "change", label: text("Percentage change", "변화율") }
        ]
      },
      {
        id: "value",
        type: "number",
        label: text("Base value", "기준값"),
        required: true,
        placeholder: text("100", "100"),
        step: 0.01
      },
      {
        id: "percent",
        type: "number",
        label: text("Percent", "퍼센트"),
        required: true,
        placeholder: text("15", "15"),
        step: 0.01
      },
      {
        id: "original",
        type: "number",
        label: text("Original value for change mode", "변화율 비교 기준값"),
        placeholder: text("80", "80"),
        step: 0.01
      }
    ],
    resultLabel: text("Calculated result", "계산 결과"),
    formulaKey: "percentage",
    guide: [
      guide("percentage-basics", "Why percentage math matters", "퍼센트 계산이 중요한 이유", [
        [
          "Percentages make comparisons easier because they turn raw numbers into proportional relationships.",
          "퍼센트는 절대값을 비율 관계로 바꿔 주기 때문에 비교를 훨씬 쉽게 만듭니다."
        ],
        [
          "That is why percentages appear everywhere: discounts, growth metrics, conversion rates, tax rates, and financial reporting.",
          "그래서 퍼센트는 할인, 성장 지표, 전환율, 세율, 재무 보고처럼 거의 모든 분야에 등장합니다."
        ]
      ]),
      guide("percentage-modes", "Choosing the right mode", "올바른 계산 모드 선택", [
        [
          "Many calculation mistakes happen because users mix up percentage of a value with percentage change between values.",
          "퍼센트 계산에서 자주 생기는 오류는 어떤 값의 일부 비율과 두 값 사이 변화율을 혼동하는 데서 발생합니다."
        ],
        [
          "A strong calculator interface solves this by naming the modes clearly and explaining what each output actually means.",
          "좋은 계산기 UI는 모드를 명확히 구분하고 각 결과가 무엇을 의미하는지 설명함으로써 이런 실수를 줄여 줍니다."
        ]
      ]),
      guide("percentage-business", "Business and pricing examples", "비즈니스와 가격 예시", [
        [
          "If a product goes from 80 to 100, the increase is 25 percent, not 20 percent, because the original value is the denominator.",
          "상품 가격이 80에서 100으로 오르면 증가율은 20%가 아니라 25%입니다. 기준이 되는 원래 값이 분모이기 때문입니다."
        ],
        [
          "This type of nuance matters in dashboards, sales reports, ad campaigns, and year-over-year comparisons.",
          "이런 차이는 대시보드, 매출 보고서, 광고 캠페인, 전년 대비 비교에서 매우 중요합니다."
        ]
      ]),
      guide("percentage-content", "Why this page can rank well", "이 페이지가 검색에 유리한 이유", [
        [
          "Percentage queries are high-intent because users usually need an answer immediately while working on shopping, budgeting, schoolwork, or analysis.",
          "퍼센트 관련 검색은 의도가 뚜렷한 편입니다. 쇼핑, 예산, 학습, 분석 중 즉시 답이 필요한 경우가 많기 때문입니다."
        ],
        [
          "Adding examples, explanations, and related finance tools turns a simple utility into a durable search landing page.",
          "예시와 해설, 관련 금융 도구를 함께 제공하면 단순 계산기를 장기적인 검색 랜딩 페이지로 확장할 수 있습니다."
        ]
      ])
    ],
    faq: [
      faq(
        "What is the difference between percent and percentage points?",
        "퍼센트와 퍼센트포인트의 차이는 무엇인가요?",
        "Percentage points describe the arithmetic difference between two rates, while percent often describes relative change.",
        "퍼센트포인트는 두 비율의 단순 차이를 말하고, 퍼센트는 상대적 변화율을 뜻하는 경우가 많습니다."
      ),
      faq(
        "Why is percentage change based on the original value?",
        "왜 변화율은 원래 값을 기준으로 계산하나요?",
        "Because the original value is the starting reference used to measure relative movement.",
        "원래 값이 상대적 변화를 판단하는 출발 기준점이기 때문입니다."
      )
    ],
    relatedCalculators: ["vat-calculator", "loan-calculator", "mortgage-calculator"]
  },
  {
    slug: "loan-calculator",
    category: "Finance",
    title: text("Loan Calculator", "대출 계산기"),
    shortDescription: text(
      "Estimate monthly payment, total repayment, and total interest for a standard amortizing loan.",
      "원리금균등 대출의 월 납입액, 총 상환액, 총 이자를 계산합니다."
    ),
    metaTitle: text(
      "Loan Calculator for Monthly Payment | OmniCal",
      "월 납입액 대출 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Calculate monthly loan payments, total interest, and total repayment for a fixed-rate loan.",
      "고정 금리 대출의 월 상환액과 총 이자 부담을 계산해 주는 대출 계산기입니다."
    ),
    keywords: [
      text("loan calculator", "대출 계산기"),
      text("monthly payment", "월 상환액"),
      text("amortization", "원리금균등")
    ],
    inputs: [
      {
        id: "principal",
        type: "number",
        label: text("Loan amount", "대출 원금"),
        required: true,
        placeholder: text("200000", "200000"),
        step: 1
      },
      {
        id: "annualRate",
        type: "number",
        label: text("Annual interest rate (%)", "연이율(%)"),
        required: true,
        placeholder: text("5.5", "5.5"),
        step: 0.01
      },
      {
        id: "years",
        type: "number",
        label: text("Repayment period (years)", "상환 기간(년)"),
        required: true,
        placeholder: text("5", "5"),
        step: 1
      }
    ],
    resultLabel: text("Estimated monthly payment", "추정 월 상환액"),
    formulaKey: "loan",
    guide: [
      guide("loan-basics", "How loan payments work", "대출 상환 구조 이해", [
        [
          "Most consumer loans are repaid through regular installments that cover both interest and principal. Early payments are usually weighted more heavily toward interest.",
          "대부분의 소비자 대출은 이자와 원금을 함께 포함한 정기 상환 방식으로 갚습니다. 초기 납입금은 보통 이자 비중이 더 큰 편입니다."
        ],
        [
          "That is why the headline monthly payment does not tell the whole story unless you also examine total interest paid across the full term.",
          "그래서 월 상환액만 보고 판단하면 부족할 수 있으며, 전체 기간 동안의 총이자도 함께 봐야 실제 부담을 이해할 수 있습니다."
        ]
      ]),
      guide("loan-rate-term", "Interest rate versus term length", "금리와 기간의 상호작용", [
        [
          "A lower rate reduces financing cost, but extending the term can still raise total interest even if the monthly payment looks friendlier.",
          "금리가 낮아지면 금융 비용은 줄어들지만, 상환 기간이 길어지면 월 부담이 낮아 보여도 총이자는 오히려 커질 수 있습니다."
        ],
        [
          "Good decision-making requires balancing affordability today against cost over time.",
          "좋은 의사결정은 현재의 부담 가능성과 장기 비용을 함께 비교하는 데서 나옵니다."
        ]
      ]),
      guide("loan-budget", "Budgeting with loan results", "예산 계획에 활용하기", [
        [
          "This calculator is useful for checking whether a planned borrowing amount fits your monthly cash flow before you apply.",
          "대출 신청 전 예상 차입 규모가 월 현금흐름 안에 들어오는지 점검하는 데 이 계산기가 유용합니다."
        ],
        [
          "If the payment feels tight, users can test smaller principal amounts, lower rates, or shorter terms to compare scenarios quickly.",
          "월 상환액이 부담된다면 원금을 줄이거나 금리를 조정하거나 기간을 바꿔 보며 시나리오를 비교할 수 있습니다."
        ]
      ]),
      guide("loan-seo", "Why finance tools need explanation", "금융 도구에 해설이 필요한 이유", [
        [
          "Finance pages are higher-trust environments than casual utility pages. Users and ad platforms both look for clarity, completeness, and transparent explanations.",
          "금융 도구 페이지는 단순 유틸리티보다 더 높은 신뢰를 요구합니다. 사용자와 광고 플랫폼 모두 명확성, 완성도, 투명한 설명을 중요하게 봅니다."
        ],
        [
          "That makes long-form guidance, FAQs, and assumptions especially important on loan-related content.",
          "따라서 대출 관련 콘텐츠에는 긴 해설, FAQ, 계산 가정 설명이 특히 중요합니다."
        ]
      ])
    ],
    faq: [
      faq(
        "Does this include fees or penalties?",
        "수수료나 중도상환수수료도 포함되나요?",
        "No. This version focuses on principal, interest rate, and term only.",
        "아니요. 현재 버전은 원금, 금리, 기간만 반영합니다."
      ),
      faq(
        "What if my interest rate is zero?",
        "금리가 0%이면 어떻게 계산되나요?",
        "The calculator divides the principal evenly across the repayment months.",
        "원금을 전체 상환 개월 수로 나누어 균등 분할합니다."
      )
    ],
    relatedCalculators: ["mortgage-calculator", "percentage-calculator", "vat-calculator"]
  },
  {
    slug: "mortgage-calculator",
    category: "Finance",
    title: text("Mortgage Calculator", "모기지 계산기"),
    shortDescription: text(
      "Estimate monthly housing cost including loan payment, taxes, and insurance.",
      "원리금, 재산세, 보험료를 포함한 월 주거비를 추정합니다."
    ),
    metaTitle: text(
      "Mortgage Calculator with Taxes and Insurance | OmniCal",
      "세금과 보험 포함 모기지 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Calculate a practical monthly mortgage estimate using home price, down payment, rate, taxes, and insurance.",
      "주택 가격, 계약금, 금리, 세금, 보험료를 반영한 현실적인 모기지 계산기입니다."
    ),
    keywords: [
      text("mortgage calculator", "모기지 계산기"),
      text("home loan", "주택 대출"),
      text("housing payment", "주거비")
    ],
    inputs: [
      { id: "homePrice", type: "number", label: text("Home price", "주택 가격"), required: true, placeholder: text("500000", "500000") },
      { id: "downPayment", type: "number", label: text("Down payment", "계약금"), required: true, placeholder: text("100000", "100000") },
      { id: "annualRate", type: "number", label: text("Annual interest rate (%)", "연이율(%)"), required: true, placeholder: text("6.1", "6.1"), step: 0.01 },
      { id: "years", type: "number", label: text("Loan term (years)", "대출 기간(년)"), required: true, placeholder: text("30", "30") },
      { id: "annualTax", type: "number", label: text("Annual property tax", "연간 재산세"), required: true, placeholder: text("4800", "4800") },
      { id: "annualInsurance", type: "number", label: text("Annual insurance", "연간 보험료"), required: true, placeholder: text("1800", "1800") }
    ],
    resultLabel: text("Estimated monthly housing cost", "추정 월 주거비"),
    formulaKey: "mortgage",
    guide: [
      guide("mortgage-reality", "Why mortgage estimates should be realistic", "현실적인 모기지 추정이 중요한 이유", [
        [
          "Many first-time buyers focus only on principal and interest, then get surprised by taxes, insurance, and maintenance.",
          "첫 주택 구매자는 원리금만 보고 판단하는 경우가 많지만, 실제로는 세금, 보험, 유지비까지 더해져 체감 부담이 커질 수 있습니다."
        ],
        [
          "A better mortgage page reflects real monthly housing cost rather than an overly optimistic headline payment.",
          "좋은 모기지 페이지는 지나치게 낙관적인 숫자 대신 현실적인 월 주거비를 보여줘야 합니다."
        ]
      ]),
      guide("mortgage-down", "Role of the down payment", "계약금의 역할", [
        [
          "A larger down payment lowers the financed amount and can improve the monthly payment profile immediately.",
          "계약금이 커질수록 대출 원금이 줄어들고 월 상환 부담도 즉시 낮아질 수 있습니다."
        ],
        [
          "In some markets, it can also affect insurance requirements or lender risk perception.",
          "시장에 따라서는 보험 가입 조건이나 대출 심사에도 영향을 줄 수 있습니다."
        ]
      ]),
      guide("mortgage-afford", "Affordability interpretation", "부담 가능성 해석", [
        [
          "Affordability is not only about qualifying for the loan. It is about whether the payment fits your full budget after savings, childcare, transport, and emergencies.",
          "부담 가능성은 단순히 대출 심사를 통과하느냐의 문제가 아닙니다. 저축, 육아, 교통, 비상자금까지 고려한 전체 예산 안에서 감당 가능한지가 더 중요합니다."
        ],
        [
          "This makes mortgage calculators especially useful when paired with scenario testing and other budgeting tools.",
          "그래서 모기지 계산기는 다양한 시나리오 비교와 다른 예산 도구와 함께 사용할 때 가치가 더 커집니다."
        ]
      ]),
      guide("mortgage-trust", "Trust signals on finance pages", "금융 페이지의 신뢰 요소", [
        [
          "Detailed assumptions, transparent formulas, and sensible disclaimers make a big difference on pages dealing with borrowing decisions.",
          "대출 결정을 다루는 페이지에서는 계산 가정, 공식 설명, 적절한 주의 문구가 신뢰에 큰 영향을 줍니다."
        ],
        [
          "This style of content also supports stronger AdSense readiness because the page reads like a responsible tool resource instead of a thin affiliate shell.",
          "이런 구조는 페이지를 얇은 홍보형 페이지가 아니라 책임감 있는 도구형 리소스로 보이게 해, 애드센스 승인 준비에도 유리합니다."
        ]
      ])
    ],
    faq: [
      faq("Is PMI included here?", "PMI가 포함되어 있나요?", "No. This starter version includes taxes and insurance, but not mortgage insurance.", "아니요. 현재 버전은 재산세와 보험료만 포함하며 PMI는 제외합니다."),
      faq("Can I use this for fixed-rate scenarios only?", "고정금리 시나리오만 계산 가능한가요?", "Yes. The sample formula assumes a fixed rate across the full term.", "네. 이 샘플은 전체 기간 동안 고정금리를 가정합니다.")
    ],
    relatedCalculators: ["loan-calculator", "percentage-calculator", "vat-calculator"]
  },
  {
    slug: "vat-calculator",
    category: "Finance",
    title: text("VAT Calculator", "VAT 계산기"),
    shortDescription: text(
      "Add or extract value-added tax from a net or gross amount.",
      "세전 금액에 VAT를 추가하거나 세금 포함 금액에서 VAT를 역산합니다."
    ),
    metaTitle: text(
      "VAT Calculator for Tax Inclusive and Exclusive Pricing | OmniCal",
      "세전·세후 금액 VAT 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Calculate VAT-inclusive prices or extract VAT from gross totals with a flexible tax rate.",
      "세율을 입력해 VAT 포함 금액 계산 또는 세후 금액에서 세전 금액 역산이 가능합니다."
    ),
    keywords: [
      text("VAT calculator", "VAT 계산기"),
      text("value added tax", "부가가치세"),
      text("tax inclusive price", "세금 포함 가격")
    ],
    inputs: [
      {
        id: "mode",
        type: "select",
        label: text("Mode", "모드"),
        required: true,
        options: [
          { value: "add", label: text("Add VAT to net amount", "세전 금액에 VAT 추가") },
          { value: "extract", label: text("Extract VAT from gross amount", "세후 금액에서 VAT 분리") }
        ]
      },
      { id: "amount", type: "number", label: text("Amount", "금액"), required: true, placeholder: text("1000", "1000"), step: 0.01 },
      { id: "rate", type: "number", label: text("VAT rate (%)", "VAT 세율(%)"), required: true, placeholder: text("10", "10"), step: 0.01 }
    ],
    resultLabel: text("Final amount", "최종 금액"),
    formulaKey: "vat",
    guide: [
      guide("vat-purpose", "Why VAT clarity matters", "VAT를 명확히 보여줘야 하는 이유", [
        [
          "Customers and business partners need to know whether a quoted number includes tax. Confusion around tax-inclusive pricing can create friction, mistrust, and accounting errors.",
          "고객과 거래처는 제시된 금액에 세금이 포함되어 있는지 알아야 합니다. 세금 포함 여부가 불분명하면 혼선, 불신, 회계 오류가 생길 수 있습니다."
        ],
        [
          "A clear VAT calculator solves this immediately and supports pricing transparency on international websites.",
          "명확한 VAT 계산기는 이런 문제를 즉시 해결하고, 글로벌 웹사이트의 가격 투명성을 높여 줍니다."
        ]
      ]),
      guide("vat-add-extract", "Adding versus extracting VAT", "VAT 추가와 역산의 차이", [
        [
          "Adding VAT starts with a net amount and calculates the tax on top. Extracting VAT starts with a gross amount and separates the included tax portion.",
          "VAT 추가는 세전 금액에서 시작해 세금을 더하는 방식이고, 역산은 세후 총액에서 포함된 세금을 분리하는 방식입니다."
        ],
        [
          "These two operations use different math, so the interface should state them plainly to avoid user mistakes.",
          "두 방식은 계산식이 다르므로 사용자 실수를 줄이기 위해 UI에서 분명히 구분해 주는 것이 중요합니다."
        ]
      ]),
      guide("vat-global", "VAT in global operations", "글로벌 운영에서의 VAT", [
        [
          "If you serve multiple countries, VAT treatment often changes by market, product type, and customer location. A calculator like this can support both internal operations and user self-service.",
          "여러 국가를 상대할 경우 VAT 처리 방식은 시장, 상품 유형, 고객 위치에 따라 달라질 수 있습니다. 이런 계산기는 내부 운영과 사용자 셀프 서비스 모두에 도움이 됩니다."
        ],
        [
          "Tool pages with practical examples also perform better as search content because they answer the why behind the number.",
          "실전 예시를 함께 제공하는 도구 페이지는 숫자뿐 아니라 이유까지 설명해 주기 때문에 검색 콘텐츠로도 더 강합니다."
        ]
      ]),
      guide("vat-best-practice", "Best practices for pricing pages", "가격 페이지 운영 팁", [
        [
          "Whenever possible, label whether prices are tax inclusive, disclose the VAT rate, and explain when regional variations apply.",
          "가능하다면 가격에 세금 포함 여부를 명시하고, VAT 세율과 국가별 변동 가능성을 함께 안내하세요."
        ],
        [
          "That level of clarity supports both trust and monetization readiness because the page reads like a responsible business resource.",
          "이 정도의 명확성은 사용자 신뢰뿐 아니라 수익화 준비 측면에서도 유리합니다. 페이지가 책임감 있는 비즈니스 리소스로 보이기 때문입니다."
        ]
      ])
    ],
    faq: [
      faq("Can I use GST or sales tax here too?", "GST나 판매세 계산에도 쓸 수 있나요?", "The math is similar, but local tax rules can differ. Use the right terminology for your market.", "수학적 계산은 비슷하지만 세법은 지역마다 다를 수 있습니다. 시장에 맞는 용어와 규칙을 확인하세요."),
      faq("Why is extracted VAT smaller than applying the same rate on top?", "같은 세율인데 역산 VAT가 더 작게 보이는 이유는 무엇인가요?", "Because the tax is being separated from a total that already includes tax, not added to a net base.", "역산은 세금이 이미 포함된 총액에서 세금을 분리하는 것이므로, 세전 금액에 더하는 계산과 기준이 다르기 때문입니다.")
    ],
    relatedCalculators: ["percentage-calculator", "loan-calculator", "unit-converter"]
  },
  {
    slug: "unit-converter",
    category: "Everyday",
    title: text("Unit Converter", "단위 변환기"),
    shortDescription: text(
      "Convert length, weight, and temperature values across common units.",
      "길이, 무게, 온도 단위를 자주 쓰는 기준으로 변환합니다."
    ),
    metaTitle: text(
      "Unit Converter for Length, Weight, and Temperature | OmniCal",
      "길이·무게·온도 단위 변환기 | OmniCal"
    ),
    metaDescription: text(
      "Convert common units for length, weight, and temperature with a fast online converter.",
      "길이, 무게, 온도 단위를 빠르게 변환할 수 있는 온라인 단위 변환기입니다."
    ),
    keywords: [
      text("unit converter", "단위 변환기"),
      text("length converter", "길이 변환"),
      text("temperature converter", "온도 변환")
    ],
    inputs: [
      { id: "category", type: "select", label: text("Category", "카테고리"), required: true, options: [{ value: "length", label: text("Length", "길이") }, { value: "weight", label: text("Weight", "무게") }, { value: "temperature", label: text("Temperature", "온도") }] },
      { id: "value", type: "number", label: text("Value", "값"), required: true, placeholder: text("1", "1"), step: 0.001 },
      { id: "fromUnit", type: "select", label: text("From unit", "변환 전 단위"), required: true, options: [{ value: "meter", label: text("Meter", "미터") }, { value: "kilometer", label: text("Kilometer", "킬로미터") }, { value: "mile", label: text("Mile", "마일") }, { value: "foot", label: text("Foot", "피트") }, { value: "kilogram", label: text("Kilogram", "킬로그램") }, { value: "gram", label: text("Gram", "그램") }, { value: "pound", label: text("Pound", "파운드") }, { value: "ounce", label: text("Ounce", "온스") }, { value: "celsius", label: text("Celsius", "섭씨") }, { value: "fahrenheit", label: text("Fahrenheit", "화씨") }, { value: "kelvin", label: text("Kelvin", "켈빈") }] },
      { id: "toUnit", type: "select", label: text("To unit", "변환 후 단위"), required: true, options: [{ value: "meter", label: text("Meter", "미터") }, { value: "kilometer", label: text("Kilometer", "킬로미터") }, { value: "mile", label: text("Mile", "마일") }, { value: "foot", label: text("Foot", "피트") }, { value: "kilogram", label: text("Kilogram", "킬로그램") }, { value: "gram", label: text("Gram", "그램") }, { value: "pound", label: text("Pound", "파운드") }, { value: "ounce", label: text("Ounce", "온스") }, { value: "celsius", label: text("Celsius", "섭씨") }, { value: "fahrenheit", label: text("Fahrenheit", "화씨") }, { value: "kelvin", label: text("Kelvin", "켈빈") }] }
    ],
    resultLabel: text("Converted value", "변환 결과"),
    formulaKey: "unit-converter",
    guide: [
      guide("unit-why", "Why converters attract consistent traffic", "단위 변환기가 꾸준한 트래픽을 만드는 이유", [
        [
          "Unit conversion is a classic high-frequency task. People search for it during shopping, travel planning, engineering work, homework, fitness tracking, and global communication.",
          "단위 변환은 매우 빈번한 작업입니다. 쇼핑, 여행 계획, 엔지니어링, 숙제, 운동 기록, 글로벌 커뮤니케이션 과정에서 계속 검색 수요가 발생합니다."
        ],
        [
          "That makes it a strong cornerstone utility for a broader calculator hub.",
          "그래서 단위 변환기는 더 큰 계산기 허브의 핵심 유입 도구가 될 수 있습니다."
        ]
      ]),
      guide("unit-categories", "Understanding measurement categories", "측정 카테고리 이해", [
        [
          "Length and weight usually convert through a fixed ratio, while temperature requires formula-based offsets.",
          "길이와 무게는 보통 고정 비율로 변환되지만, 온도는 기준점 차이가 있기 때문에 별도의 공식이 필요합니다."
        ],
        [
          "Explaining that difference helps users trust the result rather than treating the tool like a black box.",
          "이 차이를 설명해 주면 사용자는 결과를 더 신뢰하게 되고, 단순한 블랙박스 도구로 느끼지 않게 됩니다."
        ]
      ]),
      guide("unit-errors", "Common conversion mistakes", "자주 발생하는 실수", [
        [
          "Users often select units from different categories, such as pounds to meters, which is not a valid direct conversion.",
          "사용자는 종종 파운드에서 미터처럼 서로 다른 카테고리 단위를 선택하는 실수를 합니다. 이런 조합은 직접 변환이 불가능합니다."
        ],
        [
          "Defensive validation and clear error messages are important for usability and perceived quality.",
          "방어적 검증과 명확한 오류 메시지는 사용성과 품질 인식에 매우 중요합니다."
        ]
      ]),
      guide("unit-seo", "How to deepen the page for SEO", "SEO를 위해 페이지를 깊게 만드는 방법", [
        [
          "Adding explanations, examples, and related links turns a simple converter into a credible resource page.",
          "설명, 예시, 관련 링크를 추가하면 단순 변환기를 신뢰도 높은 리소스 페이지로 바꿀 수 있습니다."
        ],
        [
          "This is especially effective for AdSense approval because the page demonstrates clear user value beyond a minimal script.",
          "이는 최소 기능만 있는 스크립트가 아니라 실제 사용자 가치가 있는 페이지라는 점을 보여 주기 때문에 애드센스 승인에도 유리합니다."
        ]
      ])
    ],
    faq: [
      faq("Why are some unit pairs invalid?", "왜 일부 단위 조합은 유효하지 않나요?", "Because units must belong to the same measurement category to convert meaningfully.", "의미 있는 변환을 하려면 같은 측정 카테고리에 속한 단위여야 하기 때문입니다."),
      faq("Is temperature conversion a ratio?", "온도 변환도 단순 비율인가요?", "No. Temperature scales use different zero points, so formulas include offsets.", "아니요. 온도는 기준점이 달라 단순 배율이 아니라 보정식이 들어갑니다.")
    ],
    relatedCalculators: ["time-difference-calculator", "vat-calculator", "percentage-calculator"]
  },
  {
    slug: "time-difference-calculator",
    category: "Everyday",
    title: text("Time Difference Calculator", "시차 계산기"),
    shortDescription: text(
      "Convert a date and time from one timezone to another and review the hour difference.",
      "한 시간대의 날짜와 시간을 다른 시간대로 변환하고 시차를 확인합니다."
    ),
    metaTitle: text(
      "Time Difference Calculator Across Timezones | OmniCal",
      "시간대별 시차 계산기 | OmniCal"
    ),
    metaDescription: text(
      "Convert meeting times between global timezones including UTC, KST, PST, EST, CET, IST, and JST.",
      "UTC, KST, PST, EST, CET, IST, JST 등 주요 시간대 간 시차를 계산합니다."
    ),
    keywords: [
      text("time difference calculator", "시차 계산기"),
      text("timezone converter", "시간대 변환"),
      text("meeting time converter", "회의 시간 변환")
    ],
    inputs: [
      { id: "startDateTime", type: "datetime-local", label: text("Date and time", "기준 날짜와 시간"), required: true },
      { id: "startTimezone", type: "select", label: text("From timezone", "기준 시간대"), required: true, options: [{ value: "UTC", label: text("UTC", "UTC") }, { value: "KST", label: text("KST (UTC+9)", "KST (UTC+9)") }, { value: "PST", label: text("PST (UTC-8)", "PST (UTC-8)") }, { value: "EST", label: text("EST (UTC-5)", "EST (UTC-5)") }, { value: "CET", label: text("CET (UTC+1)", "CET (UTC+1)") }, { value: "IST", label: text("IST (UTC+5:30)", "IST (UTC+5:30)") }, { value: "JST", label: text("JST (UTC+9)", "JST (UTC+9)") }] },
      { id: "endTimezone", type: "select", label: text("To timezone", "대상 시간대"), required: true, options: [{ value: "UTC", label: text("UTC", "UTC") }, { value: "KST", label: text("KST (UTC+9)", "KST (UTC+9)") }, { value: "PST", label: text("PST (UTC-8)", "PST (UTC-8)") }, { value: "EST", label: text("EST (UTC-5)", "EST (UTC-5)") }, { value: "CET", label: text("CET (UTC+1)", "CET (UTC+1)") }, { value: "IST", label: text("IST (UTC+5:30)", "IST (UTC+5:30)") }, { value: "JST", label: text("JST (UTC+9)", "JST (UTC+9)") }] }
    ],
    resultLabel: text("Converted time", "변환된 시간"),
    formulaKey: "time-difference",
    guide: [
      guide("timezone-why", "Why timezone tools matter", "시간대 계산기가 중요한 이유", [
        [
          "Distributed teams, global customers, and online events make timezone conversion a daily need for many professionals.",
          "분산 근무 팀, 글로벌 고객, 온라인 이벤트 환경에서는 시간대 변환이 많은 사람에게 일상적인 필요가 됩니다."
        ],
        [
          "A trustworthy tool should do more than show another clock. It should explain the actual hour difference and alert users to date changes.",
          "신뢰할 수 있는 도구는 단순히 다른 시간만 보여주는 데 그치지 않고, 실제 시차와 날짜 변경 가능성까지 이해시키는 역할을 해야 합니다."
        ]
      ]),
      guide("timezone-day", "Watch the calendar day", "날짜 변경을 꼭 확인해야 하는 이유", [
        [
          "A meeting at 9 p.m. in one location may already be the next day elsewhere. Missing that shift is one of the most common scheduling mistakes.",
          "한 지역의 오후 9시는 다른 지역에서는 이미 다음 날일 수 있습니다. 이 날짜 이동을 놓치는 것은 국제 일정에서 가장 흔한 실수 중 하나입니다."
        ],
        [
          "Calculator pages that mention this explicitly feel more helpful and more authoritative.",
          "이 점을 명확히 설명하는 계산기 페이지는 훨씬 더 친절하고 전문적으로 느껴집니다."
        ]
      ]),
      guide("timezone-dst", "Daylight saving caution", "서머타임 주의", [
        [
          "This starter calculator uses fixed offsets for clarity, which is useful for sample implementation and many quick checks.",
          "이 스타터 버전은 구현 단순성과 예측 가능성을 위해 고정 UTC 오프셋을 사용합니다. 빠른 확인용으로는 충분히 유용합니다."
        ],
        [
          "For production expansion, many teams later add daylight saving and city-based timezone databases for even greater accuracy.",
          "실서비스로 확장할 때는 도시 기반 시간대 데이터와 서머타임 반영 기능을 추가하는 경우가 많습니다."
        ]
      ]),
      guide("timezone-seo", "Why content depth helps here too", "이 도구에도 깊은 콘텐츠가 필요한 이유", [
        [
          "People searching for time differences often need context for meetings, support windows, shipping cutoffs, or event launches.",
          "시차를 검색하는 사용자는 회의, 고객 지원, 배송 마감, 이벤트 시작 같은 실제 상황을 함께 고려하는 경우가 많습니다."
        ],
        [
          "Adding interpretation and examples transforms a utility into a genuinely useful landing page.",
          "해석과 예시를 더하면 단순 유틸리티가 실제로 유용한 랜딩 페이지로 바뀝니다."
        ]
      ])
    ],
    faq: [
      faq("Does this include daylight saving time?", "서머타임도 반영되나요?", "No. The starter version uses fixed offsets for simplicity.", "아니요. 현재 스타터 버전은 단순화를 위해 고정 오프셋을 사용합니다."),
      faq("Can I use this for remote meeting planning?", "원격 회의 일정 조정에도 쓸 수 있나요?", "Yes. It is useful for quick comparisons across common business timezones.", "네. 주요 업무 시간대 간 빠른 비교에 유용합니다.")
    ],
    relatedCalculators: ["age-calculator", "unit-converter", "percentage-calculator"]
  }
];
