export interface CityLoreEntry {
  blurbKo: string;
  blurbEn: string;
}

/** Short ROTK-style chronicle blurbs for all 24 cities from provinces.ts */
export const CITY_LORE: Record<string, CityLoreEntry> = {
  city_sv: {
    blurbKo: '실리콘낙양 — OpenAI-MS 패권의 낙양. Blackwell GPU 45,000장이 밤하늘을 밝히는 AI 수도.',
    blurbEn: 'Silicon Luoyang — capital of OpenAI-MS hegemony. 45,000 Blackwell GPUs light the night sky of the AI realm.'
  },
  city_sea: {
    blurbKo: '시애틀형주 — Azure·Copilot의 북방 거점. 사마의(Y.M. Sima)가 Agentic 아키텍처를 연마한 요새.',
    blurbEn: 'Seattle Xiangzhou — northern bastion of Azure and Copilot. Fortress where Sima Yi honed Agentic architecture.'
  },
  city_aus: {
    blurbKo: '오스틴읍 — 텍사스 GPU 허브. 곽가(G.J. Guo)의 Post-training 연구 기지.',
    blurbEn: 'Austin Yi — Texas GPU hub. Research base where Guo Jia forged post-training breakthroughs.'
  },
  city_vai: {
    blurbKo: '버지니아관 — Stargate DC 초거대 데이터센터. 60,000 GPU, 위나라의 심장.',
    blurbEn: 'Virginia Pass — Stargate DC megacenter. 60,000 GPUs, the heart of Wei.'
  },
  city_nyc: {
    blurbKo: '뉴욕성 — 금융·미디어 AI 거점. Wall Street LLM과 Bloomberg 터미널이 공존하는 성.',
    blurbEn: 'New York Fort — finance and media AI hub. Wall Street LLMs and Bloomberg terminals share one fortress.'
  },
  city_tor: {
    blurbKo: '토론토군 — 캐나다 AI 안전 연구 거점. CIFAR·Vector Institute의 북방 별성.',
    blurbEn: 'Toronto Jun — Canadian AI safety research hub. Northern star of CIFAR and Vector Institute.'
  },
  city_dub: {
    blurbKo: '더블린읍 — EU HQ, 유비(B.Y. Liu)의 덕망 정치 중심. GDPR·AI Act 대응의 관문.',
    blurbEn: 'Dublin Yi — EU HQ, center of Liu Bei\'s virtue politics. Gateway for GDPR and AI Act compliance.'
  },
  city_fra: {
    blurbKo: '프랑크푸르트성 — 제갈량(K.L. Zhuge)의 와룡 거처. 38,000 GPU, 촉(蜀)의 두뇌.',
    blurbEn: 'Frankfurt Fort — Sleeping Dragon\'s Zhuge Liang abode. 38,000 GPUs, the brain of Shu.'
  },
  city_lon: {
    blurbKo: '런던항 — EU 데이터 항구. 조운(U.Z. Zhao)이 데이터 정화를 지키는 서쪽 관문.',
    blurbEn: 'London Port — EU data harbor. Western gate where Zhao Yun guards data cleansing.'
  },
  city_zur: {
    blurbKo: '취리히관 — 스위스 프라이버시·금융 AI 요새. 은행 LLM과 규제 샌드박스의 중립지.',
    blurbEn: 'Zurich Pass — Swiss privacy and finance AI fortress. Neutral ground for banking LLMs and regulatory sandboxes.'
  },
  city_par: {
    blurbKo: '파리성 — EU AI 규제·문화 AI 거점. Mistral 인근, 프랑스어 LLM 연구의 성.',
    blurbEn: 'Paris Fort — EU AI regulation and cultural AI hub. Near Mistral, fortress of French LLM research.'
  },
  city_ams: {
    blurbKo: '암스테르담항 — EU Edge 항구. 방통(T.P. Pang)의 멀티모달 에이전트 실험장.',
    blurbEn: 'Amsterdam Port — EU Edge harbor. Pang Tong\'s multimodal agent laboratory.'
  },
  city_tok: {
    blurbKo: '동경읍 — APAC Edge 수도. 손권(Q.S. Sun)의 Meta Llama 강동 본영.',
    blurbEn: 'Tokyo Yi — APAC Edge capital. Jiangdong main camp of Sun Quan\'s Meta Llama alliance.'
  },
  city_sgp: {
    blurbKo: '신가포성 — 동남아 GPU 요새. 22,000장, APAC 트래픽 허브.',
    blurbEn: 'Singapore Fort — Southeast Asia GPU fortress. 22,000 chips, APAC traffic hub.'
  },
  city_sel: {
    blurbKo: '한성 — 육손(S.L. Lu)의 Llama 최적화 기지. 삼성·네이버 AI 생태계와 맞닿은 성.',
    blurbEn: 'Seoul Hanseong — Lu Xun\'s Llama optimization base. Fortress touching Samsung and Naver AI ecosystems.'
  },
  city_mum: {
    blurbKo: '뭄바이관 — 인도 IT·아웃소싱 AI 관문. 저비용 추론, 높은 소란(unrest).',
    blurbEn: 'Mumbai Pass — India IT and outsourcing AI gateway. Low-cost inference, high unrest.'
  },
  city_bkk: {
    blurbKo: '방콕항 — 동남아 엣지 배포 항구. 모바일 Llama·로컬라이제이션 실험장.',
    blurbEn: 'Bangkok Port — Southeast Asia edge deployment harbor. Mobile Llama and localization lab.'
  },
  city_syd: {
    blurbKo: '시드니군 — 남반구 APAC 거점. 규제·다양성 데이터 수집의 별성.',
    blurbEn: 'Sydney Jun — Southern hemisphere APAC hub. Star for regulatory and diversity data collection.'
  },
  city_tlv: {
    blurbKo: '텔아비브읍 — Startup Alley. 원소(S.Y. Yuan)의 VC 군영, Agentic 스타트업 밀집지.',
    blurbEn: 'Tel Aviv Yi — Startup Alley. Yuan Shao\'s VC camp, dense with Agentic startups.'
  },
  city_szn: {
    blurbKo: '선전성 — 하드웨어 벨트 요새. HBM·GPU 패키징, 群雄의 제조 거점.',
    blurbEn: 'Shenzhen Fort — Hardware Belt fortress. HBM and GPU packaging, manufacturing hub of the warlords.'
  },
  city_blr: {
    blurbKo: '방갈로르관 — 인도 IT 수도. 저비용 MLOps·라벨링 허브, 소란 17.',
    blurbEn: 'Bangalore Pass — India IT capital. Low-cost MLOps and labeling hub, unrest 17.'
  },
  city_dxb: {
    blurbKo: '두바이항 — 중동 게이트웨이. 석유 자본·SMR 실험, ME AI 허브.',
    blurbEn: 'Dubai Port — Middle East gateway. Oil capital and SMR experiments, ME AI hub.'
  },
  city_den: {
    blurbKo: '덴버군 — Solar SMR 태양광·원자력 실험 거점. 群雄의 에너지 혁신 별성.',
    blurbEn: 'Denver Jun — Solar SMR solar and nuclear experiment hub. Warlords\' energy innovation star.'
  },
  city_hel: {
    blurbKo: '헬싱키성 — Nordic Edge. EU 데이터 주권·콜드 클라이밋 DC, 프라이버시 요새.',
    blurbEn: 'Helsinki Fort — Nordic Edge. EU data sovereignty and cold-climate DC, privacy fortress.'
  }
};
