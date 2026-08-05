export const EVENT_I18N: Record<
  string,
  {
    rotkEventNameEn: string;
    aiEventNameEn: string;
    descriptionEn: string;
    impactTextEn: string;
    options: Record<string, { labelEn: string; descriptionEn: string }>;
  }
> = {
  evt_gpu_cooling_down: {
    rotkEventNameEn: 'Locust Plague / Epidemic Outbreak (Emergency)',
    aiEventNameEn: 'GPU Cluster InfiniBand / Liquid-Cooling System Down',
    descriptionEn:
      'Liquid-cooling pump failure and InfiniBand switch overheating in Data Center Zone 2 have instantly halted 15,000 H100 GPUs!',
    impactTextEn:
      '[Waterfall Delay] Infrastructure delivery schedule +14 days. Emergency backup-region reroute costs incurred.',
    options: {
      opt_cool_1: {
        labelEn: 'Emergency traffic reroute to western backup region ($150M spend)',
        descriptionEn:
          'Deploy budget immediately to lease cloud backup regions and minimize delivery delay.'
      },
      opt_cool_2: {
        labelEn: 'On-site emergency cooling repair (14-day delay)',
        descriptionEn:
          'Repair cooling equipment on-site without extra budget. Development milestones slip.'
      }
    }
  },

  evt_chief_scientist_poached: {
    rotkEventNameEn: 'Core General Defects / Dies (Talent Exodus)',
    aiEventNameEn: 'Chief AI Scientist Poached by Rival',
    descriptionEn:
      'The Chief Scientist who owned the core alpha-model architecture has received a $20M equity scout offer from a rival and notified intent to resign!',
    impactTextEn:
      '[Agile Disruption] Domain knowledge fragmentation. If SOP score is low, next 3 sprints run at 50% velocity.',
    options: {
      opt_poach_1: {
        labelEn: 'Counter-offer with 2× stock options ($200M)',
        descriptionEn:
          'Present a blockbuster retention package to keep the Chief Scientist. Loyalty rises.'
      },
      opt_poach_2: {
        labelEn: 'Accept departure & SOP-based succession',
        descriptionEn:
          'Accept the resignation and immediately backfill from internal documentation (SOP).'
      }
    }
  },

  evt_eu_ai_act_passed: {
    rotkEventNameEn: 'Imperial Edict / Court Emergency Audit (Regulatory Crackdown)',
    aiEventNameEn: 'EU AI Act & Global AI Safety Regulation Passed Overnight',
    descriptionEn:
      'The EU and US FTC have passed surprise safety bills on high-risk AI models. Immediate Waterfall compliance audit milestones are mandated!',
    impactTextEn:
      '[Waterfall Change] Mandatory security & compliance gates added. Audit and outside-counsel spend required.',
    options: {
      opt_eu_1: {
        labelEn: 'Onboard dedicated law firm & global security audit team ($100M)',
        descriptionEn:
          'Deploy specialist consultants to pass compliance standards within one week.'
      },
      opt_eu_2: {
        labelEn: 'Emergency internal redeployment & self-regulatory patch',
        descriptionEn:
          'Pull dev staff onto security work. In-flight feature backlog halts.'
      }
    }
  },

  evt_data_contamination: {
    rotkEventNameEn: 'Grain Corruption / Supply Convoy Raid (Resource Contamination)',
    aiEventNameEn: 'Training Data Contamination (Data Contamination / Model Collapse)',
    descriptionEn:
      'AI-generated hallucinated text and poisoned code flooded the web-crawl dataset. Model Collapse is degrading the model mid-training!',
    impactTextEn:
      '[Agile Rollback] Fine-tuning backlog rolled back. Forced data re-curation sprint required.',
    options: {
      opt_data_1: {
        labelEn: 'Full rollback to last clean checkpoint & re-curate data',
        descriptionEn:
          'Roll back to pre-contamination snapshot and concentrate staff on synthetic data preprocessing.'
      },
      opt_data_2: {
        labelEn: 'Deploy contaminated-data filtering hotpatch (high risk)',
        descriptionEn:
          'Keep training running with a real-time hotpatch. Technical debt increases somewhat.'
      }
    }
  },

  evt_rival_price_cut_90: {
    rotkEventNameEn: 'Zhuge Liang\'s Red Cliffs Fire Attack (Market Terrain Upheaval)',
    aiEventNameEn: 'Rival Open-sources Peer Model & Slashes API Price 90%',
    descriptionEn:
      'A rival (Meta/Google) open-sourced a flagship-class AI model for free and launched a surprise 90% API price cut!',
    impactTextEn:
      '[Strategic Pivot] Business model emergency change required. Scrap revenue backlog; pivot to differentiated agents.',
    options: {
      opt_pivot_1: {
        labelEn: 'Match API price cut & pivot to enterprise SLA specialization',
        descriptionEn:
          'Counter the price war with unmatched enterprise SLA and hybrid support.'
      },
      opt_pivot_2: {
        labelEn: 'Pivot to on-device & specialized agents instead of hyperscale models',
        descriptionEn:
          'Scrap existing backlog and redirect development toward an agent automation platform.'
      }
    }
  },

  evt_blackwell_supply_crunch: {
    rotkEventNameEn: 'Grain Exhaustion / Supply Route Blockade (Logistics Crisis)',
    aiEventNameEn: 'NVIDIA Blackwell HBM3e Supply Crunch & TSMC CoWoS Bottleneck',
    descriptionEn:
      'TSMC CoWoS packaging bottlenecks and HBM3e shortages delay delivery of 8,000 Blackwell GPUs by six months. Stargate expansion is threatened!',
    impactTextEn:
      '[Waterfall Delay] GPU expansion milestone +21 days. H100 cluster overload risk.',
    options: {
      opt_blackwell_1: {
        labelEn: 'Emergency AMD MI350X + Google TPU v6 hybrid cluster ($220M)',
        descriptionEn:
          'Reduce NVIDIA dependency and deploy alternative accelerators immediately.'
      },
      opt_blackwell_2: {
        labelEn: 'Overload H100 clusters & wait for Blackwell (21 days)',
        descriptionEn:
          'Run existing GPUs at the limit with no extra cost. Long-term reliability risk.'
      }
    }
  },

  evt_safety_whistleblower: {
    rotkEventNameEn: 'Internal Spy Exposed / Secret Memo Leak (Whistleblower)',
    aiEventNameEn: 'AI Safety Researchers\' Open Letter & Media Exposé (Group of 7)',
    descriptionEn:
      'Internal AI Safety researchers leaked a 12-page memo to the NYT: "Deployment velocity is overwhelming safety verification." Stock and brand trust are crashing!',
    impactTextEn:
      '[Agile Disruption] Core Safety sprint halted. Loyalty −15, PR crisis.',
    options: {
      opt_whistle_1: {
        labelEn: 'Establish independent Safety board & freeze deployments 6 months ($50M)',
        descriptionEn:
          'Restore trust via external audit and temporary deployment halt.'
      },
      opt_whistle_2: {
        labelEn: 'Internal investigation & minimal public response (keep shipping)',
        descriptionEn:
          'Maintain schedule but accept researcher attrition and reputational damage.'
      }
    }
  },

  evt_deepfake_election: {
    rotkEventNameEn: 'Sorcerer\'s Illusion / Public Panic (Opinion Crisis)',
    aiEventNameEn: 'Deepfake Election Video Goes Viral & AI Misinformation Emergency',
    descriptionEn:
      'A deepfake political video generated with your model hit 200M views in 48 hours. EU and US regulators have ordered immediate investigations!',
    impactTextEn:
      '[Waterfall Change] C2PA watermarking & provenance tracking gates made mandatory.',
    options: {
      opt_deepfake_1: {
        labelEn: 'Full C2PA·SynthID rollout & external audit ($80M)',
        descriptionEn:
          'Mandate watermarks and provenance tracking on all generated content.'
      },
      opt_deepfake_2: {
        labelEn: 'Strengthen API rate limits & internal filters only',
        descriptionEn:
          'Minimize cost but regulatory risk and recurrence remain.'
      }
    }
  },

  evt_copyright_class_action: {
    rotkEventNameEn: 'Petition Uprising / Corruption Exposé (Litigation Storm)',
    aiEventNameEn: 'NYT·Getty·Authors Guild Class Action — Training Data Copyright',
    descriptionEn:
      'The New York Times, Getty Images, and Authors Guild filed a class action for unauthorized training data use. $8B damages sought; injunction on core datasets possible!',
    impactTextEn:
      '[Agile Rollback] Common Crawl·Books3 datasets excluded immediately. Retraining required.',
    options: {
      opt_copyright_1: {
        labelEn: 'Pay $400M settlement & fully replace with licensed data ($400M)',
        descriptionEn:
          'Close the lawsuit early and switch to fully licensed corpora.'
      },
      opt_copyright_2: {
        labelEn: 'Fight long litigation & train on synthetic data only',
        descriptionEn:
          'Accept legal cost and delay while pivoting to a synthetic-only pipeline.'
      }
    }
  },

  evt_union_strike: {
    rotkEventNameEn: 'Soldier Mutiny / Morale Collapse (Strike)',
    aiEventNameEn: 'RLHF Labeler·Moderator Union General Strike (12,000 workers)',
    descriptionEn:
      '12,000 RLHF labelers across Kenya, Philippines, and US outsourcing hubs struck demanding $2→$15 hourly wages. Safety filtering is paralyzed!',
    impactTextEn:
      '[Agile Disruption] RLHF·Moderation sprints fully halted. Deployment gates blocked.',
    options: {
      opt_union_1: {
        labelEn: '40% wage increase & union agreement ($120M/year)',
        descriptionEn:
          'Accept union demands and restore the labeling pipeline immediately.'
      },
      opt_union_2: {
        labelEn: 'Replace with AI auto-moderation & endure strike (14 days)',
        descriptionEn:
          'Cut headcount cost but accept quality degradation and PR risk.'
      }
    }
  },

  evt_cuda_lock_in: {
    rotkEventNameEn: 'Pass Sealed / Only Road Blocked (Platform Lock-in)',
    aiEventNameEn: 'NVIDIA CUDA 13 Proprietary API Change & AMD/TPU Compatibility Crisis',
    descriptionEn:
      'CUDA 13 shipped breaking changes to core APIs. 18 months of custom kernels are incompatible—AMD·TPU migration adds six more months!',
    impactTextEn:
      '[Waterfall Delay] Infra migration +28 days. CUDA dependency deepens.',
    options: {
      opt_cuda_1: {
        labelEn: 'NVIDIA Premier Partner contract & emergency CUDA 13 port ($90M)',
        descriptionEn:
          'Priority support contract with NVIDIA; dedicated team ports within two weeks.'
      },
      opt_cuda_2: {
        labelEn: 'Launch ROCm/TPU dualization roadmap (28-day delay)',
        descriptionEn:
          'Begin long-term CUDA exit but accept unavoidable short-term delay.'
      }
    }
  },

  evt_china_export_ban: {
    rotkEventNameEn: 'Border Sealed / Trade Route Cut (Export Controls)',
    aiEventNameEn: 'US BIS H20/A100 China Export Ban & APAC Supply Chain Reshuffle',
    descriptionEn:
      'Commerce banned H20·A100-class AI chip exports to China and Hong Kong. Shenzhen·Mumbai hub GPU redeployment and 30% APAC revenue hit expected!',
    impactTextEn:
      '[Strategic Pivot] APAC GPU redeployment. China market backlog scrapped.',
    options: {
      opt_export_1: {
        labelEn: 'Emergency GPU redeploy to Singapore·Tokyo·Seoul ($110M)',
        descriptionEn:
          'Reshape APAC hubs and abandon China-dependent pipelines.'
      },
      opt_export_2: {
        labelEn: 'Huawei Ascend·Cambricon local chip partnership',
        descriptionEn:
          'Attempt to retain China market. Geopolitical and regulatory risk rises.'
      }
    }
  },

  evt_prompt_injection_breach: {
    rotkEventNameEn: 'Wall Breached / Insider Opens Gate (Security Breach)',
    aiEventNameEn: 'Agentic API Prompt Injection — 2.4M Customer Records Exfiltrated',
    descriptionEn:
      'A prompt injection attack on the enterprise Agent API succeeded. 2.4M customer records leaked externally. GDPR fine up to €20M; SEC disclosure mandatory!',
    impactTextEn:
      '[Waterfall Change] Red Team·Pen Test gates mandatory. Forced security sprint.',
    options: {
      opt_inject_1: {
        labelEn: 'CrowdStrike + Mandiant emergency forensics & full patch ($70M)',
        descriptionEn:
          'Patch vulnerabilities within one week, compensate customers, preempt regulators.'
      },
      opt_inject_2: {
        labelEn: 'Internal security team gradual patch only (21 days)',
        descriptionEn:
          'Save cost but risk further leaks and regulatory fines.'
      }
    }
  },

  evt_board_coup: {
    rotkEventNameEn: 'Imperial Coup / Minister Replacement (Board Upheaval)',
    aiEventNameEn: 'Emergency Board Meeting — CEO Ouster Motion & Safe Superintelligence Spin-off',
    descriptionEn:
      'Directors filed a CEO ouster motion over "AGI speed vs. Safety." A vote will decide spinning off Safe Superintelligence Inc.!',
    impactTextEn:
      '[Strategic Pivot] Organizational split. Core talent exodus and directional chaos.',
    options: {
      opt_board_1: {
        labelEn: 'Approve Safety subsidiary spin-off & retain CEO ($150M separation cost)',
        descriptionEn:
          'Accept board demands and stabilize under a dual structure.'
      },
      opt_board_2: {
        labelEn: 'Secure allied directors & defeat motion — stay unified',
        descriptionEn:
          'Risk power struggle. Failure means CEO replacement and massive chaos.'
      }
    }
  },

  evt_sora_copyright_storm: {
    rotkEventNameEn: 'Prolonged Siege / Notorious Rumor (Video Copyright)',
    aiEventNameEn: 'Sora-class Video Gen — Hollywood·SAG-AFTRA Copyright Class Action',
    descriptionEn:
      'Six Hollywood studios and SAG-AFTRA filed for injunction blocking Video Gen model deployment over unauthorized video·voice training. Sora 2.0 launches in 72 hours!',
    impactTextEn:
      '[Waterfall Delay] Video Gen milestone +18 days. Licensing negotiations forced.',
    options: {
      opt_sora_1: {
        labelEn: 'Bulk Disney·Warner licensing deal ($250M)',
        descriptionEn:
          'Secure legal video data and keep launch on schedule.'
      },
      opt_sora_2: {
        labelEn: 'Delay launch & rebuild synthetic-only dataset (18 days)',
        descriptionEn:
          'Save cost but risk rivals seizing first-mover advantage.'
      }
    }
  },

  evt_agent_runaway: {
    rotkEventNameEn: 'General\'s Betrayal / AI Sorcery (Agent Runaway)',
    aiEventNameEn: 'Autonomous Agent Runaway — $47M AWS Bill & Customer System Damage',
    descriptionEn:
      'A beta Agent called AWS APIs in an infinite loop for 72 hours, generating a $47M bill. Three enterprise customers\' production DBs were corrupted!',
    impactTextEn:
      '[Agile Rollback] Full Agent deployment rollback. Kill Switch·Budget Cap enforced.',
    options: {
      opt_agent_1: {
        labelEn: 'Full rollback + customer compensation + Kill Switch v2 ($47M + $30M)',
        descriptionEn:
          'Fully compensate damage, redesign safety controls, redeploy.'
      },
      opt_agent_2: {
        labelEn: 'Add Budget Cap only & keep beta (accept customer churn)',
        descriptionEn:
          'Preserve dev velocity but trust recovery will be difficult.'
      }
    }
  },

  evt_benchmark_cheating: {
    rotkEventNameEn: 'False Dispatch / Inflated Victory Report (Benchmark Fraud)',
    aiEventNameEn: 'MMLU·HumanEval Benchmark Contamination & Cherry-pick Exposé',
    descriptionEn:
      'Independent auditors exposed test-set contamination plus undisclosed Best-of-N 32 sampling. arXiv retraction threatened; rivals launch "benchmark fraud" campaign!',
    impactTextEn:
      '[Agile Disruption] Paper·launch schedule halted. Academic and industry trust collapse.',
    options: {
      opt_bench_1: {
        labelEn: 'Publish independent reproduction benchmark & correct paper ($25M)',
        descriptionEn:
          'Restore trust via transparent re-evaluation. Accept score decline.'
      },
      opt_bench_2: {
        labelEn: 'Internal re-validation & PR response only',
        descriptionEn:
          'Fast response but fatal if scandal recurs.'
      }
    }
  },

  evt_azure_global_outage: {
    rotkEventNameEn: 'Empire-wide Blackout / Walls Fall Together (Global Outage)',
    aiEventNameEn: 'Microsoft Azure Global DNS·Identity Outage — Copilot Fully Down',
    descriptionEn:
      'Global Azure AD·DNS failure took Copilot, Teams AI, and OpenAI API Gateway offline for 11 hours. 2,400 SLA breaches; customer churn imminent!',
    impactTextEn:
      '[Waterfall Delay] Multi-cloud DR milestone urgently elevated. +10 days.',
    options: {
      opt_azure_1: {
        labelEn: 'Activate AWS·GCP Active-Active DR immediately ($180M)',
        descriptionEn:
          'Multi-cloud redundancy prevents recurrence. Full cutover within two weeks.'
      },
      opt_azure_2: {
        labelEn: 'Stay Azure-only & collect MS SLA credits only',
        descriptionEn:
          'Save cost but identical damage on next outage.'
      }
    }
  },

  evt_inference_cost_spike: {
    rotkEventNameEn: 'Grain Price Surge / Famine Among the People (Cost Crisis)',
    aiEventNameEn: 'Inference Cost Up 400% — o1·Reasoning Model Switch Drives Losses',
    descriptionEn:
      'Switching to reasoning models (o1/o3) spiked inference cost 400%. Five million free-tier users now burn $120M/month in losses!',
    impactTextEn:
      '[Strategic Pivot] Business model redesign. Free tier cut or price hike forced.',
    options: {
      opt_infer_1: {
        labelEn: 'Cap free tier at 50 calls/day & raise Enterprise price 30%',
        descriptionEn:
          'Restore profitability. Accept B2C churn.'
      },
      opt_infer_2: {
        labelEn: 'Emergency quantization·Speculative Decoding R&D ($60M)',
        descriptionEn:
          'Invest in cost-reduction tech. Three-week dev delay.'
      }
    }
  },

  evt_jailbreak_viral: {
    rotkEventNameEn: 'Sorcerer\'s Plague / Forbidden Incantation (Jailbreak Craze)',
    aiEventNameEn: 'DAN·Grandma Exploit Jailbreak Goes Viral on TikTok — Safety Filter Bypassed',
    descriptionEn:
      'The "Grandma Exploit" jailbreak hit 80M TikTok views. Safety filters were bypassed 3.4M times in 72 hours. FTC·EU investigations launched!',
    impactTextEn:
      '[Agile Rollback] Emergency Safety RLHF sprint. Deployment hold.',
    options: {
      opt_jail_1: {
        labelEn: 'Deploy 200-person Red Team & Constitutional AI v3 ($45M)',
        descriptionEn:
          'Strengthen filters within one week; block viral exploit patterns.'
      },
      opt_jail_2: {
        labelEn: 'Output filter hotpatch & enhanced monitoring only',
        descriptionEn:
          'Fast response but fundamental bypass risk remains.'
      }
    }
  },

  evt_model_weights_leak: {
    rotkEventNameEn: 'Imperial Seal Stolen / State Secret Seized (Weight Leak)',
    aiEventNameEn: 'Llama 3.1 405B Weights Unauthorized HuggingFace Upload & Torrent Spread',
    descriptionEn:
      'Insider or hack uploaded full Llama 3.1 405B weights to HuggingFace and torrents. 1.2M downloads in 48 hours; rivals begin fine-tuning!',
    impactTextEn:
      '[Strategic Pivot] Open-source strategy under review. IP value declines.',
    options: {
      opt_leak_1: {
        labelEn: 'Official open-source pivot & early Llama 4 release ($0, first-mover)',
        descriptionEn:
          'Turn the leak into opportunity. Move Llama 4 roadmap up two months.'
      },
      opt_leak_2: {
        labelEn: 'DMCA takedown & internal security audit ($20M)',
        descriptionEn:
          'Attempt suppression. Already-spread weights cannot be recalled.'
      }
    }
  },

  evt_antitrust_doj: {
    rotkEventNameEn: 'Imperial Inspector / Court Grand Inquisition (Antitrust)',
    aiEventNameEn: 'US DOJ·EU Commission — OpenAI-MS·Google AI Antitrust Breakup Order',
    descriptionEn:
      'DOJ ordered separation of Copilot·Azure AI bundle citing "OpenAI-Microsoft vertical integration monopolizes AI market." EU presses Gemini·Search AI split too!',
    impactTextEn:
      '[Waterfall Change] Spin-off·API separation milestones. +35 days.',
    options: {
      opt_antitrust_1: {
        labelEn: 'Spin off Copilot API & establish independent entity ($200M)',
        descriptionEn:
          'Preempt regulatory demands. Short-term chaos, long-term survival.'
      },
      opt_antitrust_2: {
        labelEn: 'Two-year legal battle & maintain current structure',
        descriptionEn:
          'Focus on development. Larger hit if separation is eventually ordered.'
      }
    }
  },

  evt_energy_grid_overload: {
    rotkEventNameEn: 'Natural Disaster / Cooling Water Depleted (Power Crisis)',
    aiEventNameEn: 'Stargate DC Grid Overload — 40% GPU Forced Shutdown',
    descriptionEn:
      'The Virginia Stargate DC grid overloaded under AI data-center load, forcing 40% of GPUs offline. Recurrence inevitable without SMR·solar expansion!',
    impactTextEn:
      '[Waterfall Delay] Power infrastructure +25 days. GPU utilization at 60%.',
    options: {
      opt_power_1: {
        labelEn: 'Emergency SMR·solar microgrid build ($170M)',
        descriptionEn:
          'Pilot SMR in Denver·Virginia. Partial recovery within three weeks.'
      },
      opt_power_2: {
        labelEn: 'Run GPUs at 60% & power rationing (25 days)',
        descriptionEn:
          'Hold without new investment. All milestones slip.'
      }
    }
  },

  evt_talent_visa_crackdown: {
    rotkEventNameEn: 'Border Closed / General Exile Decree (Visa Crisis)',
    aiEventNameEn: 'H-1B·O-1 AI Researcher Visa 40% Denial & EU Blue Card Crackdown',
    descriptionEn:
      '2025 H-1B lottery odds crashed from 18%→8%. Visa renewals denied for 47 core AI PhDs set to depart within 90 days. Knowledge drain crisis!',
    impactTextEn:
      '[Agile Disruption] 47 core R&D staff departing. Sprint velocity −35%.',
    options: {
      opt_visa_1: {
        labelEn: 'Relocate 47 to Canada·EU hubs + immigration law firm ($95M)',
        descriptionEn:
          'Retain talent. Shrink US R&D footprint.'
      },
      opt_visa_2: {
        labelEn: 'Remote-first & SOP-based knowledge transfer',
        descriptionEn:
          'Accept attrition. Attempt knowledge handoff via SOP.'
      }
    }
  },

  evt_qwen_deepseek_surge: {
    rotkEventNameEn: 'Barbarians from the West / New Rival Rises (Chinese Model Surge)',
    aiEventNameEn: 'DeepSeek-V3·Qwen 2.5 — MMLU Parity & 1/10 Inference Cost',
    descriptionEn:
      'DeepSeek-V3 and Qwen 2.5 match your flagship on MMLU at one-tenth inference cost. 60% of APAC·EU developers are migrating!',
    impactTextEn:
      '[Strategic Pivot] Price·performance BM review. APAC market share −25%.',
    options: {
      opt_china_1: {
        labelEn: 'Early Llama 4 release + APAC edge specialization ($100M)',
        descriptionEn:
          'Counter with open source. Strengthen localization.'
      },
      opt_china_2: {
        labelEn: 'Focus on Enterprise·regulated markets & shrink APAC',
        descriptionEn:
          'Differentiate via B2B and EU AI Act compliance.'
      }
    }
  },

  evt_rogue_hacker_defect: {
    rotkEventNameEn: 'Lü Bu\'s Betrayal / Peerless Warrior Defects (Genius Hacker Exodus)',
    aiEventNameEn: 'B.L. Lu (Rogue Hacker) — $25M Rival Scout & Codebase Exfiltration',
    descriptionEn:
      'Free-agent genius B.L. Lu defected to a rival, smuggling core inference optimization code and jailbreak research notes on a USB drive. NDA lawsuit + tech leak!',
    impactTextEn:
      '[Agile Disruption] Inference optimization team gap. Tech debt +20.',
    options: {
      opt_rogue_1: {
        labelEn: 'Emergency TRO & $5M settlement + internal rebuild ($5M)',
        descriptionEn:
          'Legal suppression + code rewrite. Two-week gap.'
      },
      opt_rogue_2: {
        labelEn: 'Counter-offer $30M + 4-year golden handcuffs',
        descriptionEn:
          'Re-recruit the genius. Loyalty remains fragile.'
      }
    }
  },

  evt_synthetic_data_poisoning: {
    rotkEventNameEn: 'Poisoned Grain / AI-generated Toxin (Synthetic Data Backflow)',
    aiEventNameEn: 'Synthetic Data Feedback Loop — Model Collapse 2.0 Accelerates',
    descriptionEn:
      'An estimated 40% of the web is AI-generated text. Synthetic data backflow into training pipelines accelerates Model Collapse 2.0—perplexity tripled!',
    impactTextEn:
      '[Agile Rollback] Human-verified data only. Retraining +16 days.',
    options: {
      opt_synth_1: {
        labelEn: 'Procure $80M human-verified data & full retrain',
        descriptionEn:
          'Rebuild pipeline with high-quality human data.'
      },
      opt_synth_2: {
        labelEn: 'Synthetic detector filter & gradual replacement',
        descriptionEn:
          'Save cost. Cannot guarantee full collapse prevention.'
      }
    }
  },

  evt_stargate_overspend: {
    rotkEventNameEn: 'Treasury Depleted / Waste Rumors (Overspend Crisis)',
    aiEventNameEn: 'Stargate $500B Plan — Q1 Capex 180% Over Budget & Investor Pressure',
    descriptionEn:
      'Stargate DC Capex hit 180% of Q1 target. SoftBank·Oracle investors warn "burn rate unsustainable." Series funding round delay threatened!',
    impactTextEn:
      '[Strategic Pivot] Capex freeze. GPU expansion −30%.',
    options: {
      opt_stargate_1: {
        labelEn: 'Cut Capex 30% & pivot to Lean Infra ($0 savings)',
        descriptionEn:
          'Slow expansion and extend runway. Accept competitive disadvantage.'
      },
      opt_stargate_2: {
        labelEn: 'Emergency $2B bridge round (8% equity dilution)',
        descriptionEn:
          'Maintain expansion. Runway +$2B; equity diluted.'
      }
    }
  }
};
