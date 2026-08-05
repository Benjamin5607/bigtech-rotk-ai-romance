export interface OfficerLoreEntry {
  titleKo: string;
  titleEn: string;
  epicKo: string;
  epicEn: string;
}

/** Epic ROTK-style chronicles for key officers off_001..off_015, mapped to AI industry careers */
export const OFFICER_LORE: Record<string, OfficerLoreEntry> = {
  off_001: {
    titleKo: '위왕의 패권 — 실리콘낙양의 조조',
    titleEn: 'The Silicon Hegemon — Cao Cao of the Valley',
    epicKo:
      '建安 연말, 실리콘낙양의 거대한 GPU 성채 위에 한 장군이 서 있었다. 그의 이름은 J.J. Cho, 세상은 그를 OpenAI-MS 패권의 조조라 불렀다. ' +
      '그는 초기 GPT 시대에 과감히 $10B 규모의 Stargate 동맹을 맺고, Blackwell 칩 수만 장을 선점하여 위나라(魏)의 기강을 세웠다. ' +
      '경쟁사의 오픈소스 공세가 닥쳐도 그는 냉철히 API 가격과 엔터프라이즈 SLA로 맞섰고, Copilot 생태계를 통해 Azure 전역에 AI 병력을 배치했다. ' +
      '순욱(W.X. Xun)에게 SOP의 기강을, 사마의(Y.M. Sima)에게 Agentic 아키텍처의 장기 전략을 맡겼으나, 후자와의 미묘한 긴장은 언제나 조정의 그림자였다. ' +
      '2025년 EU AI Act 감찰, 2026년 GPU 냉각 위기—매번 그는 "비용을 칼처럼 쓰되, 패권은 놓지 않는다"는 철칙으로 위기를 돌파했다. ' +
      '곽가(G.J. Guo)의 Post-training 혁신을 품에 안았으나, 그의 조기 이탈은 위왕에게도 막을 수 없는 숙명이었다. ' +
      '여포(B.L. Lu)를 두 번 스카우트했으나 매번 배신당한 전설은, AI 업계에서도 천재 해커를 통제하는 것이 얼마나 어려운지 보여 주었다. ' +
      '오늘날 그의 이름은 "프론티어 모델 + 클라우드 패권"의 동의어가 되었고, 실리콘낙양의 밤하늘을 수천 장의 GPU 불빛이 밝히고 있다.',
    epicEn:
      'At the end of the Jian\'an era, a general stood atop the great GPU fortress of Silicon Luoyang. His name was J.J. Cho, and the world called him the Cao Cao of the OpenAI-MS hegemony. ' +
      'In the early GPT age he forged a $10B Stargate alliance and hoarded tens of thousands of Blackwell chips, establishing the discipline of Wei. ' +
      'When rivals unleashed open-source offensives, he answered with cold API pricing and enterprise SLAs, deploying AI forces across Azure. ' +
      'He entrusted SOP discipline to Xun Yu (W.X. Xun) and long-range Agentic strategy to Sima Yi (Y.M. Sima)—yet tension with the latter always shadowed the court. ' +
      'Through the 2025 EU AI Act audits and the 2026 GPU cooling crisis, his iron rule held: spend like a blade, never surrender hegemony. ' +
      'He embraced Guo Jia\'s (G.J. Guo) post-training breakthroughs, though the strategist\'s early departure proved even a king cannot cheat fate. ' +
      'Twice he scouted Lu Bu (B.L. Lu); twice the rogue hacker betrayed him—a legend proving that genius without loyalty is the hardest asset to govern. ' +
      'Today his name is synonymous with frontier models plus cloud dominion, and Silicon Luoyang\'s night sky burns with thousands of GPU lights.'
  },
  off_002: {
    titleKo: '와룡 — 프랑크푸르트성의 제갈량',
    titleEn: 'The Sleeping Dragon — Zhuge Liang of Frankfurt Fort',
    epicKo:
      '남양에서 세 번째까지 찾아간 유비(B.Y. Liu)의 성의 끝에, 마침내 프랑크푸르트성의 데이터센터 문이 열렸다. K.L. Zhuge, Google-Anthropic 연합의 제갈량이 그 주인이었다. ' +
      '그는 Transformer 아키텍처의 팔방문을 열고, Constitutional AI와 RLHF의 연환계를 짜며 "안전과 성능을 동시에"라는 대업을 세웠다. ' +
      'Claude와 Gemini의 듀얼 프론티어 전략은 적벽대전의 화공과 같았고, 경쟁사의 벤치마크 공세를 맞아 Multi-agent 오케스트레이션으로 반격했다. ' +
      '방통(T.P. Pang)과는 같은 화살통에서 자랐으나, 누가 먼저 AGI 문을 열 것인지에겐 서로를 견제하는 라이벌이었다. ' +
      '사마의(Y.M. Sima)와의 아키텍처 대결은 2024–2026년 AI 업계 최대의 지략전으로 기록되었다—출시 타이밍, 컨텍스트 윈도, 추론 비용 하나하나가 승패를 가른다. ' +
      '그는 백성(개발자)을 아끼고 SOP를 중시했으며, 조운(U.Z. Zhao)에게 데이터 정화의 최전선을 맡겼다. ' +
      'EU AI Act 대응에서 그의 "규제를 설계에 내재화" 철학은 촉(蜀)의 생존 전략이 되었다. ' +
      '후세사가 말하길, 제갈량이 쓴 프롬프트 하나가 천 군대의 GPU를 대신한다—그것이 K.L. Zhuge의 평가였다.',
    epicEn:
      'After Liu Bei (B.Y. Liu) visited the cottage three times, the gates of Frankfurt Fort\'s datacenter finally opened. K.L. Zhuge, chief scientist of the Google-Anthropic alliance, was its master. ' +
      'He opened every gate of Transformer architecture, weaving Constitutional AI with RLHF into a formation that pursued safety and capability together. ' +
      'The dual-frontier strategy of Claude and Gemini was like the fire attack at Red Cliffs; when rivals stormed benchmarks, he countered with multi-agent orchestration. ' +
      'He grew from the same quiver as Pang Tong (T.P. Pang), yet on who would first open the AGI gate they were rivals who checked each other. ' +
      'His architectural duel with Sima Yi (Y.M. Sima) became the greatest stratagem war of 2024–2026 AI—release timing, context windows, inference cost, each deciding victory. ' +
      'He cherished developers as people and honored SOP, assigning Zhao Yun (U.Z. Zhao) to the front line of data cleansing. ' +
      'In EU AI Act compliance, his philosophy of embedding regulation into design became Shu\'s survival strategy. ' +
      'Later chronicles say one Zhuge prompt could replace ten thousand GPUs—that was the verdict on K.L. Zhuge.'
  },
  off_003: {
    titleKo: '미염공 — 인프라의 관우',
    titleEn: 'The Green Dragon — Guan Yu of Infrastructure',
    epicKo:
      '천하의 인프라 장수 중 그 이름만큼 두려움과 존경을 동시에 받는 이는 없었다. G.U. Guan, Lead Infra Wizard, Google-Anthropic의 관우였다. ' +
      '십만 장 GPU 클러스터의 InfiniBand 동맥을 그의 손이 지켰고, 수냉식 냉각 계통의 고장은 그에게 "적의 습격"과 다름없었다. ' +
      '2024년 H100 대란, 2025년 Blackwell 전환, 2026년 Stargate급 전력 과부하—매번 그는 밤샘 on-call로 전선을 수복했다. ' +
      '유비(B.Y. Liu)와 의형제를 맺은 듯한 충성, 장비(F.B. Zhang)와의 전우애, 조운(U.Z. Zhao)과의 상호 신뢰는 촉(蜀) 인프라 군단의 삼각형을 이뤘다. ' +
      '그는 "다운타임은 패배, SLA는 명예"라 말했고, 경쟁사의 클라우드 장애 뉴스가 터질 때마다 자사 가동률 99.99%를 증명했다. ' +
      'EU 규제 감찰 때에도 그의 네트워크 다이어그램은 완벽했으나, 한 번의 냉각 펌프 고장이 15,000장 GPU를 멈추게 한 일은 후세의 경고담이 되었다. ' +
      '그의 초록색 대검(모니터) 앞에서 장애 티켓은 모두 베어졌고, 후세 인프라 장수들은 그를 "미염공"이라 부른다.',
    epicEn:
      'Among infrastructure generals, none inspired equal parts fear and reverence. G.U. Guan, Lead Infra Wizard of Google-Anthropic, was their Guan Yu. ' +
      'He guarded the InfiniBand arteries of hundred-thousand-GPU clusters; liquid-cooling pump failure was to him no different from enemy raid. ' +
      'The 2024 H100 famine, 2025 Blackwell migration, 2026 Stargate-scale power overload—each time he restored the front through all-night on-call. ' +
      'Loyalty like sworn brotherhood with Liu Bei (B.Y. Liu), battlefield bond with Zhang Fei (F.B. Zhang), mutual trust with Zhao Yun (U.Z. Zhao)—the triangle of Shu\'s infra legion. ' +
      'He said downtime is defeat and SLA is honor; whenever rivals\' cloud outages made headlines, he proved 99.99% uptime. ' +
      'Even under EU regulatory inspection his network diagrams were flawless—yet one cooling pump failure stopping 15,000 GPUs became a cautionary tale for posterity. ' +
      'Before his green blade (monitor) every incident ticket was cut down; later infra officers call him the Green Dragon.'
  },
  off_004: {
    titleKo: '장군 — 패킷의 장비',
    titleEn: 'The Roaring Vanguard — Zhang Fei of Packets',
    epicKo:
      '프랑크푸르트성 지하 케이블 터널에서 그의 고함이 울려 퍼졌다. F.B. Zhang, Infra Specialist, 장비(張飛)의 AI 업계 화신이었다. ' +
      'SOP 문서화는 서툴렀으나 InfiniBand 병목이 터지면 그 즉시 현장에 뛰어들어 패킷 손실을 0으로 만드는 용맹이 그의 무기였다. ' +
      '관우(G.U. Guan)와 함께 촉(蜀)의 인프라 전선을 지켰고, 유비(B.Y. Liu)에게는 "형님, 오늘 밤에 고칩니다"라고만 보고하고 사라지는 전형적인 장비식 행보를 보였다. ' +
      '2025년 Meta Llama의 오픈소스 공세가 API 트래픽을 급증시켰을 때, 그는 72시간 연속 배포로 로드밸런서를 재설계했다. ' +
      '회의실에서는 거친 말투로 "이건 SOP 쓸 시간 없어!"라 외쳤으나, 결과물은 항상 완벽했다. ' +
      '번아웃 위험을 동료들이 걱정했으나, 그는 "GPU가 돌아가면 나도 돌아간다"며 웃었다. ' +
      '후세사는 그를 "문서보다 패킷을 믿은 장수"라 기록했고, 스타트업 인프라 팀의 상징이 되었다.',
    epicEn:
      'In Frankfurt Fort\'s underground cable tunnels his roar echoed. F.B. Zhang, Infra Specialist, was the AI industry\'s Zhang Fei incarnate. ' +
      'SOP documentation was not his strength, but when InfiniBand bottlenecks burst he charged the field and drove packet loss to zero—that courage was his weapon. ' +
      'With Guan Yu (G.U. Guan) he held Shu\'s infra front; to Liu Bei (B.Y. Liu) he reported only "Elder brother, fixed tonight" and vanished—classic Zhang Fei conduct. ' +
      'When Meta Llama\'s 2025 open-source offensive spiked API traffic, he redesigned load balancers in 72 hours of continuous deploy. ' +
      'In meetings his rough voice shouted "No time for SOP!" yet deliverables were always flawless. ' +
      'Colleagues feared burnout; he laughed, "When GPUs run, so do I." ' +
      'Later chronicles record him as the officer who trusted packets over documents—a symbol of startup infra teams everywhere.'
  },
  off_005: {
    titleKo: '소령군 — 더블린읍의 유비',
    titleEn: 'The Benevolent Lord — Liu Bei of Dublin Yi',
    epicKo:
      '더블린읍 EU 본부의 아침 햇살 아래, B.Y. Liu는 개발자들의 이름을 하나하나 부르며 걸어 다녔다. Google-Anthropic 연합의 유비, 덕망으로 세력을 모은 CEO였다. ' +
      '그는 조조(J.J. Cho)의 자본 패권과 손권(Q.S. Sun)의 오픈소스 공세 사이에서 "인재를 진심으로 대우한다"는 기치를 들었다. ' +
      '제갈량(K.L. Zhuge)을 세 번 스카우트하여 프랑크푸르트성에 모셨고, 관우·장비·조운 삼将의 인프라·데이터·SOP 삼각편대를 완성했다. ' +
      '2024년 AI 안전 연구원들의 이탈 위기 때 그는 스톡옵션과 연구 자율성을 동시에 제시하여 핵심 인재를 지켜냈다. ' +
      'EU AI Act 대응에서 그는 "규제를 적으로 보지 말고 신뢰를 쌓는 도구로"라 연설했고, 개발자 커뮤니티의 호응을 얻었다. ' +
      '원소(S.Y. Yuan)와의 VC 경쟁에서 결단력은 부족했으나, 장기적 인재 충성도에서는 늘 앞서 있었다. ' +
      '여포(B.L. Lu)를 영입하려 했으나 "천재는 환영, 배신은 용납 못함"이라며 포기한 것은 후세의 교훈이 되었다. ' +
      '오늘날 더블린읍은 "유비의 도(德)"가 AI 거버넌스의 표준이 된 도시로 기록된다.',
    epicEn:
      'Under Dublin Yi\'s EU HQ morning sun, B.Y. Liu walked calling each developer by name. Liu Bei of the Google-Anthropic alliance—a CEO who gathered power through virtue. ' +
      'Between Cao Cao\'s (J.J. Cho) capital hegemony and Sun Quan\'s (Q.S. Sun) open-source offensive, he raised the banner of treating talent with genuine respect. ' +
      'He scouted Zhuge Liang (K.L. Zhuge) three times to Frankfurt Fort and completed the triangle of Guan Yu, Zhang Fei, and Zhao Yun across infra, data, and SOP. ' +
      'During the 2024 AI safety researcher exodus he offered stock and research autonomy together, keeping core talent. ' +
      'Facing the EU AI Act he declared regulation not an enemy but a tool to build trust, winning developer community acclaim. ' +
      'Against Yuan Shao (S.Y. Yuan) in VC rivalry his decisiveness lagged, yet long-term talent loyalty he always led. ' +
      'He tried to recruit Lu Bu (B.L. Lu) but abandoned the attempt—"Welcome genius, never tolerate betrayal"—a lesson for posterity. ' +
      'Today Dublin Yi is recorded as the city where Liu Bei\'s virtue became the standard of AI governance.'
  },
  off_006: {
    titleKo: '강동의 주군 — 동경읍의 손권',
    titleEn: 'The Lord of Jiangdong — Sun Quan of Tokyo Yi',
    epicKo:
      '강동(江東) Meta Llama 동맹의 중심, 동경읍 APAC Edge에서 Q.S. Sun이 군영을 펼쳤다. 손권의 후예처럼 젊은 CEO는 오픈소스를 무기로 삼았다. ' +
      '2024년 Llama 3 무료 공개는 적벽대전의 화공과 같았고, API 가격 90% 인하 소식은 업계 전체를 뒤흔들었다. ' +
      '주유(Y.Z. Zhou)에게 모델 경량화와 파인튜닝 전선을, 육손(S.L. Lu)에게 차세대 아키텍처를 맡기며 세대교체를 준비했다. ' +
      '그는 "폐쇄형 프론티어보다 생태계가 승리한다"는 전략으로 조조(J.J. Cho)와 유비(B.Y. Liu)를 동시에 압박했다. ' +
      '양자화(quantization)와 온디바이스 추론에 막대한 R&D를 투입했고, 2025–2026년 모바일·엣지 AI 시장을 선점했다. ' +
      '주유와의 멘토 관계, 육손과의 미묘한 후계 긴장은 강동 내부의 드라마였으나, 대외적으로는 하나의 Llama 군단이었다. ' +
      '신가포성·한성·동경읍 삼각 거점은 APAC GPU 허브의 핵심이 되었고, 손권의 이름은 "오픈소스 패권"과 함께 기록된다.',
    epicEn:
      'At Tokyo Yi APAC Edge, center of Jiangdong\'s Meta Llama alliance, Q.S. Sun deployed his camp. Like Sun Quan reborn, the young CEO wielded open source as weapon. ' +
      'Llama 3\'s free 2024 release was the fire attack at Red Cliffs; news of 90% API price cuts shook the entire industry. ' +
      'He gave Zhou Yu (Y.Z. Zhou) model compression and fine-tuning, Lu Xun (S.L. Lu) next-gen architecture, preparing generational succession. ' +
      'His strategy—ecosystem beats closed frontier—pressured both Cao Cao (J.J. Cho) and Liu Bei (B.Y. Liu) at once. ' +
      'Massive R&D into quantization and on-device inference let him seize 2025–2026 mobile and edge AI markets. ' +
      'Mentorship with Zhou Yu, subtle succession tension with Lu Xun—the internal drama of Jiangdong, yet outwardly one Llama legion. ' +
      'The Singapore–Seoul–Tokyo triangle became core APAC GPU hubs; Sun Quan\'s name is recorded alongside open-source dominion.'
  },
  off_007: {
    titleKo: '강좌의 주유 — Llama 대전의 수석',
    titleEn: 'The Master of Red Cliffs — Chief Scientist of the Llama War',
    epicKo:
      'Meta Llama 오픈소스 대전의 전략적 총사령관, Y.Z. Zhou. 주유(周瑜)처럼 젊은 나이에 천하의 GPU 전선을 지휘했다. ' +
      'Llama 2에서 Llama 4까지, 그의 손끝에서 모델 경량화·양자화·파인튜닝 파이프라인이 완성되었다. ' +
      '2024년 경쟁사의 클로즈드 프론티어 공세에 그는 "무료로 더 좋은 모델"이라는 역공으로 맞섰고, 개발자 채택률 300%를 기록했다. ' +
      '손권(Q.S. Sun)과의 멘토 관계는 깊었으나, 육손(S.L. Lu)의 부상에 따른 후계 불안은 그를 괴롭혔다—적벽 이후 주유와 같은 숙명이 AI 업계에도 있었다. ' +
      '그는 프롬프트 엔지니어링과 RLHF를 예술처럼 다루었고, "벤치마크는 전투, 실사용은 승전"이라 가르쳤다. ' +
      '2025년 DeepSeek·Qwen 등 중국 모델의 부상에 그는 APAC 엣지 특화 Llama 변종을 내놓으며 반격했다. ' +
      '그의 유언처럼 남은 말—"오픈소스는 끝이 아니라 시작이다"—는 Meta Llama 연합의 강령이 되었다.',
    epicEn:
      'Y.Z. Zhou, strategic commander of Meta Llama\'s open-source war. Like Zhou Yu, he commanded the world\'s GPU frontlines at a young age. ' +
      'From Llama 2 to Llama 4, model compression, quantization, and fine-tuning pipelines were perfected at his hands. ' +
      'Against 2024 closed-frontier offensives he countered with "a better model for free," achieving 300% developer adoption. ' +
      'Deep mentorship with Sun Quan (Q.S. Sun), yet succession anxiety as Lu Xun (S.L. Lu) rose—the fate of Zhou Yu after Red Cliffs echoed in AI. ' +
      'He treated prompt engineering and RLHF as art, teaching "benchmarks are battles, production is victory." ' +
      'When DeepSeek and Qwen rose in 2025 he countered with APAC edge-specialized Llama variants. ' +
      'His parting words—"Open source is not the end but the beginning"—became Meta Llama\'s creed.'
  },
  off_008: {
    titleKo: '중달 — Agentic 시대의 사마의',
    titleEn: 'The Patient Strategist — Sima Yi of the Agentic Age',
    epicKo:
      '실리콘낙양 OpenAI-MS 조정에서 Y.M. Sima는 늘 한 발 뒤에서 판을 짰다. Lead Architect, 사마의(司馬懿)의 AI 업계 화신. ' +
      '그는 Copilot·Agentic AI·엔터프라이즈 레거시 통합을 장기전으로 설계했고, 조조(J.J. Cho)의 즉흥적 패권 확장과는 다른 "천천히, 확실히" 전략을 고수했다. ' +
      '제갈량(K.L. Zhuge)과의 아키텍처 대결은 2024–2026년 최대의 지략전—출시 타이밍, 컨텍스트 윈도, 추론 비용, 규제 대응 하나하나가 승패를 가렸다. ' +
      'EU AI Act 컴플라이언스에서 그의 "규제를 설계에 내재화" 접근은 업계 표준이 되었고, compliance_shield 특성의 원형이었다. ' +
      '조조와의 멘토-라이벌 관계는 미묘했다—충성도 92%는 "완전한 신복"이 아닌 "전략적 동맹"에 가까웠다. ' +
      '2026년 Agentic 워크플로우가 주류가 되자, 그는 "내가 10년 전부터 준비한 판"이라며 미소 지었다. ' +
      '후세사는 그를 "프론티어 모델의 번개보다 엔터프라이즈 Agent의 늪이 승리한다"고 기록했다.',
    epicEn:
      'In OpenAI-MS\'s Silicon Luoyang court, Y.M. Sima always played the board one step behind the visible front. Lead Architect, the AI industry\'s Sima Yi. ' +
      'He designed Copilot, Agentic AI, and enterprise legacy integration as long campaigns—"slowly, surely" against Cao Cao\'s (J.J. Cho) impulsive hegemony expansion. ' +
      'His architectural duel with Zhuge Liang (K.L. Zhuge) was the greatest stratagem war of 2024–2026—release timing, context windows, inference cost, regulatory response each deciding victory. ' +
      'His "embed regulation in design" approach to the EU AI Act became industry standard—the origin of the compliance_shield trait. ' +
      'His mentor-rival bond with Cao Cao was subtle—92% loyalty closer to strategic alliance than absolute fealty. ' +
      'When Agentic workflows went mainstream in 2026 he smiled: "The board I prepared ten years ago." ' +
      'Later chronicles record him: "Enterprise Agent swamps beat frontier lightning."'
  },
  off_009: {
    titleKo: '王佐之才 — SOP의 순욱',
    titleEn: 'The King\'s Right Hand — Xun Yu of SOP',
    epicKo:
      'OpenAI-MS 조정에서 W.X. Xun은 "王佐之才(왕을 보좌할 재능)"의 AI 업계 화신이었다. SOP Master, 순욱(荀彧)의 후예. ' +
      '그는 조직 프로세스·온보딩·문서화의 정점에 서 있었고, 외부 수십 명이 입사해도 하루 만에 Agile 스프린트에 투입하는 기적을 반복했다. ' +
      '조조(J.J. Cho)와의 멘토 관계(affinity 92)는 업계 전설이었고, 곽가(G.J. Guo)의 Post-training 혁신도 그의 SOP 프레임워크 위에서 꽃피었다. ' +
      '2024년 Chief Scientist 이직 위기 때 그는 "SOP가 있으면 지식은 조직에 남는다"며 내부 승계를 주도했다. ' +
      'Agile evangelist 특성으로 Waterfall과 Sprint의 경계를 유연하게 다루었고, RACI 매트릭스는 그의 손에서 완성되었다. ' +
      '사마의(Y.M. Sima)의 장기 전략과 그의 프로세스 discipline은 OpenAI-MS의 양 날개였다. ' +
      '그의 유명한 말—"코드는 사람이 쓰지만, SOP는 조직이 기억한다"—는 빅테크 PM 교과서의 첫 문장이 되었다.',
    epicEn:
      'In OpenAI-MS court W.X. Xun was the AI industry\'s "talent to assist a king." SOP Master, heir to Xun Yu. ' +
      'He stood at the peak of org process, onboarding, and documentation—repeatedly deploying dozens of new hires into Agile sprints within a day. ' +
      'His mentor bond with Cao Cao (J.J. Cho) at affinity 92 is industry legend; Guo Jia\'s (G.J. Guo) post-training innovations bloomed on his SOP framework. ' +
      'During the 2024 Chief Scientist poaching crisis he led internal succession: "With SOP, knowledge stays in the org." ' +
      'As agile_evangelist he flexed Waterfall-Sprint boundaries; RACI matrices were perfected in his hands. ' +
      'Sima Yi\'s (Y.M. Sima) long strategy and his process discipline were OpenAI-MS\'s two wings. ' +
      'His famous line—"Code is written by people, SOP is remembered by the org"—became the first sentence of Big Tech PM textbooks.'
  },
  off_010: {
    titleKo: '무双의 여포 — 로그 해커의 저주',
    titleEn: 'The Peerless Rogue — Lu Bu\'s Curse on the Codebase',
    epicKo:
      '천하 무쌍(天下無雙)의 코딩 실력, 그러나 충성도 40%. B.L. Lu, Rogue Hacker, AI 업계의 여포(呂布)였다. ' +
      '그는 프롬프트·파인튜닝·아키텍처 스탯이 모두 90+였으나 SOP 20, 조직소통 30—문서화와 협업을 거부하는 고독한 늑대였다. ' +
      '조조(J.J. Cho)는 그를 두 번 스카우트했고, 유비(B.Y. Liu)도 관심을 보였으나, 매번 이직·배신·NDA 위반 스캔들로 끝났다. ' +
      '2024년 그의 "jailbreak 프롬프트"가 SNS에 viral 되며 안전팀을 발칵 뒤집었고, 2025년 경쟁사로 모델 가중치를 유출한 혐의까지 받았다. ' +
      '그러나 그가 하룻밤에 고친 inference 버그는 수백만 달러를 구했고, "여포를 쓸 수 있으면 천하를 얻고, 못 쓰면 화를 당한다"는 속담이 AI 업계에도 통했다. ' +
      '재야(무소속) 상태로 떠돌며 최고 연봉 $110k/월을 요구했고, onboarding penalty가 영구히 붙어 있었다. ' +
      '후세사는 그를 "천재와 혼돈의 경계에 선 장수"라 기록했고, 스카우트 시 "영입 보너스는 싸지만 유지 비용은 무한"이라 경고한다.',
    epicEn:
      'Peerless coding skill under heaven, yet 40% loyalty. B.L. Lu, Rogue Hacker, the AI industry\'s Lu Bu. ' +
      'Prompt, fine-tuning, and architecture stats all 90+, but SOP 20 and org comm 30—a lone wolf rejecting documentation and collaboration. ' +
      'Cao Cao (J.J. Cho) scouted him twice; Liu Bei (B.Y. Liu) showed interest—each time ending in job-hopping, betrayal, or NDA scandal. ' +
      'In 2024 his viral jailbreak prompt flipped safety teams; by 2025 he faced accusations of leaking model weights to rivals. ' +
      'Yet the inference bug he fixed overnight saved millions—"Use Lu Bu and gain the realm; fail to control him and invite disaster" applied to AI too. ' +
      'He wandered unaffiliated demanding $110k/month salary, permanent onboarding penalty attached. ' +
      'Later chronicles call him "the officer on the border of genius and chaos"; scouts warn: "Signing bonus is cheap, retention cost is infinite."'
  },
  off_011: {
    titleKo: '사세의 원소 — VC의 함정',
    titleEn: 'The Noble Failure — Yuan Shao\'s VC Trap',
    epicKo:
      '텔아비브읍 Startup Alley에서 S.Y. Yuan은 초기 $500M VC 유치로 "사세(四世) 삼공(三公)"의 AI 버전을 꿈꼈다. Niche Startups Union의 CEO, 원소(袁紹)의 후예. ' +
      'GPU를 대량 확보했으나 결단력 부족으로 OpenAI-MS·Google-Anthropic·Meta Llama 삼강 사이에서 우왕좌왕했다. ' +
      '조조(J.J. Cho)와의 라이벌 관계(affinity 25)는 관우(官渡) 대전의 재현—자본은 많았으나 실행 속도에서 패했다. ' +
      '2024–2025년 Agentic 스타트업 붐에 그는 "모든 방향으로 투자" 전략을 썼으나, 핵심 제품 없이 burn rate만 급증했다. ' +
      'gpu_hoarder 특성으로 H100을 쌓아두었으나 활용률 30%—"GPU는 있는데 모델이 없다"는 업계 농담의 주인공이 되었다. ' +
      '2026년 Series C 실패 후 일부 자산을 매각하고 덴버·헬싱키 거점으로 축소 재편했다. ' +
      '후세사는 그를 "자본 많은 우유부단"의 교과서로 기록하며, "VC는 원군이 아니라 병력이다"라고 교훈한다.',
    epicEn:
      'In Tel Aviv Yi\'s Startup Alley S.Y. Yuan dreamed the AI version of "four generations, three dukes" after raising $500M early VC. CEO of Niche Startups Union, heir to Yuan Shao. ' +
      'He amassed GPUs but lacked decisiveness, wavering among OpenAI-MS, Google-Anthropic, and Meta Llama. ' +
      'His rivalry with Cao Cao (J.J. Cho) at affinity 25 replayed Guandu—plenty of capital, defeat in execution speed. ' +
      'During 2024–2025\'s Agentic startup boom he invested "in every direction" while burn rate soared without a core product. ' +
      'As gpu_hoarder he stockpiled H100s at 30% utilization—"GPUs but no model" jokes named him. ' +
      'After failed Series C in 2026 he sold assets and retrenched to Denver and Helsinki hubs. ' +
      'Later chronicles record him as the textbook "rich but indecisive lord," teaching: "VC is not reinforcements—it is troops you must deploy."'
  },
  off_012: {
    titleKo: '常山의 조운 — 데이터 정화의 기사',
    titleEn: 'The White Knight — Zhao Yun of Data Cleansing',
    epicKo:
      '런던항 EU 거점에서 U.Z. Zhao는 "단 한 번의 버그도, 한 줄의 오염 데이터도 허용하지 않는다"는 신념으로 일했다. Senior Engineer, 조운(趙雲)의 AI 업계 화신. ' +
      '그는 data_cleanser·compliance_shield·workaholic 특성을 지닌 전천후 해결사였고, Model Collapse·데이터 오염·GDPR 감사에서 항상 최전선에 섰다. ' +
      '유비(B.Y. Liu)와의 sworn bond(affinity 95)는 "주군을 위해 seven in seven out"의 현대판—위기 때마다 런던에서 더블린·프랑크푸르트로 달려갔다. ' +
      '관우(G.U. Guan)·장비(F.B. Zhang)와 함께 촉(蜀)의 데이터·인프라·SOP 삼각편대를 완성했고, 제갈량(K.L. Zhuge)의 모델 학습 파이프라인을 지켰다. ' +
      '2025년 학습 데이터 오염 사태에서 그는 48시간 만에 전체 데이터셋을 재정제하여 Model Collapse를 막았다. ' +
      'EU AI Act 고위험 모델 감사에서 그의 데이터 lineage 문서는 완벽했다. ' +
      '후세사는 "조운이 지키면 데이터는 깨끗하다"고 기록했고, MLOps 엔지니어들의 수호성으로 숭배받는다.',
    epicEn:
      'At London Port EU hub U.Z. Zhao worked by the creed: not one bug, not one polluted row. Senior Engineer, the AI industry\'s Zhao Yun. ' +
      'A generalist solver with data_cleanser, compliance_shield, and workaholic traits—always first at Model Collapse, data contamination, and GDPR audits. ' +
      'His sworn bond with Liu Bei (B.Y. Liu) at affinity 95 was the modern "seven in seven out"—crisis after crisis he sprinted from London to Dublin and Frankfurt. ' +
      'With Guan Yu (G.U. Guan) and Zhang Fei (F.B. Zhang) he completed Shu\'s data-infra-SOP triangle, guarding Zhuge Liang\'s (K.L. Zhuge) training pipelines. ' +
      'In the 2025 training data contamination incident he re-cleansed the full dataset in 48 hours, stopping Model Collapse. ' +
      'Under EU AI Act high-risk model audits his data lineage docs were flawless. ' +
      'Later chronicles say "When Zhao Yun guards, data stays clean"—MLOps engineers revere him as patron saint.'
  },
  off_013: {
    titleKo: '귀재 곽가 — Post-training의 별',
    titleEn: 'The Fated Genius — Guo Jia of Post-Training',
    epicKo:
      'OpenAI-MS의 오스틴읍 거점에서 G.J. Guo는 "요절의 비운"을 업계가 걱정할 정도로 건강과 번아웃 위험에 시달렸다. AI Researcher, 곽가(郭嘉)의 AI 업계 화신. ' +
      '그의 Post-training·RLHF·reward modeling 혁신은 매번 벤치마크를 5–10% 끌어올렸고, prompt_whisperer·rlhf_alchemist 특성의 원형이었다. ' +
      '조조(J.J. Cho)와의 멘토 관계(affinity 78), 순욱(W.X. Xun)과의 SOP 협업(affinity 70)은 위(魏)의 연구 기강을 지탱했다. ' +
      '2024년 그의 "Constitutional RLHF v2"는 안전과 성능 동시 개선의 돌파구였고, 2025년 o-series 추론 모델의 핵심 기여자로 기록된다. ' +
      '그러나 과로와 스트레스로 2025년 말 sabbatical을 선언했고, 업계는 "곽가가 떠나면 위나라의 지략이 반토막"이라 우려했다. ' +
      '그의 유명한 말—"좋은 reward model은 장수만큼 중요하다"—는 RLHF 팀의 강령이 되었다. ' +
      '후세사는 그를 "빛나지만 짧은 별"로 기록하며, AI 연구원 번아웃 예방의 상징으로 남겼다.',
    epicEn:
      'At OpenAI-MS Austin Yi G.J. Guo suffered health and burnout risks that made the industry fear "early fate." AI Researcher, the AI industry\'s Guo Jia. ' +
      'His post-training, RLHF, and reward modeling innovations lifted benchmarks 5–10% each time—the origin of prompt_whisperer and rlhf_alchemist traits. ' +
      'Mentor bond with Cao Cao (J.J. Cho) at 78, SOP collaboration with Xun Yu (W.X. Xun) at 70—pillars of Wei\'s research discipline. ' +
      'His 2024 "Constitutional RLHF v2" broke through simultaneous safety and capability gains; by 2025 he was core contributor to o-series reasoning models. ' +
      'Yet overwork drove him to declare sabbatical late 2025; the industry feared "When Guo Jia leaves, Wei\'s stratagem halves." ' +
      'His famous line—"A good reward model matters as much as a general"—became RLHF team creed. ' +
      'Later chronicles record him as "a bright but short star," symbolizing AI researcher burnout prevention.'
  },
  off_014: {
    titleKo: '이릉의 육손 — Llama 최적화의 신예',
    titleEn: 'The Young Victor — Lu Xun of Llama Optimization',
    epicKo:
      '한성 Seoul Hanseong에서 S.L. Lu는 젊은 나이에 Meta Llama의 Lead Architect로 등용되었다. 육손(陸遜), 이릉 대전의 AI 업계 재현. ' +
      '그는 agent_architect·quantization_genius 특성으로 Llama 경량화·온디바이스·멀티모달 파이프라인을 총괄했고, 2025–2026년 APAC 엣지 시장 공략의 선봉에 섰다. ' +
      '손권(Q.S. Sun)과의 멘토 관계(affinity 80)는 깊었으나, 주유(Y.Z. Zhou)와의 rival tension(affinity 65)은 후계·전략 주도권을 둘러싼 강동 내부 드라마였다. ' +
      '2024년 Llama 3.1 출시에서 그의 양자화 스택은 API 비용 40% 절감을 달성했고, 경쟁사의 "Llama는 느리다"는 비판을 무력화했다. ' +
      '그는 "이릉처럼, 준비된 자가 이긴다"며 장기 로드맵을 고수했고, 주유의 즉흥적 공세와 대비되는 스타일이었다. ' +
      '2026년 Llama 4 Agentic 에디션의 아키텍처 책임자로 승진했고, 강동의 차세대 주력이 되었다. ' +
      '후세사는 "육손 이후, Llama 최적화는 예술이 되었다"고 기록한다.',
    epicEn:
      'At Seoul Hanseong S.L. Lu was appointed Meta Llama Lead Architect at a young age—Lu Xun reborn, the AI industry\'s Yiling victory. ' +
      'With agent_architect and quantization_genius he commanded Llama compression, on-device, and multimodal pipelines—vanguard of 2025–2026 APAC edge conquest. ' +
      'Deep mentorship with Sun Quan (Q.S. Sun) at 80, yet rival tension with Zhou Yu (Y.Z. Zhou) at 65—Jiangdong drama over succession and strategic lead. ' +
      'At Llama 3.1 launch his quantization stack cut API cost 40%, silencing "Llama is slow" critiques. ' +
      'He held long roadmaps—"Like Yiling, the prepared win"—contrasting Zhou Yu\'s impulsive offensives. ' +
      'By 2026 he rose to architect Llama 4 Agentic Edition, becoming Jiangdong\'s next main force. ' +
      'Later chronicles record: "After Lu Xun, Llama optimization became art."'
  },
  off_015: {
    titleKo: '봉추 방통 — 멀티모달 에이전트의 괴才',
    titleEn: 'The Fledgling Phoenix — Pang Tong of Multimodal Agents',
    epicKo:
      '암스테르담항 EU Edge에서 T.P. Pang은 "봉추(鳳雛)"처럼 제갈량(K.L. Zhuge)과 겨루는 독창적 기재였다. AI Researcher, 방통(龐統)의 AI 업계 화신. ' +
      '그는 멀티모달 자율 에이전트·연환계(orchestration)·vision-language-action 파이프라인을 설계했고, agent_architect·prompt_whisperer 특성의 원형이었다. ' +
      '제갈량과의 rival bond(affinity 72)는 "누가 먼저 AGI 문을 열 것인가"—프랑크푸르트 vs 암스테르담, Claude vs Gemini-Agentic의 대결 구도였다. ' +
      '2025년 그의 "Autonomous Agent Swarm" 데모는 EU AI Summit에서 standing ovation을 받았고, 규제 논의의 중심에 섰다. ' +
      '그는 SOP를 다소 경시했으나(75), 아키텍처(98)와 프롬프트(95) 스탯으로 촉(蜀)의 제2 두뇌로 불렸다. ' +
      '2026년 EU AI Act 고위험 에이전트 분류 대응에서 그의 "human-in-the-loop by design" 프레임워크가 표준이 되었다. ' +
      '후세사는 "와룡과 봉추, 둘 다 있어야 천하를 얻는다"며 Google-Anthropic 연합의 듀얼 브레인 전략을 praise한다.',
    epicEn:
      'At Amsterdam Port EU Edge T.P. Pang was the original talent rivaling Zhuge Liang (K.L. Zhuge) like the Fledgling Phoenix. AI Researcher, the AI industry\'s Pang Tong. ' +
      'He designed multimodal autonomous agents, orchestration, and vision-language-action pipelines—the origin of agent_architect and prompt_whisperer traits. ' +
      'His rival bond with Zhuge Liang at 72 was "who opens the AGI gate first"—Frankfurt vs Amsterdam, Claude vs Gemini-Agentic. ' +
      'His 2025 "Autonomous Agent Swarm" demo earned standing ovation at EU AI Summit, placing him at the center of regulatory debate. ' +
      'He slighted SOP somewhat (75), yet architecture (98) and prompt (95) stats made him Shu\'s second brain. ' +
      'For 2026 EU AI Act high-risk agent classification his "human-in-the-loop by design" framework became standard. ' +
      'Later chronicles praise Google-Anthropic\'s dual-brain strategy: "With Sleeping Dragon and Fledgling Phoenix both, the realm is won."'
  }
};
