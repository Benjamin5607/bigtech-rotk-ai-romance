import type { ScenarioId } from '../types/game';

export const SCENARIO_I18N: Record<
  ScenarioId,
  {
    titleEn: string;
    subtitleEn: string;
    bgStoryEn: string;
    phases: Record<string, { nameEn: string; descriptionEn: string }>;
    tasks: Record<string, { titleEn: string; descriptionEn: string }>;
  }
> = {
  scenario_1_2024: {
    titleEn: 'Scenario 1: The Blackwell Scramble & the Frontier Wall',
    subtitleEn: '2024 — Next-gen NVIDIA chip supply war & infinite post-training competition',
    bgStoryEn:
      'The fate of global Big Tech now hangs on securing NVIDIA\'s next-generation B200/Blackwell chips. A frontier-model war erupts to cut inference costs tenfold and maximize multi-modal and long-context performance.',
    phases: {
      p1_infra: {
        nameEn: 'Phase 1: Blackwell Infrastructure Supply & Network Onboarding',
        descriptionEn:
          'Procure tens of thousands of GPUs for cluster data-center infrastructure and onboard Cisco/Oracle network backbone contracts.'
      },
      p1_post_train: {
        nameEn: 'Phase 2: Post-training (RLHF) & Internal Evals Build-out',
        descriptionEn:
          'Build data-curation pipelines, stand up internal evaluation systems, and establish SOPs for model quality gates.'
      },
      p1_frontier_release: {
        nameEn: 'Phase 3: Frontier 1.0 Global Release & Market Cap Domination',
        descriptionEn:
          'Stabilize the hyperscale multi-modal frontier model and achieve 99.8% SLA uptime for global enterprise rollout.'
      }
    },
    tasks: {
      task_s1_01: {
        titleEn: 'Secure First Tranche NVIDIA B200 Blackwell Supply Contract',
        descriptionEn:
          'Emergency negotiations with NVIDIA leadership and the supply chain to lock in 10,000 next-gen GPUs.'
      },
      task_s1_02: {
        titleEn: 'InfiniBand / RoCE Network Backbone Tuning',
        descriptionEn:
          'Eliminate Cisco/Oracle switch bottlenecks and achieve zero packet loss between cluster nodes.'
      },
      task_s1_03: {
        titleEn: 'Post-training RLHF Synthetic Data Curation Pipeline',
        descriptionEn:
          'Generate and noise-filter 10 million high-quality RLHF feedback records to suppress hallucinations.'
      },
      task_s1_04: {
        titleEn: 'Contractor QA Onboarding & SOP Authoring',
        descriptionEn:
          'Launch onboarding guidelines for 30 newly deployed outsourced data labelers and engineers.'
      }
    }
  },

  scenario_2_llama: {
    titleEn: 'Scenario 2: Meta Llama at Red Cliffs — The Open-Source Counterattack',
    subtitleEn: '2024–2025 — Free open-source models vs. closed subscription models',
    bgStoryEn:
      'Meta has unleashed hyperscale Llama 3/4 models worldwide at zero cost to fracture the proprietary frontier camp. The closed-source faction faces fire from both enterprise security demands and cost-per-token economics.',
    phases: {
      p2_security: {
        nameEn: 'Phase 1: Enterprise Security Package & Migration Roadmap',
        descriptionEn:
          'Pass enterprise security compliance for on-prem open-source deployment and finalize legal liability guidelines.'
      },
      p2_quant: {
        nameEn: 'Phase 2: Ultra-light Quantization & Fine-tuning Sprint',
        descriptionEn:
          'Apply INT4/FP8 quantization to triple single-GPU utilization and optimize edge infrastructure.'
      }
    },
    tasks: {
      task_s2_01: {
        titleEn: 'Llama-4 405B FP8 Lightweight Pipeline',
        descriptionEn:
          'Mass-quantize the 405B-parameter giant to FP8/INT4, slashing inference compute cost by 90%.'
      },
      task_s2_02: {
        titleEn: 'Enterprise SOC2 / ISO 27001 Security Package',
        descriptionEn:
          'Open-source data-leak prevention and on-prem encrypted routing to win enterprise customers.'
      }
    }
  },

  scenario_3_stargate: {
    titleEn: 'Scenario 3: The Stargate Megacluster & the Power Crisis',
    subtitleEn: '2025 — Gigawatt-scale data centers and nuclear power contracts',
    bgStoryEn:
      'The industry has moved beyond single-facility scale to gigawatt-class megadata centers binding hundreds of thousands of GPUs. Grid limits, nuclear PPA contracts, and automated distributed-training recovery are the decisive factors.',
    phases: {
      p3_power: {
        nameEn: 'Phase 1: Gigawatt (GW) Power Supply (PPA) & Nuclear Contracts',
        descriptionEn:
          'Execute long-term SMR and clean-nuclear PPA contracts and pass carbon-regulation compliance gates.'
      },
      p3_fault_tolerance: {
        nameEn: 'Phase 2: Distributed Training Bottleneck Removal & Checkpoint Recovery Automation',
        descriptionEn:
          'Automatic checkpoint rollback within 0.1 seconds on node failure and dynamic hardware resource reallocation.'
      }
    },
    tasks: {
      task_s3_01: {
        titleEn: 'SMR Nuclear Data Center PPA Contract',
        descriptionEn:
          'Secure 1.2 GW nuclear power supply approval and navigate state-level environmental regulation.'
      },
      task_s3_02: {
        titleEn: 'Real-time Checkpoint Distributed Recovery Engine (10K+ Nodes)',
        descriptionEn:
          'Automate training rollback from 4 hours to 10 seconds when GPUs fail mid-run.'
      }
    }
  },

  scenario_4_agentic: {
    titleEn: 'Scenario 4: The Agentic AI Hegemony & Legacy Disruption',
    subtitleEn: '2025–2026 — ERP/SAP integration, autonomous agent workflows & enterprise conquest',
    bgStoryEn:
      'The chatbot era ends. Autonomous multi-agent systems that reason, write SQL, and control internal ERP/SAP stacks have arrived. Legacy integration and hallucination containment decide victory or ruin.',
    phases: {
      p4_legacy: {
        nameEn: 'Phase 1: Legacy Systems (SAP / Global DB) Hybrid Infrastructure Integration',
        descriptionEn:
          'Integrate SAP, Oracle, and SQL legacy stacks across Fortune 500 enterprises and onboard 100 contractor consultants.'
      },
      p4_agent_workflow: {
        nameEn: 'Phase 2: Multi-Agent Autonomous Workflow & Hallucination Prevention',
        descriptionEn:
          'Revise Agentic SOPs, deploy infinite-loop prevention validators, and hit 99.9% SLA.'
      }
    },
    tasks: {
      task_s4_01: {
        titleEn: 'SAP / Oracle ERP Legacy Autonomous Agent Connector',
        descriptionEn:
          'Auto-parse global ERP DB schemas and execute safe transactional commands via agent connectors.'
      },
      task_s4_02: {
        titleEn: 'Multi-Agent Loop Prevention & Hallucination Guardrails',
        descriptionEn:
          'Integrate a secondary verification layer so agents cannot drain capital via repeated bad commands.'
      }
    }
  }
};
