window.LB_DATA = {
 "schema": "local-llm-leaderboard@1",
 "generated": "2026-12-15T12:12Z",
 "site": {
  "title": "Local LLM leaderboard",
  "subtitle": "RTX PRO 6000 + RTX 5090 workstation",
  "repo": "https://github.com/wzhaoMS/local-llm-leaderboard"
 },
 "hardware": {
  "gpus": [
   {
    "name": "NVIDIA RTX PRO 6000 Blackwell",
    "vramGB": 96
   },
   {
    "name": "NVIDIA GeForce RTX 5090",
    "vramGB": 32
   }
  ],
  "cpu": "AMD Ryzen 9 9950X3D2 (16 cores / 32 threads)",
  "ramGB": 128,
  "storage": [
   "Samsung 990 EVO Plus 4 TB NVMe",
   "KIOXIA XG10 512 GB NVMe"
  ],
  "os": "Windows 11",
  "engine": "llama.cpp b12675 (Unsloth fork), CUDA 13.3"
 },
 "core": {
  "perSuite": 6,
  "tasks": 59,
  "textTasks": 53,
  "suites": [
   "tool_calling",
   "zh_intent",
   "finance_extract",
   "ts_coding",
   "reasoning",
   "vision",
   "browser_agent",
   "agent_e2e",
   "repo_qa"
  ],
  "textSuites": [
   "tool_calling",
   "zh_intent",
   "finance_extract",
   "ts_coding",
   "reasoning",
   "browser_agent",
   "agent_e2e",
   "repo_qa"
  ],
  "gradedRuns": 3863,
  "notes": [
   "vision: not run by glm47flash-5090, glm53flash-q2-2gpu, mimo26flash-2gpu, minimax31flash-hybrid, qwen38-27b-max, step37flash-2gpu (their scores cover the other suites)",
   "repo_qa: core uses 12/18 tasks (incomplete: glm47flash-5090, inkling2mini-5090, ling32air-6000, qwen38-27b-max)",
   "partial runs (scored on the common tasks they have): minimax31flash-hybrid"
  ]
 },
 "suites": [
  {
   "key": "tool_calling",
   "name": "Tool calling",
   "short": "Tools",
   "group": "daily",
   "desc": "Pick the right tool and arguments from a toolset (JSON function calls).",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "zh_intent",
   "name": "Chinese intent",
   "short": "中文",
   "group": "daily",
   "desc": "Understand terse, voice-dictated Chinese requests: intent, key facts, and when to ask back.",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "finance_extract",
   "name": "Statement extraction",
   "short": "Extract",
   "group": "daily",
   "desc": "Turn bank and card statements and receipts into strict JSON transactions.",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "ts_coding",
   "name": "TypeScript coding",
   "short": "Code",
   "group": "coding",
   "desc": "Write a function from a spec; graded by hidden unit tests.",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "reasoning",
   "name": "Finance math",
   "short": "Math",
   "group": "daily",
   "desc": "Multi-step numeric reasoning (interest, amortization, APY) with an exact answer.",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "vision",
   "name": "Vision",
   "short": "Vision",
   "group": "daily",
   "desc": "Read screenshots, receipts and statements.",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "browser_agent",
   "name": "Browser agent",
   "short": "Browser",
   "group": "agents",
   "desc": "Drive a simulated web app through tool calls to finish a task.",
   "inCore": true,
   "tasks": 5
  },
  {
   "key": "agent_e2e",
   "name": "Agent fix loop",
   "short": "Fix loop",
   "group": "coding",
   "desc": "Fix a small bug in a mini repo with read, edit and run-tests tools.",
   "inCore": true,
   "tasks": 6
  },
  {
   "key": "repo_qa",
   "name": "Long-context repo QA",
   "short": "Repo QA",
   "group": "coding",
   "desc": "Answer questions about a real TypeScript monorepo at 16K-64K tokens of context.",
   "inCore": true,
   "tasks": 12
  },
  {
   "key": "repo_replay",
   "name": "Real-repo bug fixes",
   "short": "Repo fixes",
   "group": "coding",
   "desc": "Replay 9 real fix commits in a scratch clone: explore, edit and run the real test suite.",
   "inCore": false,
   "tasks": 9
  },
  {
   "key": "debug",
   "name": "Debugging",
   "short": "Debug",
   "group": "coding",
   "desc": "10 bugs reported only by their symptom: reproduce, find the root cause, fix; hidden tests decide.",
   "inCore": false,
   "tasks": 10
  },
  {
   "key": "long_horizon",
   "name": "Long sessions",
   "short": "Long",
   "group": "agents",
   "desc": "3 multi-stage sessions (6-7 stages each) with standing rules, recall probes and cumulative hidden tests.",
   "inCore": false,
   "tasks": 3
  }
 ],
 "vendors": {
  "qwen": {
   "name": "Qwen",
   "org": "Alibaba",
   "color": "#ef7a5a",
   "letter": "Q",
   "country": "CN"
  },
  "zai": {
   "name": "Z.ai",
   "org": "Zhipu",
   "color": "#8b5cf6",
   "letter": "Z",
   "country": "CN"
  },
  "deepseek": {
   "name": "DeepSeek",
   "org": "DeepSeek",
   "color": "#6366f1",
   "letter": "D",
   "country": "CN"
  },
  "xiaomi": {
   "name": "Xiaomi",
   "org": "Xiaomi MiMo",
   "color": "#f59e0b",
   "letter": "Mi",
   "country": "CN"
  },
  "stepfun": {
   "name": "StepFun",
   "org": "StepFun",
   "color": "#0ea5e9",
   "letter": "S",
   "country": "CN"
  },
  "ant": {
   "name": "Ant Group",
   "org": "inclusionAI",
   "color": "#10b981",
   "letter": "L",
   "country": "CN"
  },
  "minimax": {
   "name": "MiniMax",
   "org": "MiniMax",
   "color": "#e5487f",
   "letter": "M",
   "country": "CN"
  },
  "moonshot": {
   "name": "Moonshot AI",
   "org": "Moonshot AI",
   "color": "#0e9aa7",
   "letter": "K",
   "country": "CN"
  },
  "tml": {
   "name": "Thinking Machines",
   "org": "Thinking Machines Lab",
   "color": "#64748b",
   "letter": "T",
   "country": "US"
  },
  "anthropic": {
   "name": "Anthropic",
   "org": "Anthropic",
   "color": "#c15f3c",
   "letter": "A",
   "country": "US"
  },
  "openai": {
   "name": "OpenAI",
   "org": "OpenAI",
   "color": "#1f2937",
   "letter": "O",
   "country": "US"
  },
  "google": {
   "name": "Google",
   "org": "Google DeepMind",
   "color": "#4285f4",
   "letter": "G",
   "country": "US"
  },
  "xai": {
   "name": "xAI",
   "org": "xAI",
   "color": "#52525b",
   "letter": "X",
   "country": "US"
  },
  "microsoft": {
   "name": "Microsoft",
   "org": "Microsoft AI",
   "color": "#0078d4",
   "letter": "Ms",
   "country": "US"
  }
 },
 "models": [
  {
   "id": "cloud-claude-opus-55-max",
   "name": "Claude Opus 5.5",
   "short": "Claude Opus 5.5",
   "variant": "cloud · effort max",
   "vendor": "anthropic",
   "params": "undisclosed",
   "quant": "—",
   "placement": "cloud",
   "where": "Cloud (GitHub Copilot)",
   "recommended": false,
   "reference": true,
   "partial": false,
   "effort": "max",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Closed cloud model run through the GitHub Copilot CLI on the same tasks and graders, as a reference. Not comparable on speed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 95.8,
    "textCoreCI": [
     89.6,
     100.0
    ],
    "allSuites": 96.3,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 100.0,
     "finance_extract": 100.0,
     "ts_coding": 83.3,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 7.9,
    "zh_intent": 49.9,
    "finance_extract": 13.2,
    "ts_coding": 285.7,
    "reasoning": 25.3,
    "vision": 6.0,
    "browser_agent": 18.0,
    "agent_e2e": 219.7,
    "repo_qa": 6.0
   },
   "agentFixS": 204.8,
   "fullSuites": {
    "score": 96.3,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 277.0,
     "medianTimeToCorrectS": 242.0,
     "medianSteps": 26.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 34.4
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 233.0,
     "medianTimeToFixS": 103.0,
     "reproducedFirst": 100.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 34.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 15.9,
     "maxPromptTokens": null,
     "medianSteps": 48.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": null
    }
   },
   "speed": null,
   "endurance": null,
   "cloudTaskTime": 13.0,
   "rows": 81,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "cloud-gemini-4-hydrogen-xhigh",
   "name": "Gemini 4 Hydrogen",
   "short": "Gemini 4 Hydrogen",
   "variant": "cloud · effort xhigh",
   "vendor": "google",
   "params": "undisclosed",
   "quant": "—",
   "placement": "cloud",
   "where": "Cloud (GitHub Copilot)",
   "recommended": false,
   "reference": true,
   "partial": false,
   "effort": "xhigh",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Closed cloud model run through the GitHub Copilot CLI on the same tasks and graders, as a reference. Not comparable on speed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 92.5,
    "textCoreCI": [
     87.1,
     97.9
    ],
    "allSuites": 93.3,
    "suites": {
     "tool_calling": 50.0,
     "zh_intent": 90.0,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 94.7
   },
   "suiteTimeS": {
    "tool_calling": 12.4,
    "zh_intent": 70.0,
    "finance_extract": 34.9,
    "ts_coding": 147.4,
    "reasoning": 79.7,
    "vision": 9.2,
    "browser_agent": 34.4,
    "agent_e2e": 136.4,
    "repo_qa": 9.7
   },
   "agentFixS": 112.3,
   "fullSuites": {
    "score": 93.3,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 50.0,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.0,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 207.0,
     "medianTimeToCorrectS": 200.0,
     "medianSteps": 16.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 33.6
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 282.0,
     "medianTimeToFixS": 209.0,
     "reproducedFirst": 90.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 28.0
    },
    "long_horizon": {
     "rate": 94.7,
     "score": 95.2,
     "meanScore": 0.95,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 18,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 8.1,
     "maxPromptTokens": null,
     "medianSteps": 28.0,
     "regressions": 1,
     "stuckEvents": 0,
     "lateEarlyDecode": null
    }
   },
   "speed": null,
   "endurance": null,
   "cloudTaskTime": 29.6,
   "rows": 81,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "cloud-gemini-4-neon-xhigh",
   "name": "Gemini 4 Neon",
   "short": "Gemini 4 Neon",
   "variant": "cloud · effort xhigh",
   "vendor": "google",
   "params": "undisclosed",
   "quant": "—",
   "placement": "cloud",
   "where": "Cloud (GitHub Copilot)",
   "recommended": false,
   "reference": true,
   "partial": false,
   "effort": "xhigh",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Closed cloud model run through the GitHub Copilot CLI on the same tasks and graders, as a reference. Not comparable on speed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 96.7,
    "textCoreCI": [
     92.1,
     100.0
    ],
    "allSuites": 97.0,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 90.0,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 17.2,
    "zh_intent": 127.1,
    "finance_extract": 52.8,
    "ts_coding": 210.8,
    "reasoning": 102.5,
    "vision": 9.1,
    "browser_agent": 47.3,
    "agent_e2e": 149.7,
    "repo_qa": 11.7
   },
   "agentFixS": 129.1,
   "fullSuites": {
    "score": 97.0,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.0,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 329.0,
     "medianTimeToCorrectS": 294.0,
     "medianSteps": 15.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 33.4
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 258.0,
     "medianTimeToFixS": 209.0,
     "reproducedFirst": 80.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 15.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 7.9,
     "maxPromptTokens": null,
     "medianSteps": 25.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": null
    }
   },
   "speed": null,
   "endurance": null,
   "cloudTaskTime": 41.7,
   "rows": 81,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "cloud-gpt-6-astra-max",
   "name": "GPT-6 Astra",
   "short": "GPT-6 Astra",
   "variant": "cloud · effort max",
   "vendor": "openai",
   "params": "undisclosed",
   "quant": "—",
   "placement": "cloud",
   "where": "Cloud (GitHub Copilot)",
   "recommended": false,
   "reference": true,
   "partial": false,
   "effort": "max",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Closed cloud model run through the GitHub Copilot CLI on the same tasks and graders, as a reference. Not comparable on speed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 96.7,
    "textCoreCI": [
     91.7,
     100.0
    ],
    "allSuites": 97.0,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 93.3,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 80.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 7.2,
    "zh_intent": 32.3,
    "finance_extract": 18.3,
    "ts_coding": 95.9,
    "reasoning": 20.9,
    "vision": 7.4,
    "browser_agent": 24.0,
    "agent_e2e": 101.4,
    "repo_qa": 9.2
   },
   "agentFixS": 88.4,
   "fullSuites": {
    "score": 97.0,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 93.3,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 80.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 68.0,
     "medianTimeToCorrectS": 64.0,
     "medianSteps": 7.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 37.1
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 253.0,
     "medianTimeToFixS": 129.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 16.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 12.0,
     "maxPromptTokens": null,
     "medianSteps": 32.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": null
    }
   },
   "speed": null,
   "endurance": null,
   "cloudTaskTime": 18.5,
   "rows": 81,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "cloud-gpt-62-sol-max",
   "name": "GPT-6.2 Sol",
   "short": "GPT-6.2 Sol",
   "variant": "cloud · effort max",
   "vendor": "openai",
   "params": "undisclosed",
   "quant": "—",
   "placement": "cloud",
   "where": "Cloud (GitHub Copilot)",
   "recommended": false,
   "reference": true,
   "partial": false,
   "effort": "max",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Closed cloud model run through the GitHub Copilot CLI on the same tasks and graders, as a reference. Not comparable on speed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 95.4,
    "textCoreCI": [
     88.8,
     100.0
    ],
    "allSuites": 95.9,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 100.0,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 80.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 7.3,
    "zh_intent": 12.4,
    "finance_extract": 9.7,
    "ts_coding": 34.1,
    "reasoning": 11.4,
    "vision": 8.8,
    "browser_agent": 22.4,
    "agent_e2e": 35.7,
    "repo_qa": 9.0
   },
   "agentFixS": 30.3,
   "fullSuites": {
    "score": 95.9,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 80.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 45.0,
     "medianTimeToCorrectS": 43.0,
     "medianSteps": 8.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 38.3
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 98.0,
     "medianTimeToFixS": 43.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 15.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 3.7,
     "maxPromptTokens": null,
     "medianSteps": 30.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": null
    }
   },
   "speed": null,
   "endurance": null,
   "cloudTaskTime": 10.7,
   "rows": 81,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "cloud-gpt-63-astra-max",
   "name": "GPT-6.3 Astra",
   "short": "GPT-6.3 Astra",
   "variant": "cloud · effort max",
   "vendor": "openai",
   "params": "undisclosed",
   "quant": "—",
   "placement": "cloud",
   "where": "Cloud (GitHub Copilot)",
   "recommended": false,
   "reference": true,
   "partial": false,
   "effort": "max",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Closed cloud model run through the GitHub Copilot CLI on the same tasks and graders, as a reference. Not comparable on speed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 96.7,
    "textCoreCI": [
     92.5,
     100.0
    ],
    "allSuites": 97.0,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 90.0,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 7.8,
    "zh_intent": 11.2,
    "finance_extract": 10.1,
    "ts_coding": 45.6,
    "reasoning": 8.8,
    "vision": 5.3,
    "browser_agent": 17.5,
    "agent_e2e": 36.1,
    "repo_qa": 6.3
   },
   "agentFixS": 30.3,
   "fullSuites": {
    "score": 97.0,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.0,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 57.0,
     "medianTimeToCorrectS": 55.0,
     "medianSteps": 6.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 0.3
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 128.0,
     "medianTimeToFixS": 55.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 16.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 4.0,
     "maxPromptTokens": null,
     "medianSteps": 26.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": null
    }
   },
   "speed": null,
   "endurance": null,
   "cloudTaskTime": 9.9,
   "rows": 81,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "deepseek-v41-flash-offload",
   "name": "DeepSeek-V4.1-Flash",
   "short": "DeepSeek-V4.1-Flash",
   "variant": "IQ2_XXS · GPUs + RAM",
   "vendor": "deepseek",
   "params": "748B-A16B",
   "quant": "UD-IQ2_XXS",
   "placement": "hybrid",
   "where": "2 GPUs + RAM",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "done",
   "notes": "Speed only: too slow and memory-hungry for daily use (about 114 GiB committed while loaded; the RAM figure is the resident part when measured).",
   "vramGiB": [
    90.4,
    19.8
   ],
   "ramGiB": 21.0,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": {
    "decode": 17.1,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": null,
    "ttft": null,
    "firstOutput": null,
    "taskTime": null,
    "prefill": {
     "8k": 367.0,
     "32k": 417.0
    },
    "ttftAt": {
     "8k": 24.5,
     "32k": 79.0
    },
    "decodeAt": {
     "8k": 24.0,
     "32k": 25.0
    },
    "ctx": 65536,
    "mtp": {
     "on": 17.1,
     "off": null,
     "acceptance": 40.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "deepseek41-1214-stq25-basalt",
   "name": "DeepSeek-V4.1-Flash-1214",
   "short": "DeepSeek-V4.1 1214 STQ-2.5",
   "variant": "STQ-2.5 · Basalt engine",
   "vendor": "deepseek",
   "params": "763B-A16B",
   "quant": "STQ-2.5 PAIR1 (.basalt pack)",
   "placement": "hybrid",
   "where": "2 GPUs + RAM + NVMe",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "low",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "DeepSeek-V4.1-Flash-1214 unpruned (all 384 experts) in STQ-2.5 PAIR1 trellis (2.5 bpw routed experts, Q8_0 trunk, lossless MXFP8 Engram table read from NVMe) on Basalt main (sm_120 + AVX-512, DSpark drafting, peer mode: 157/384 experts on PRO 6000, 28 on 5090, 199 in RAM, 0 on SSD; dynamic vision; 14 GiB of the RTX 5090 kept free for Handy).",
   "vramGiB": [
    88.8,
    17.0
   ],
   "ramGiB": 82.3,
   "scores": {
    "textCore": 94.7,
    "textCoreCI": [
     89.7,
     99.2
    ],
    "allSuites": 95.2,
    "suites": {
     "tool_calling": 66.7,
     "zh_intent": 90.6,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 6.8,
    "zh_intent": 15.7,
    "finance_extract": 9.0,
    "ts_coding": 66.8,
    "reasoning": 15.9,
    "vision": 5.6,
    "browser_agent": 22.8,
    "agent_e2e": 30.0,
    "repo_qa": 13.1
   },
   "agentFixS": 18.6,
   "fullSuites": {
    "score": 95.2,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.6,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 91.0,
     "medianTimeToCorrectS": 82.0,
     "medianSteps": 13.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 50.5
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 83.0,
     "medianTimeToFixS": 60.0,
     "reproducedFirst": 80.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 12.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 5.2,
     "maxPromptTokens": 42488,
     "medianSteps": 32.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.9
    }
   },
   "speed": {
    "decode": 62.1,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 76.9,
    "ttft": 2.67,
    "firstOutput": 6.92,
    "taskTime": 15.7,
    "prefill": {
     "8k": 1404.0,
     "32k": 2753.0,
     "64k": 3442.0,
     "117k": 3732.0
    },
    "ttftAt": {
     "8k": 5.9,
     "32k": 12.1,
     "64k": 19.1,
     "117k": 32.3
    },
    "decodeAt": {
     "8k": 67.0,
     "32k": 68.0,
     "64k": 77.0,
     "117k": 82.0
    },
    "ctx": 1048576,
    "mtp": {
     "on": 62.1,
     "off": null,
     "acceptance": 71.0,
     "draft": 6
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 102,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "deepseek41-basalt",
   "name": "DeepSeek-V4.1-Flash",
   "short": "DeepSeek-V4.1 Basalt",
   "variant": "IQ1_M · Basalt engine",
   "vendor": "deepseek",
   "params": "763B-A16B",
   "quant": "UD-IQ1_M (.basalt pack)",
   "placement": "hybrid",
   "where": "2 GPUs + RAM + NVMe",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "low",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "All 384 experts unpruned on the Basalt engine (DSpark drafting, peer mode: 243/384 experts on PRO 6000, 49 on 5090, 56 in 18 GiB RAM, 66 on NVMe; 103 GiB Engram table read from NVMe; dynamic vision; 14 GiB of the RTX 5090 kept free for the dictation app). Code decode hits 84–119 tok/s and 96 tok/s at 117K context; overall median is lower because DSpark accepts fewer drafts on prose.",
   "vramGiB": [
    87.7,
    16.4
   ],
   "ramGiB": 22.6,
   "scores": {
    "textCore": 92.6,
    "textCoreCI": [
     86.3,
     98.5
    ],
    "allSuites": 93.4,
    "suites": {
     "tool_calling": 66.7,
     "zh_intent": 90.6,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 5.7,
    "zh_intent": 13.6,
    "finance_extract": 11.9,
    "ts_coding": 112.9,
    "reasoning": 18.4,
    "vision": 6.8,
    "browser_agent": 14.3,
    "agent_e2e": 64.0,
    "repo_qa": 22.5
   },
   "agentFixS": 31.0,
   "fullSuites": {
    "score": 93.4,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.6,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 71.0,
     "medianTimeToCorrectS": 66.0,
     "medianSteps": 13.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 21.4
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 77.0,
     "medianTimeToFixS": 46.0,
     "reproducedFirst": 80.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 19.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 5.3,
     "maxPromptTokens": 67568,
     "medianSteps": 51.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 1.16
    }
   },
   "speed": {
    "decode": 59.4,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 65.7,
    "ttft": 2.27,
    "firstOutput": 9.0,
    "taskTime": 14.3,
    "prefill": {
     "8k": 1160.0,
     "32k": 1750.0,
     "64k": 1807.0,
     "117k": 1941.0
    },
    "ttftAt": {
     "8k": 7.3,
     "32k": 19.0,
     "64k": 37.1,
     "117k": 64.3
    },
    "decodeAt": {
     "8k": 96.0,
     "32k": 90.0,
     "64k": 93.0,
     "117k": 96.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 59.4,
     "off": null,
     "acceptance": 54.0,
     "draft": 6
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 102,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "deepseek41-coder-6000",
   "name": "DeepSeek-V4.1-Flash Coder",
   "short": "DeepSeek-V4.1 Coder",
   "variant": "half the experts pruned",
   "vendor": "deepseek",
   "params": "763B-A16B (192/384 experts)",
   "quant": "GSQ-RCO IQ2_XXS",
   "placement": "1gpu",
   "where": "RTX PRO 6000 + SSD",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "low",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "72 GB transformer on one GPU; the 111 GB Engram table stays on NVMe and is read one row per token, so it needs ~8 GB of RAM.",
   "vramGiB": [
    83.8,
    null
   ],
   "ramGiB": 1.3,
   "scores": {
    "textCore": 90.1,
    "textCoreCI": [
     83.0,
     96.7
    ],
    "allSuites": 91.2,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 87.2,
     "finance_extract": 100.0,
     "ts_coding": 83.3,
     "reasoning": 66.7,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 94.7
   },
   "suiteTimeS": {
    "tool_calling": 1.3,
    "zh_intent": 13.9,
    "finance_extract": 9.1,
    "ts_coding": 80.4,
    "reasoning": 34.5,
    "vision": 1.7,
    "browser_agent": 6.4,
    "agent_e2e": 14.5,
    "repo_qa": 2.4
   },
   "agentFixS": 10.9,
   "fullSuites": {
    "score": 91.2,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 87.2,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 97.0,
     "medianTimeToCorrectS": 85.0,
     "medianSteps": 18.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 61.2
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 75.0,
     "medianTimeToFixS": 39.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 19.0
    },
    "long_horizon": {
     "rate": 94.7,
     "score": 94.4,
     "meanScore": 0.94,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 18,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 7.1,
     "maxPromptTokens": 56252,
     "medianSteps": 46.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.71
    }
   },
   "speed": {
    "decode": 105.3,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": 102.6,
    "ttft": 0.44,
    "firstOutput": 2.46,
    "taskTime": 8.4,
    "prefill": {
     "8k": 1769.0,
     "32k": 1767.0,
     "64k": 1566.0,
     "117k": 1245.0
    },
    "ttftAt": {
     "8k": 4.8,
     "32k": 18.8,
     "64k": 42.1,
     "117k": 97.5
    },
    "decodeAt": {
     "8k": 113.0,
     "32k": 92.0,
     "64k": 97.0,
     "117k": 97.0
    },
    "ctx": 131072,
    "mtp": {
     "on": null,
     "off": null,
     "acceptance": 45.0,
     "draft": null
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 102,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "flashnext-q4-1gpu-low",
   "name": "Qwen3.8-Flash-Next",
   "short": "Flash-Next Q4 low",
   "variant": "Q4 · effort low",
   "vendor": "qwen",
   "params": "125B-A6B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "low",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Same weights with reasoning effort low: faster, less accurate.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 90.4,
    "textCoreCI": [
     82.5,
     97.1
    ],
    "allSuites": 91.5,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 73.3,
     "finance_extract": 100.0,
     "ts_coding": 83.3,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 0.9,
    "zh_intent": 4.2,
    "finance_extract": 4.7,
    "ts_coding": 26.2,
    "reasoning": 9.9,
    "vision": 1.2,
    "browser_agent": 5.8,
    "agent_e2e": 13.7,
    "repo_qa": 1.2
   },
   "agentFixS": 8.8,
   "fullSuites": {
    "score": 91.5,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 73.3,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 175.7,
    "decodeSource": "median during benchmark tasks",
    "inTaskDecode": 182.2,
    "ttft": 0.29,
    "firstOutput": 1.27,
    "taskTime": 3.8,
    "prefill": null,
    "ttftAt": null,
    "decodeAt": null,
    "ctx": null,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 80,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "flashnext-q4-1gpu-max",
   "name": "Qwen3.8-Flash-Next",
   "short": "Flash-Next Q4 max",
   "variant": "Q4 · effort xhigh",
   "vendor": "qwen",
   "params": "125B-A6B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "xhigh",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "The daily driver's weights at the highest reasoning effort (xhigh).",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 86.5,
    "textCoreCI": [
     77.9,
     94.7
    ],
    "allSuites": 88.0,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 75.1,
     "finance_extract": 83.3,
     "ts_coding": 66.7,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 84.2
   },
   "suiteTimeS": {
    "tool_calling": 0.8,
    "zh_intent": 17.3,
    "finance_extract": 6.6,
    "ts_coding": 265.0,
    "reasoning": 31.7,
    "vision": 1.4,
    "browser_agent": 6.7,
    "agent_e2e": 37.8,
    "repo_qa": 1.5
   },
   "agentFixS": 23.9,
   "fullSuites": {
    "score": 88.0,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 75.1,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 93.0,
     "medianTimeToCorrectS": 59.0,
     "medianSteps": 31.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 42.9
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 130.0,
     "medianTimeToFixS": 44.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 60.0,
     "medianSteps": 34.0
    },
    "long_horizon": {
     "rate": 84.2,
     "score": 84.9,
     "meanScore": 0.85,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 16,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 15.0,
     "maxPromptTokens": 115015,
     "medianSteps": 150.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.75
    }
   },
   "speed": {
    "decode": 143.5,
    "decodeSource": "median during benchmark tasks",
    "inTaskDecode": 155.6,
    "ttft": 0.4,
    "firstOutput": 1.42,
    "taskTime": 6.6,
    "prefill": null,
    "ttftAt": null,
    "decodeAt": null,
    "ctx": null,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 102,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "flashnext-q4-1gpu-medium",
   "name": "Qwen3.8-Flash-Next",
   "short": "Flash-Next Q4",
   "variant": "Q4 · effort medium",
   "vendor": "qwen",
   "params": "125B-A6B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": true,
   "reference": false,
   "partial": false,
   "effort": "medium",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "MTP draft 3, reasoning effort medium. The default model on this PC.",
   "vramGiB": [
    88.5,
    null
   ],
   "ramGiB": 1.5,
   "scores": {
    "textCore": 96.1,
    "textCoreCI": [
     92.9,
     98.6
    ],
    "allSuites": 96.5,
    "suites": {
     "tool_calling": 94.4,
     "zh_intent": 90.7,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 92.6,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 0.8,
    "zh_intent": 8.1,
    "finance_extract": 7.0,
    "ts_coding": 36.5,
    "reasoning": 24.4,
    "vision": 1.0,
    "browser_agent": 4.3,
    "agent_e2e": 9.9,
    "repo_qa": 1.6
   },
   "agentFixS": 5.7,
   "fullSuites": {
    "score": 96.3,
    "tasks": 65,
    "rows": 195,
    "suites": {
     "tool_calling": {
      "score": 94.4,
      "tasks": 6,
      "rows": 18
     },
     "zh_intent": {
      "score": 90.7,
      "tasks": 6,
      "rows": 18
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 18
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "repo_qa": {
      "score": 98.1,
      "tasks": 18,
      "rows": 54
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 92.6,
     "runs": 27,
     "tasks": 9,
     "meanScore": 0.93,
     "medianWallS": 94.0,
     "medianTimeToCorrectS": 58.0,
     "medianSteps": 27.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 45.1
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 60.0,
     "medianTimeToFixS": 31.0,
     "reproducedFirst": 60.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 18.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 4.7,
     "maxPromptTokens": 114870,
     "medianSteps": 50.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.81
    }
   },
   "speed": {
    "decode": 162.6,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 158.6,
    "ttft": 0.3,
    "firstOutput": 1.28,
    "taskTime": 5.2,
    "prefill": {
     "8k": 4926.0,
     "32k": 5290.0,
     "64k": 5435.0,
     "117k": 5160.0
    },
    "ttftAt": {
     "8k": 1.7,
     "32k": 6.5,
     "64k": 12.4,
     "117k": 24.0
    },
    "decodeAt": {
     "8k": 136.0,
     "32k": 122.0,
     "64k": 127.0,
     "117k": 99.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 162.6,
     "off": null,
     "acceptance": 59.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": {
    "minutes": 20.0,
    "requests": 267,
    "sessionRequests": 214,
    "sideRequests": 53,
    "errors": 0,
    "ladderErrors": 0,
    "restarts": 7,
    "nCtx": 131072,
    "thinking": "server",
    "decodeMedian": 115.1,
    "decodeP10": 82.3,
    "decodeP90": 147.2,
    "ttftMedian": 1.29,
    "cacheHit": 93.3,
    "acceptRate": 60.4,
    "sustainRatio": 1.04,
    "sustained": {
     "windowS": 120.0,
     "first": 111.7,
     "last": 116.3,
     "ratio": 1.042,
     "probeFirst": 126.6,
     "probeLast": 133.3,
     "probeRatio": 1.053,
     "depthAdjustedRatio": 1.126
    },
    "byDepth": [
     {
      "bucket": "0-16k",
      "n": 79,
      "decode": 133.1,
      "ttft": 0.65,
      "prefill": 4208.0
     },
     {
      "bucket": "16-64k",
      "n": 86,
      "decode": 122.9,
      "ttft": 1.27,
      "prefill": 3849.0
     },
     {
      "bucket": "64-128k",
      "n": 102,
      "decode": 95.5,
      "ttft": 1.39,
      "prefill": 3512.0
     }
    ],
    "ladder": [
     {
      "label": "8k",
      "promptTokens": 8137,
      "ttft": 1.75,
      "prefill": 4797.0,
      "decode": 162.9,
      "clamped": false,
      "skipped": false
     },
     {
      "label": "32k",
      "promptTokens": 32402,
      "ttft": 6.7,
      "prefill": 4899.0,
      "decode": 143.5,
      "clamped": false,
      "skipped": false
     },
     {
      "label": "64k",
      "promptTokens": 65088,
      "ttft": 13.26,
      "prefill": 4987.0,
      "decode": 152.6,
      "clamped": false,
      "skipped": false
     },
     {
      "label": "128k",
      "promptTokens": 130025,
      "ttft": 28.43,
      "prefill": 4652.0,
      "decode": 102.2,
      "clamped": true,
      "skipped": false
     },
     {
      "label": "256k",
      "promptTokens": null,
      "ttft": null,
      "prefill": null,
      "decode": null,
      "clamped": false,
      "skipped": true
     },
     {
      "label": "512k",
      "promptTokens": null,
      "ttft": null,
      "prefill": null,
      "decode": null,
      "clamped": false,
      "skipped": true
     },
     {
      "label": "1m",
      "promptTokens": null,
      "ttft": null,
      "prefill": null,
      "decode": null,
      "clamped": false,
      "skipped": true
     }
    ],
    "gpus": [
     {
      "index": 0,
      "name": "RTX PRO 6000",
      "tempMax": 91,
      "tempMean": 77.3,
      "powerMax": 583.0,
      "powerMean": 367.0,
      "smClockMedian": 2805.0,
      "utilMean": 65.0,
      "throttledPct": 3.0,
      "powerCappedPct": 3.0,
      "thermalPct": 0.0
     }
    ],
    "serverMem": {
     "startGiB": 96.01,
     "endGiB": 93.37,
     "maxGiB": 99.36,
     "growthGiB": -2.64
    },
    "commitFreeMinGiB": 34.1,
    "serverCpuPct": 213.0,
    "restartsAt": [
     3.08,
     6.16,
     8.88,
     11.55,
     14.59,
     17.15,
     19.43
    ],
    "timeline": [
     {
      "t": 0.0,
      "decode": 132.4,
      "prompt": 2259,
      "side": false,
      "error": false
     },
     {
      "t": 0.05,
      "decode": 114.2,
      "prompt": 4680,
      "side": false,
      "error": false
     },
     {
      "t": 0.14,
      "decode": 113.8,
      "prompt": 9775,
      "side": false,
      "error": false
     },
     {
      "t": 0.19,
      "decode": 144.8,
      "prompt": 11857,
      "side": false,
      "error": false
     },
     {
      "t": 0.24,
      "decode": 126.6,
      "prompt": 26,
      "side": true,
      "error": false
     },
     {
      "t": 0.27,
      "decode": 136.4,
      "prompt": 15783,
      "side": false,
      "error": false
     },
     {
      "t": 0.35,
      "decode": 115.7,
      "prompt": 18118,
      "side": false,
      "error": false
     },
     {
      "t": 0.4,
      "decode": 126.7,
      "prompt": 20636,
      "side": false,
      "error": false
     },
     {
      "t": 0.49,
      "decode": 113.1,
      "prompt": 25048,
      "side": false,
      "error": false
     },
     {
      "t": 0.57,
      "decode": 95.9,
      "prompt": 29674,
      "side": false,
      "error": false
     },
     {
      "t": 0.63,
      "decode": 109.8,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 0.66,
      "decode": 96.7,
      "prompt": 33760,
      "side": false,
      "error": false
     },
     {
      "t": 0.72,
      "decode": 80.4,
      "prompt": 39064,
      "side": false,
      "error": false
     },
     {
      "t": 0.82,
      "decode": 99.0,
      "prompt": 42524,
      "side": false,
      "error": false
     },
     {
      "t": 0.92,
      "decode": 96.3,
      "prompt": 45994,
      "side": false,
      "error": false
     },
     {
      "t": 1.0,
      "decode": 102.8,
      "prompt": 52067,
      "side": false,
      "error": false
     },
     {
      "t": 1.12,
      "decode": 110.2,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 1.17,
      "decode": 134.3,
      "prompt": 57607,
      "side": false,
      "error": false
     },
     {
      "t": 1.22,
      "decode": 130.6,
      "prompt": 61009,
      "side": false,
      "error": false
     },
     {
      "t": 1.26,
      "decode": 94.2,
      "prompt": 65044,
      "side": false,
      "error": false
     },
     {
      "t": 1.38,
      "decode": 116.1,
      "prompt": 67595,
      "side": false,
      "error": false
     },
     {
      "t": 1.44,
      "decode": 74.1,
      "prompt": 71796,
      "side": false,
      "error": false
     },
     {
      "t": 1.57,
      "decode": 127.0,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 1.6,
      "decode": 76.0,
      "prompt": 73975,
      "side": false,
      "error": false
     },
     {
      "t": 1.68,
      "decode": 95.0,
      "prompt": 76583,
      "side": false,
      "error": false
     },
     {
      "t": 1.79,
      "decode": 105.0,
      "prompt": 80140,
      "side": false,
      "error": false
     },
     {
      "t": 1.9,
      "decode": 162.4,
      "prompt": 31,
      "side": true,
      "error": false
     },
     {
      "t": 1.92,
      "decode": 72.5,
      "prompt": 85301,
      "side": false,
      "error": false
     },
     {
      "t": 2.07,
      "decode": 108.7,
      "prompt": 88531,
      "side": false,
      "error": false
     },
     {
      "t": 2.13,
      "decode": 80.6,
      "prompt": 94538,
      "side": false,
      "error": false
     },
     {
      "t": 2.23,
      "decode": 92.5,
      "prompt": 99840,
      "side": false,
      "error": false
     },
     {
      "t": 2.36,
      "decode": 126.5,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 2.39,
      "decode": 73.9,
      "prompt": 103249,
      "side": false,
      "error": false
     },
     {
      "t": 2.55,
      "decode": 85.8,
      "prompt": 107962,
      "side": false,
      "error": false
     },
     {
      "t": 2.65,
      "decode": 95.2,
      "prompt": 110227,
      "side": false,
      "error": false
     },
     {
      "t": 2.74,
      "decode": 103.5,
      "prompt": 115913,
      "side": false,
      "error": false
     },
     {
      "t": 2.85,
      "decode": 135.1,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 2.89,
      "decode": 84.3,
      "prompt": 119241,
      "side": false,
      "error": false
     },
     {
      "t": 3.01,
      "decode": 99.1,
      "prompt": 124242,
      "side": false,
      "error": false
     },
     {
      "t": 3.08,
      "decode": 128.3,
      "prompt": 4013,
      "side": false,
      "error": false
     },
     {
      "t": 3.17,
      "decode": 122.3,
      "prompt": 6477,
      "side": false,
      "error": false
     },
     {
      "t": 3.24,
      "decode": 127.0,
      "prompt": 11779,
      "side": false,
      "error": false
     },
     {
      "t": 3.31,
      "decode": 128.7,
      "prompt": 26,
      "side": true,
      "error": false
     },
     {
      "t": 3.34,
      "decode": 115.1,
      "prompt": 16819,
      "side": false,
      "error": false
     },
     {
      "t": 3.45,
      "decode": 105.0,
      "prompt": 22943,
      "side": false,
      "error": false
     },
     {
      "t": 3.55,
      "decode": 133.1,
      "prompt": 28468,
      "side": false,
      "error": false
     },
     {
      "t": 3.61,
      "decode": 151.6,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 3.65,
      "decode": 71.1,
      "prompt": 32057,
      "side": false,
      "error": false
     },
     {
      "t": 3.74,
      "decode": 125.0,
      "prompt": 37259,
      "side": false,
      "error": false
     },
     {
      "t": 3.79,
      "decode": 108.5,
      "prompt": 40317,
      "side": false,
      "error": false
     },
     {
      "t": 3.84,
      "decode": 109.1,
      "prompt": 23,
      "side": true,
      "error": false
     },
     {
      "t": 3.88,
      "decode": 127.2,
      "prompt": 44881,
      "side": false,
      "error": false
     },
     {
      "t": 3.94,
      "decode": 104.0,
      "prompt": 49700,
      "side": false,
      "error": false
     },
     {
      "t": 4.0,
      "decode": 113.4,
      "prompt": 52021,
      "side": false,
      "error": false
     },
     {
      "t": 4.06,
      "decode": 117.7,
      "prompt": 56879,
      "side": false,
      "error": false
     },
     {
      "t": 4.12,
      "decode": 105.8,
      "prompt": 23,
      "side": true,
      "error": false
     },
     {
      "t": 4.17,
      "decode": 92.4,
      "prompt": 60607,
      "side": false,
      "error": false
     },
     {
      "t": 4.25,
      "decode": 87.8,
      "prompt": 65942,
      "side": false,
      "error": false
     },
     {
      "t": 4.34,
      "decode": 84.8,
      "prompt": 68356,
      "side": false,
      "error": false
     },
     {
      "t": 4.42,
      "decode": 104.6,
      "prompt": 71040,
      "side": false,
      "error": false
     },
     {
      "t": 4.51,
      "decode": 152.5,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 4.56,
      "decode": 105.4,
      "prompt": 73579,
      "side": false,
      "error": false
     },
     {
      "t": 4.62,
      "decode": 107.5,
      "prompt": 76275,
      "side": false,
      "error": false
     },
     {
      "t": 4.72,
      "decode": 104.1,
      "prompt": 78766,
      "side": false,
      "error": false
     },
     {
      "t": 4.81,
      "decode": 94.1,
      "prompt": 81020,
      "side": false,
      "error": false
     },
     {
      "t": 4.87,
      "decode": 136.5,
      "prompt": 28,
      "side": true,
      "error": false
     },
     {
      "t": 4.91,
      "decode": 117.8,
      "prompt": 85276,
      "side": false,
      "error": false
     },
     {
      "t": 4.98,
      "decode": 104.8,
      "prompt": 88928,
      "side": false,
      "error": false
     },
     {
      "t": 5.09,
      "decode": 90.0,
      "prompt": 92824,
      "side": false,
      "error": false
     },
     {
      "t": 5.21,
      "decode": 128.6,
      "prompt": 36,
      "side": true,
      "error": false
     },
     {
      "t": 5.25,
      "decode": 74.5,
      "prompt": 96556,
      "side": false,
      "error": false
     },
     {
      "t": 5.37,
      "decode": 77.2,
      "prompt": 99213,
      "side": false,
      "error": false
     },
     {
      "t": 5.49,
      "decode": 138.8,
      "prompt": 103121,
      "side": false,
      "error": false
     },
     {
      "t": 5.55,
      "decode": 80.4,
      "prompt": 106138,
      "side": false,
      "error": false
     },
     {
      "t": 5.67,
      "decode": 118.4,
      "prompt": 23,
      "side": true,
      "error": false
     },
     {
      "t": 5.72,
      "decode": 70.2,
      "prompt": 111298,
      "side": false,
      "error": false
     },
     {
      "t": 5.83,
      "decode": 98.3,
      "prompt": 114921,
      "side": false,
      "error": false
     },
     {
      "t": 5.89,
      "decode": 96.1,
      "prompt": 120179,
      "side": false,
      "error": false
     },
     {
      "t": 5.97,
      "decode": 128.2,
      "prompt": 31,
      "side": true,
      "error": false
     },
     {
      "t": 6.01,
      "decode": 109.0,
      "prompt": 122511,
      "side": false,
      "error": false
     },
     {
      "t": 6.06,
      "decode": 85.9,
      "prompt": 125729,
      "side": false,
      "error": false
     },
     {
      "t": 6.16,
      "decode": 146.0,
      "prompt": 6101,
      "side": false,
      "error": false
     },
     {
      "t": 6.25,
      "decode": 134.7,
      "prompt": 10004,
      "side": false,
      "error": false
     },
     {
      "t": 6.31,
      "decode": 108.3,
      "prompt": 23,
      "side": true,
      "error": false
     },
     {
      "t": 6.34,
      "decode": 133.1,
      "prompt": 14697,
      "side": false,
      "error": false
     },
     {
      "t": 6.41,
      "decode": 146.8,
      "prompt": 17498,
      "side": false,
      "error": false
     },
     {
      "t": 6.46,
      "decode": 132.1,
      "prompt": 21347,
      "side": false,
      "error": false
     },
     {
      "t": 6.54,
      "decode": 124.1,
      "prompt": 25415,
      "side": false,
      "error": false
     },
     {
      "t": 6.64,
      "decode": 130.1,
      "prompt": 28797,
      "side": false,
      "error": false
     },
     {
      "t": 6.69,
      "decode": 154.6,
      "prompt": 28,
      "side": true,
      "error": false
     },
     {
      "t": 6.72,
      "decode": 140.6,
      "prompt": 32102,
      "side": false,
      "error": false
     },
     {
      "t": 6.78,
      "decode": 115.7,
      "prompt": 37053,
      "side": false,
      "error": false
     },
     {
      "t": 6.85,
      "decode": 123.0,
      "prompt": 43292,
      "side": false,
      "error": false
     },
     {
      "t": 6.94,
      "decode": 114.2,
      "prompt": 46364,
      "side": false,
      "error": false
     },
     {
      "t": 7.03,
      "decode": 142.6,
      "prompt": 50589,
      "side": false,
      "error": false
     },
     {
      "t": 7.08,
      "decode": 127.3,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 7.11,
      "decode": 113.9,
      "prompt": 54523,
      "side": false,
      "error": false
     },
     {
      "t": 7.19,
      "decode": 123.0,
      "prompt": 60096,
      "side": false,
      "error": false
     },
     {
      "t": 7.24,
      "decode": 124.0,
      "prompt": 63274,
      "side": false,
      "error": false
     },
     {
      "t": 7.3,
      "decode": 125.5,
      "prompt": 68733,
      "side": false,
      "error": false
     },
     {
      "t": 7.36,
      "decode": 171.0,
      "prompt": 42,
      "side": true,
      "error": false
     },
     {
      "t": 7.39,
      "decode": 109.3,
      "prompt": 75289,
      "side": false,
      "error": false
     },
     {
      "t": 7.46,
      "decode": 88.3,
      "prompt": 78062,
      "side": false,
      "error": false
     },
     {
      "t": 7.58,
      "decode": 85.2,
      "prompt": 81576,
      "side": false,
      "error": false
     },
     {
      "t": 7.68,
      "decode": 114.2,
      "prompt": 87354,
      "side": false,
      "error": false
     },
     {
      "t": 7.78,
      "decode": 87.4,
      "prompt": 93409,
      "side": false,
      "error": false
     },
     {
      "t": 7.92,
      "decode": 163.2,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 7.95,
      "decode": 90.9,
      "prompt": 96810,
      "side": false,
      "error": false
     },
     {
      "t": 8.06,
      "decode": 98.6,
      "prompt": 99507,
      "side": false,
      "error": false
     },
     {
      "t": 8.13,
      "decode": 82.8,
      "prompt": 104449,
      "side": false,
      "error": false
     },
     {
      "t": 8.26,
      "decode": 108.5,
      "prompt": 107510,
      "side": false,
      "error": false
     },
     {
      "t": 8.36,
      "decode": 138.2,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 8.4,
      "decode": 75.4,
      "prompt": 113629,
      "side": false,
      "error": false
     },
     {
      "t": 8.56,
      "decode": 78.1,
      "prompt": 118412,
      "side": false,
      "error": false
     },
     {
      "t": 8.69,
      "decode": 97.6,
      "prompt": 122801,
      "side": false,
      "error": false
     },
     {
      "t": 8.76,
      "decode": 96.1,
      "prompt": 125584,
      "side": false,
      "error": false
     },
     {
      "t": 8.88,
      "decode": 147.4,
      "prompt": 2830,
      "side": false,
      "error": false
     },
     {
      "t": 8.95,
      "decode": 145.2,
      "prompt": 26,
      "side": true,
      "error": false
     },
     {
      "t": 8.97,
      "decode": 138.5,
      "prompt": 9490,
      "side": false,
      "error": false
     },
     {
      "t": 9.04,
      "decode": 105.4,
      "prompt": 13774,
      "side": false,
      "error": false
     },
     {
      "t": 9.1,
      "decode": 117.7,
      "prompt": 17050,
      "side": false,
      "error": false
     },
     {
      "t": 9.16,
      "decode": 102.0,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 9.21,
      "decode": 156.3,
      "prompt": 21121,
      "side": false,
      "error": false
     },
     {
      "t": 9.29,
      "decode": 160.8,
      "prompt": 23686,
      "side": false,
      "error": false
     },
     {
      "t": 9.33,
      "decode": 152.7,
      "prompt": 29647,
      "side": false,
      "error": false
     },
     {
      "t": 9.38,
      "decode": 125.7,
      "prompt": 35555,
      "side": false,
      "error": false
     },
     {
      "t": 9.46,
      "decode": 130.8,
      "prompt": 39647,
      "side": false,
      "error": false
     },
     {
      "t": 9.51,
      "decode": 139.3,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 9.54,
      "decode": 108.2,
      "prompt": 43102,
      "side": false,
      "error": false
     },
     {
      "t": 9.63,
      "decode": 113.4,
      "prompt": 45306,
      "side": false,
      "error": false
     },
     {
      "t": 9.69,
      "decode": 125.7,
      "prompt": 50569,
      "side": false,
      "error": false
     },
     {
      "t": 9.75,
      "decode": 122.2,
      "prompt": 55194,
      "side": false,
      "error": false
     },
     {
      "t": 9.84,
      "decode": 141.9,
      "prompt": 28,
      "side": true,
      "error": false
     },
     {
      "t": 9.88,
      "decode": 116.4,
      "prompt": 60276,
      "side": false,
      "error": false
     },
     {
      "t": 9.96,
      "decode": 81.6,
      "prompt": 64261,
      "side": false,
      "error": false
     },
     {
      "t": 10.08,
      "decode": 98.8,
      "prompt": 69289,
      "side": false,
      "error": false
     },
     {
      "t": 10.19,
      "decode": 104.2,
      "prompt": 73226,
      "side": false,
      "error": false
     },
     {
      "t": 10.27,
      "decode": 106.8,
      "prompt": 76638,
      "side": false,
      "error": false
     },
     {
      "t": 10.38,
      "decode": 87.1,
      "prompt": 42,
      "side": true,
      "error": false
     },
     {
      "t": 10.43,
      "decode": 102.8,
      "prompt": 79778,
      "side": false,
      "error": false
     },
     {
      "t": 10.54,
      "decode": 109.1,
      "prompt": 84357,
      "side": false,
      "error": false
     },
     {
      "t": 10.63,
      "decode": 117.6,
      "prompt": 88770,
      "side": false,
      "error": false
     },
     {
      "t": 10.7,
      "decode": 86.7,
      "prompt": 92130,
      "side": false,
      "error": false
     },
     {
      "t": 10.81,
      "decode": 167.9,
      "prompt": 26,
      "side": true,
      "error": false
     },
     {
      "t": 10.84,
      "decode": 101.9,
      "prompt": 98115,
      "side": false,
      "error": false
     },
     {
      "t": 10.97,
      "decode": 70.1,
      "prompt": 103893,
      "side": false,
      "error": false
     },
     {
      "t": 11.1,
      "decode": 60.8,
      "prompt": 110032,
      "side": false,
      "error": false
     },
     {
      "t": 11.19,
      "decode": 69.7,
      "prompt": 112996,
      "side": false,
      "error": false
     },
     {
      "t": 11.28,
      "decode": 117.0,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 11.33,
      "decode": 78.8,
      "prompt": 118672,
      "side": false,
      "error": false
     },
     {
      "t": 11.45,
      "decode": 95.5,
      "prompt": 122661,
      "side": false,
      "error": false
     },
     {
      "t": 11.55,
      "decode": 134.9,
      "prompt": 4486,
      "side": false,
      "error": false
     },
     {
      "t": 11.68,
      "decode": 148.2,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 11.7,
      "decode": 150.8,
      "prompt": 9570,
      "side": false,
      "error": false
     },
     {
      "t": 11.79,
      "decode": 132.5,
      "prompt": 12244,
      "side": false,
      "error": false
     },
     {
      "t": 11.86,
      "decode": 163.6,
      "prompt": 16317,
      "side": false,
      "error": false
     },
     {
      "t": 11.92,
      "decode": 109.6,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 11.97,
      "decode": 126.8,
      "prompt": 19270,
      "side": false,
      "error": false
     },
     {
      "t": 12.07,
      "decode": 131.1,
      "prompt": 21660,
      "side": false,
      "error": false
     },
     {
      "t": 12.15,
      "decode": 117.5,
      "prompt": 27410,
      "side": false,
      "error": false
     },
     {
      "t": 12.23,
      "decode": 106.1,
      "prompt": 26,
      "side": true,
      "error": false
     },
     {
      "t": 12.29,
      "decode": 119.3,
      "prompt": 32862,
      "side": false,
      "error": false
     },
     {
      "t": 12.38,
      "decode": 119.7,
      "prompt": 37407,
      "side": false,
      "error": false
     },
     {
      "t": 12.48,
      "decode": 102.6,
      "prompt": 43490,
      "side": false,
      "error": false
     },
     {
      "t": 12.56,
      "decode": 129.0,
      "prompt": 46031,
      "side": false,
      "error": false
     },
     {
      "t": 12.63,
      "decode": 116.2,
      "prompt": 49,
      "side": true,
      "error": false
     },
     {
      "t": 12.66,
      "decode": 117.4,
      "prompt": 50757,
      "side": false,
      "error": false
     },
     {
      "t": 12.73,
      "decode": 105.0,
      "prompt": 54447,
      "side": false,
      "error": false
     },
     {
      "t": 12.79,
      "decode": 113.2,
      "prompt": 60378,
      "side": false,
      "error": false
     },
     {
      "t": 12.9,
      "decode": 126.7,
      "prompt": 42,
      "side": true,
      "error": false
     },
     {
      "t": 12.93,
      "decode": 109.1,
      "prompt": 63792,
      "side": false,
      "error": false
     },
     {
      "t": 13.04,
      "decode": 101.9,
      "prompt": 66209,
      "side": false,
      "error": false
     },
     {
      "t": 13.09,
      "decode": 122.8,
      "prompt": 69587,
      "side": false,
      "error": false
     },
     {
      "t": 13.16,
      "decode": 151.5,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 13.19,
      "decode": 123.0,
      "prompt": 73964,
      "side": false,
      "error": false
     },
     {
      "t": 13.3,
      "decode": 96.0,
      "prompt": 80145,
      "side": false,
      "error": false
     },
     {
      "t": 13.39,
      "decode": 104.9,
      "prompt": 83553,
      "side": false,
      "error": false
     },
     {
      "t": 13.44,
      "decode": 114.7,
      "prompt": 87114,
      "side": false,
      "error": false
     },
     {
      "t": 13.54,
      "decode": 112.8,
      "prompt": 23,
      "side": true,
      "error": false
     },
     {
      "t": 13.58,
      "decode": 69.5,
      "prompt": 92234,
      "side": false,
      "error": false
     },
     {
      "t": 13.71,
      "decode": 85.8,
      "prompt": 96471,
      "side": false,
      "error": false
     },
     {
      "t": 13.82,
      "decode": 88.1,
      "prompt": 99786,
      "side": false,
      "error": false
     },
     {
      "t": 13.92,
      "decode": 96.0,
      "prompt": 103193,
      "side": false,
      "error": false
     },
     {
      "t": 14.01,
      "decode": 76.5,
      "prompt": 106266,
      "side": false,
      "error": false
     },
     {
      "t": 14.11,
      "decode": 142.4,
      "prompt": 28,
      "side": true,
      "error": false
     },
     {
      "t": 14.14,
      "decode": 72.2,
      "prompt": 108475,
      "side": false,
      "error": false
     },
     {
      "t": 14.23,
      "decode": 88.8,
      "prompt": 114495,
      "side": false,
      "error": false
     },
     {
      "t": 14.28,
      "decode": 69.9,
      "prompt": 118940,
      "side": false,
      "error": false
     },
     {
      "t": 14.43,
      "decode": 71.3,
      "prompt": 124751,
      "side": false,
      "error": false
     },
     {
      "t": 14.56,
      "decode": 123.3,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 14.59,
      "decode": 130.5,
      "prompt": 2743,
      "side": false,
      "error": false
     },
     {
      "t": 14.68,
      "decode": 139.4,
      "prompt": 7838,
      "side": false,
      "error": false
     },
     {
      "t": 14.73,
      "decode": 156.8,
      "prompt": 11528,
      "side": false,
      "error": false
     },
     {
      "t": 14.8,
      "decode": 149.4,
      "prompt": 17041,
      "side": false,
      "error": false
     },
     {
      "t": 14.87,
      "decode": 118.2,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 14.91,
      "decode": 138.1,
      "prompt": 22027,
      "side": false,
      "error": false
     },
     {
      "t": 14.98,
      "decode": 126.5,
      "prompt": 27125,
      "side": false,
      "error": false
     },
     {
      "t": 15.08,
      "decode": 157.7,
      "prompt": 32966,
      "side": false,
      "error": false
     },
     {
      "t": 15.14,
      "decode": 163.5,
      "prompt": 35865,
      "side": false,
      "error": false
     },
     {
      "t": 15.2,
      "decode": 183.8,
      "prompt": 31,
      "side": true,
      "error": false
     },
     {
      "t": 15.22,
      "decode": 129.5,
      "prompt": 40310,
      "side": false,
      "error": false
     },
     {
      "t": 15.28,
      "decode": 139.5,
      "prompt": 42701,
      "side": false,
      "error": false
     },
     {
      "t": 15.34,
      "decode": 151.9,
      "prompt": 48085,
      "side": false,
      "error": false
     },
     {
      "t": 15.41,
      "decode": 120.7,
      "prompt": 50687,
      "side": false,
      "error": false
     },
     {
      "t": 15.5,
      "decode": 166.2,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 15.53,
      "decode": 146.0,
      "prompt": 56783,
      "side": false,
      "error": false
     },
     {
      "t": 15.59,
      "decode": 120.4,
      "prompt": 59065,
      "side": false,
      "error": false
     },
     {
      "t": 15.65,
      "decode": 128.2,
      "prompt": 62923,
      "side": false,
      "error": false
     },
     {
      "t": 15.71,
      "decode": 100.9,
      "prompt": 65138,
      "side": false,
      "error": false
     },
     {
      "t": 15.82,
      "decode": 169.0,
      "prompt": 36,
      "side": true,
      "error": false
     },
     {
      "t": 15.84,
      "decode": 130.0,
      "prompt": 67740,
      "side": false,
      "error": false
     },
     {
      "t": 15.91,
      "decode": 107.9,
      "prompt": 70426,
      "side": false,
      "error": false
     },
     {
      "t": 15.97,
      "decode": 113.3,
      "prompt": 73395,
      "side": false,
      "error": false
     },
     {
      "t": 16.03,
      "decode": 107.4,
      "prompt": 75354,
      "side": false,
      "error": false
     },
     {
      "t": 16.13,
      "decode": 118.3,
      "prompt": 80845,
      "side": false,
      "error": false
     },
     {
      "t": 16.19,
      "decode": 133.2,
      "prompt": 42,
      "side": true,
      "error": false
     },
     {
      "t": 16.24,
      "decode": 86.0,
      "prompt": 86395,
      "side": false,
      "error": false
     },
     {
      "t": 16.35,
      "decode": 103.3,
      "prompt": 91704,
      "side": false,
      "error": false
     },
     {
      "t": 16.43,
      "decode": 123.0,
      "prompt": 96508,
      "side": false,
      "error": false
     },
     {
      "t": 16.51,
      "decode": 143.0,
      "prompt": 26,
      "side": true,
      "error": false
     },
     {
      "t": 16.55,
      "decode": 91.1,
      "prompt": 101164,
      "side": false,
      "error": false
     },
     {
      "t": 16.66,
      "decode": 98.5,
      "prompt": 105800,
      "side": false,
      "error": false
     },
     {
      "t": 16.79,
      "decode": 132.3,
      "prompt": 110372,
      "side": false,
      "error": false
     },
     {
      "t": 16.86,
      "decode": 75.1,
      "prompt": 113874,
      "side": false,
      "error": false
     },
     {
      "t": 16.92,
      "decode": 89.0,
      "prompt": 118332,
      "side": false,
      "error": false
     },
     {
      "t": 17.03,
      "decode": 147.1,
      "prompt": 31,
      "side": true,
      "error": false
     },
     {
      "t": 17.07,
      "decode": 61.4,
      "prompt": 122373,
      "side": false,
      "error": false
     },
     {
      "t": 17.15,
      "decode": 115.0,
      "prompt": 7017,
      "side": false,
      "error": false
     },
     {
      "t": 17.22,
      "decode": 99.3,
      "prompt": 13837,
      "side": false,
      "error": false
     },
     {
      "t": 17.3,
      "decode": 121.7,
      "prompt": 40,
      "side": true,
      "error": false
     },
     {
      "t": 17.32,
      "decode": 106.7,
      "prompt": 19793,
      "side": false,
      "error": false
     },
     {
      "t": 17.39,
      "decode": 153.6,
      "prompt": 25366,
      "side": false,
      "error": false
     },
     {
      "t": 17.45,
      "decode": 137.2,
      "prompt": 28745,
      "side": false,
      "error": false
     },
     {
      "t": 17.5,
      "decode": 118.5,
      "prompt": 33095,
      "side": false,
      "error": false
     },
     {
      "t": 17.6,
      "decode": 106.5,
      "prompt": 25,
      "side": true,
      "error": false
     },
     {
      "t": 17.64,
      "decode": 128.6,
      "prompt": 39248,
      "side": false,
      "error": false
     },
     {
      "t": 17.72,
      "decode": 153.6,
      "prompt": 43437,
      "side": false,
      "error": false
     },
     {
      "t": 17.76,
      "decode": 122.9,
      "prompt": 48640,
      "side": false,
      "error": false
     },
     {
      "t": 17.82,
      "decode": 96.2,
      "prompt": 23,
      "side": true,
      "error": false
     },
     {
      "t": 17.86,
      "decode": 138.0,
      "prompt": 53201,
      "side": false,
      "error": false
     },
     {
      "t": 17.94,
      "decode": 134.1,
      "prompt": 56559,
      "side": false,
      "error": false
     },
     {
      "t": 18.0,
      "decode": 109.0,
      "prompt": 59560,
      "side": false,
      "error": false
     },
     {
      "t": 18.08,
      "decode": 117.5,
      "prompt": 63812,
      "side": false,
      "error": false
     },
     {
      "t": 18.14,
      "decode": 98.1,
      "prompt": 70145,
      "side": false,
      "error": false
     },
     {
      "t": 18.25,
      "decode": 107.1,
      "prompt": 36,
      "side": true,
      "error": false
     },
     {
      "t": 18.29,
      "decode": 115.1,
      "prompt": 75391,
      "side": false,
      "error": false
     },
     {
      "t": 18.39,
      "decode": 142.2,
      "prompt": 80551,
      "side": false,
      "error": false
     },
     {
      "t": 18.45,
      "decode": 95.6,
      "prompt": 83715,
      "side": false,
      "error": false
     },
     {
      "t": 18.56,
      "decode": 111.6,
      "prompt": 88132,
      "side": false,
      "error": false
     },
     {
      "t": 18.61,
      "decode": 137.0,
      "prompt": 36,
      "side": true,
      "error": false
     },
     {
      "t": 18.65,
      "decode": 91.4,
      "prompt": 91385,
      "side": false,
      "error": false
     },
     {
      "t": 18.77,
      "decode": 84.0,
      "prompt": 97749,
      "side": false,
      "error": false
     },
     {
      "t": 18.84,
      "decode": 94.8,
      "prompt": 103817,
      "side": false,
      "error": false
     },
     {
      "t": 18.96,
      "decode": 82.3,
      "prompt": 109557,
      "side": false,
      "error": false
     },
     {
      "t": 19.08,
      "decode": 133.3,
      "prompt": 27,
      "side": true,
      "error": false
     },
     {
      "t": 19.12,
      "decode": 82.2,
      "prompt": 113645,
      "side": false,
      "error": false
     },
     {
      "t": 19.21,
      "decode": 77.8,
      "prompt": 119791,
      "side": false,
      "error": false
     },
     {
      "t": 19.32,
      "decode": 99.7,
      "prompt": 124091,
      "side": false,
      "error": false
     },
     {
      "t": 19.43,
      "decode": 141.6,
      "prompt": 4437,
      "side": false,
      "error": false
     },
     {
      "t": 19.52,
      "decode": 158.4,
      "prompt": 6852,
      "side": false,
      "error": false
     },
     {
      "t": 19.58,
      "decode": 130.7,
      "prompt": 28,
      "side": true,
      "error": false
     },
     {
      "t": 19.61,
      "decode": 133.3,
      "prompt": 11788,
      "side": false,
      "error": false
     },
     {
      "t": 19.66,
      "decode": 140.4,
      "prompt": 17648,
      "side": false,
      "error": false
     },
     {
      "t": 19.75,
      "decode": 130.7,
      "prompt": 24098,
      "side": false,
      "error": false
     },
     {
      "t": 19.82,
      "decode": 120.8,
      "prompt": 30742,
      "side": false,
      "error": false
     },
     {
      "t": 19.88,
      "decode": 135.6,
      "prompt": 35364,
      "side": false,
      "error": false
     },
     {
      "t": 19.97,
      "decode": 155.6,
      "prompt": 42,
      "side": true,
      "error": false
     }
    ],
    "gpuSeries": [
     {
      "t": 0.02,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 293.0
       }
      ]
     },
     {
      "t": 0.15,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 493.0
       }
      ]
     },
     {
      "t": 0.29,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 482.0
       }
      ]
     },
     {
      "t": 0.42,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 453.0
       }
      ]
     },
     {
      "t": 0.56,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 347.0
       }
      ]
     },
     {
      "t": 0.69,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 469.0
       }
      ]
     },
     {
      "t": 0.82,
      "gpus": [
       {
        "i": 0,
        "temp": 84,
        "power": 339.0
       }
      ]
     },
     {
      "t": 0.96,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 364.0
       }
      ]
     },
     {
      "t": 1.09,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 365.0
       }
      ]
     },
     {
      "t": 1.22,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 422.0
       }
      ]
     },
     {
      "t": 1.36,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 346.0
       }
      ]
     },
     {
      "t": 1.49,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 335.0
       }
      ]
     },
     {
      "t": 1.62,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 386.0
       }
      ]
     },
     {
      "t": 1.76,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 337.0
       }
      ]
     },
     {
      "t": 1.89,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 366.0
       }
      ]
     },
     {
      "t": 2.02,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 276.0
       }
      ]
     },
     {
      "t": 2.16,
      "gpus": [
       {
        "i": 0,
        "temp": 84,
        "power": 539.0
       }
      ]
     },
     {
      "t": 2.29,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 378.0
       }
      ]
     },
     {
      "t": 2.42,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 482.0
       }
      ]
     },
     {
      "t": 2.55,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 319.0
       }
      ]
     },
     {
      "t": 2.69,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 322.0
       }
      ]
     },
     {
      "t": 2.82,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 350.0
       }
      ]
     },
     {
      "t": 2.96,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 355.0
       }
      ]
     },
     {
      "t": 3.09,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 211.0
       }
      ]
     },
     {
      "t": 3.22,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 387.0
       }
      ]
     },
     {
      "t": 3.36,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 361.0
       }
      ]
     },
     {
      "t": 3.49,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 421.0
       }
      ]
     },
     {
      "t": 3.62,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 301.0
       }
      ]
     },
     {
      "t": 3.76,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 397.0
       }
      ]
     },
     {
      "t": 3.89,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 265.0
       }
      ]
     },
     {
      "t": 4.02,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 418.0
       }
      ]
     },
     {
      "t": 4.16,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 383.0
       }
      ]
     },
     {
      "t": 4.29,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 355.0
       }
      ]
     },
     {
      "t": 4.42,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 378.0
       }
      ]
     },
     {
      "t": 4.56,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 387.0
       }
      ]
     },
     {
      "t": 4.69,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 351.0
       }
      ]
     },
     {
      "t": 4.82,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 355.0
       }
      ]
     },
     {
      "t": 4.96,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 417.0
       }
      ]
     },
     {
      "t": 5.09,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 367.0
       }
      ]
     },
     {
      "t": 5.22,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 248.0
       }
      ]
     },
     {
      "t": 5.36,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 323.0
       }
      ]
     },
     {
      "t": 5.49,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 354.0
       }
      ]
     },
     {
      "t": 5.62,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 302.0
       }
      ]
     },
     {
      "t": 5.76,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 419.0
       }
      ]
     },
     {
      "t": 5.89,
      "gpus": [
       {
        "i": 0,
        "temp": 72,
        "power": 319.0
       }
      ]
     },
     {
      "t": 6.02,
      "gpus": [
       {
        "i": 0,
        "temp": 69,
        "power": 198.0
       }
      ]
     },
     {
      "t": 6.16,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 344.0
       }
      ]
     },
     {
      "t": 6.29,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 342.0
       }
      ]
     },
     {
      "t": 6.42,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 392.0
       }
      ]
     },
     {
      "t": 6.56,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 382.0
       }
      ]
     },
     {
      "t": 6.69,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 375.0
       }
      ]
     },
     {
      "t": 6.82,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 297.0
       }
      ]
     },
     {
      "t": 6.96,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 396.0
       }
      ]
     },
     {
      "t": 7.09,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 325.0
       }
      ]
     },
     {
      "t": 7.22,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 425.0
       }
      ]
     },
     {
      "t": 7.36,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 363.0
       }
      ]
     },
     {
      "t": 7.49,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 375.0
       }
      ]
     },
     {
      "t": 7.62,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 324.0
       }
      ]
     },
     {
      "t": 7.76,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 388.0
       }
      ]
     },
     {
      "t": 7.89,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 403.0
       }
      ]
     },
     {
      "t": 8.02,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 347.0
       }
      ]
     },
     {
      "t": 8.15,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 496.0
       }
      ]
     },
     {
      "t": 8.29,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 439.0
       }
      ]
     },
     {
      "t": 8.42,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 347.0
       }
      ]
     },
     {
      "t": 8.56,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 283.0
       }
      ]
     },
     {
      "t": 8.69,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 259.0
       }
      ]
     },
     {
      "t": 8.82,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 360.0
       }
      ]
     },
     {
      "t": 8.96,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 316.0
       }
      ]
     },
     {
      "t": 9.09,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 326.0
       }
      ]
     },
     {
      "t": 9.22,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 298.0
       }
      ]
     },
     {
      "t": 9.36,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 522.0
       }
      ]
     },
     {
      "t": 9.49,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 435.0
       }
      ]
     },
     {
      "t": 9.62,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 371.0
       }
      ]
     },
     {
      "t": 9.75,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 363.0
       }
      ]
     },
     {
      "t": 9.89,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 254.0
       }
      ]
     },
     {
      "t": 10.02,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 317.0
       }
      ]
     },
     {
      "t": 10.16,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 329.0
       }
      ]
     },
     {
      "t": 10.29,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 465.0
       }
      ]
     },
     {
      "t": 10.42,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 311.0
       }
      ]
     },
     {
      "t": 10.56,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 461.0
       }
      ]
     },
     {
      "t": 10.69,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 385.0
       }
      ]
     },
     {
      "t": 10.82,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 233.0
       }
      ]
     },
     {
      "t": 10.96,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 332.0
       }
      ]
     },
     {
      "t": 11.09,
      "gpus": [
       {
        "i": 0,
        "temp": 72,
        "power": 255.0
       }
      ]
     },
     {
      "t": 11.22,
      "gpus": [
       {
        "i": 0,
        "temp": 71,
        "power": 269.0
       }
      ]
     },
     {
      "t": 11.35,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 431.0
       }
      ]
     },
     {
      "t": 11.49,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 382.0
       }
      ]
     },
     {
      "t": 11.62,
      "gpus": [
       {
        "i": 0,
        "temp": 70,
        "power": 254.0
       }
      ]
     },
     {
      "t": 11.76,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 395.0
       }
      ]
     },
     {
      "t": 11.89,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 427.0
       }
      ]
     },
     {
      "t": 12.02,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 334.0
       }
      ]
     },
     {
      "t": 12.15,
      "gpus": [
       {
        "i": 0,
        "temp": 72,
        "power": 344.0
       }
      ]
     },
     {
      "t": 12.29,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 354.0
       }
      ]
     },
     {
      "t": 12.42,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 358.0
       }
      ]
     },
     {
      "t": 12.56,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 324.0
       }
      ]
     },
     {
      "t": 12.69,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 489.0
       }
      ]
     },
     {
      "t": 12.82,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 450.0
       }
      ]
     },
     {
      "t": 12.96,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 407.0
       }
      ]
     },
     {
      "t": 13.09,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 298.0
       }
      ]
     },
     {
      "t": 13.22,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 486.0
       }
      ]
     },
     {
      "t": 13.35,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 372.0
       }
      ]
     },
     {
      "t": 13.49,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 369.0
       }
      ]
     },
     {
      "t": 13.62,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 362.0
       }
      ]
     },
     {
      "t": 13.76,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 332.0
       }
      ]
     },
     {
      "t": 13.89,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 301.0
       }
      ]
     },
     {
      "t": 14.02,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 363.0
       }
      ]
     },
     {
      "t": 14.16,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 203.0
       }
      ]
     },
     {
      "t": 14.29,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 355.0
       }
      ]
     },
     {
      "t": 14.42,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 339.0
       }
      ]
     },
     {
      "t": 14.55,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 318.0
       }
      ]
     },
     {
      "t": 14.69,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 407.0
       }
      ]
     },
     {
      "t": 14.82,
      "gpus": [
       {
        "i": 0,
        "temp": 85,
        "power": 456.0
       }
      ]
     },
     {
      "t": 14.96,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 403.0
       }
      ]
     },
     {
      "t": 15.09,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 346.0
       }
      ]
     },
     {
      "t": 15.22,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 246.0
       }
      ]
     },
     {
      "t": 15.36,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 419.0
       }
      ]
     },
     {
      "t": 15.49,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 383.0
       }
      ]
     },
     {
      "t": 15.62,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 404.0
       }
      ]
     },
     {
      "t": 15.75,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 377.0
       }
      ]
     },
     {
      "t": 15.89,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 398.0
       }
      ]
     },
     {
      "t": 16.02,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 370.0
       }
      ]
     },
     {
      "t": 16.16,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 501.0
       }
      ]
     },
     {
      "t": 16.29,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 423.0
       }
      ]
     },
     {
      "t": 16.42,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 385.0
       }
      ]
     },
     {
      "t": 16.56,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 313.0
       }
      ]
     },
     {
      "t": 16.69,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 420.0
       }
      ]
     },
     {
      "t": 16.82,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 479.0
       }
      ]
     },
     {
      "t": 16.95,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 487.0
       }
      ]
     },
     {
      "t": 17.09,
      "gpus": [
       {
        "i": 0,
        "temp": 84,
        "power": 280.0
       }
      ]
     },
     {
      "t": 17.22,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 336.0
       }
      ]
     },
     {
      "t": 17.36,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 527.0
       }
      ]
     },
     {
      "t": 17.49,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 421.0
       }
      ]
     },
     {
      "t": 17.62,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 281.0
       }
      ]
     },
     {
      "t": 17.76,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 424.0
       }
      ]
     },
     {
      "t": 17.89,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 474.0
       }
      ]
     },
     {
      "t": 18.02,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 401.0
       }
      ]
     },
     {
      "t": 18.15,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 339.0
       }
      ]
     },
     {
      "t": 18.29,
      "gpus": [
       {
        "i": 0,
        "temp": 69,
        "power": 314.0
       }
      ]
     },
     {
      "t": 18.42,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 504.0
       }
      ]
     },
     {
      "t": 18.55,
      "gpus": [
       {
        "i": 0,
        "temp": 72,
        "power": 358.0
       }
      ]
     },
     {
      "t": 18.69,
      "gpus": [
       {
        "i": 0,
        "temp": 71,
        "power": 398.0
       }
      ]
     },
     {
      "t": 18.82,
      "gpus": [
       {
        "i": 0,
        "temp": 71,
        "power": 345.0
       }
      ]
     },
     {
      "t": 18.96,
      "gpus": [
       {
        "i": 0,
        "temp": 68,
        "power": 319.0
       }
      ]
     },
     {
      "t": 19.09,
      "gpus": [
       {
        "i": 0,
        "temp": 65,
        "power": 294.0
       }
      ]
     },
     {
      "t": 19.22,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 266.0
       }
      ]
     },
     {
      "t": 19.36,
      "gpus": [
       {
        "i": 0,
        "temp": 70,
        "power": 446.0
       }
      ]
     },
     {
      "t": 19.49,
      "gpus": [
       {
        "i": 0,
        "temp": 69,
        "power": 372.0
       }
      ]
     },
     {
      "t": 19.62,
      "gpus": [
       {
        "i": 0,
        "temp": 64,
        "power": 335.0
       }
      ]
     },
     {
      "t": 19.75,
      "gpus": [
       {
        "i": 0,
        "temp": 69,
        "power": 387.0
       }
      ]
     },
     {
      "t": 19.89,
      "gpus": [
       {
        "i": 0,
        "temp": 69,
        "power": 316.0
       }
      ]
     }
    ]
   },
   "cloudTaskTime": null,
   "rows": 280,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "flashnext-q4-basalt",
   "name": "Qwen3.8-Flash-Next",
   "short": "Flash-Next Q4 Basalt",
   "variant": "Q4 · Basalt engine",
   "vendor": "qwen",
   "params": "125B-A6B",
   "quant": "UD-Q4_K_XL (.basalt pack)",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "medium",
   "engineOf": "flashnext-q4-1gpu-medium",
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Same Q4 weights on the Basalt engine (MTP drafting, experts resident in VRAM, int8 KV cache, images through its own encoder), reasoning effort medium.",
   "vramGiB": [
    78.5,
    null
   ],
   "ramGiB": 17.5,
   "scores": {
    "textCore": 96.0,
    "textCoreCI": [
     92.9,
     98.8
    ],
    "allSuites": 96.4,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 90.2,
     "finance_extract": 100.0,
     "ts_coding": 94.4,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 96.3,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 0.8,
    "zh_intent": 4.7,
    "finance_extract": 2.7,
    "ts_coding": 15.6,
    "reasoning": 8.0,
    "vision": 0.8,
    "browser_agent": 4.0,
    "agent_e2e": 6.4,
    "repo_qa": 2.6
   },
   "agentFixS": 4.3,
   "fullSuites": {
    "score": 96.2,
    "tasks": 65,
    "rows": 195,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 18
     },
     "zh_intent": {
      "score": 90.2,
      "tasks": 6,
      "rows": 18
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "ts_coding": {
      "score": 94.4,
      "tasks": 6,
      "rows": 18
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "repo_qa": {
      "score": 98.1,
      "tasks": 18,
      "rows": 54
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 96.3,
     "runs": 27,
     "tasks": 9,
     "meanScore": 0.96,
     "medianWallS": 40.0,
     "medianTimeToCorrectS": 29.0,
     "medianSteps": 21.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 61.3
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 34.0,
     "medianTimeToFixS": 14.0,
     "reproducedFirst": 90.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 18.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 2.3,
     "maxPromptTokens": 67675,
     "medianSteps": 39.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.86
    }
   },
   "speed": {
    "decode": 281.6,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 389.6,
    "ttft": 0.46,
    "firstOutput": 2.0,
    "taskTime": 3.2,
    "prefill": {
     "8k": 6563.0,
     "32k": 9297.0,
     "64k": 10023.0,
     "117k": 10002.0
    },
    "ttftAt": {
     "8k": 1.3,
     "32k": 3.6,
     "64k": 6.6,
     "117k": 12.1
    },
    "decodeAt": {
     "8k": 332.0,
     "32k": 309.0,
     "64k": 330.0,
     "117k": 271.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 281.6,
     "off": null,
     "acceptance": 67.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": {
    "minutes": 20.0,
    "requests": 356,
    "sessionRequests": 287,
    "sideRequests": 69,
    "errors": 0,
    "ladderErrors": 0,
    "restarts": 10,
    "nCtx": 131072,
    "thinking": "server",
    "decodeMedian": 283.4,
    "decodeP10": 251.2,
    "decodeP90": 323.9,
    "ttftMedian": 1.07,
    "cacheHit": 70.3,
    "acceptRate": 68.2,
    "sustainRatio": 1.1,
    "sustained": {
     "windowS": 120.0,
     "first": 273.3,
     "last": 301.3,
     "ratio": 1.102,
     "probeFirst": 269.4,
     "probeLast": 358.4,
     "probeRatio": 1.33,
     "depthAdjustedRatio": 1.116
    },
    "byDepth": [
     {
      "bucket": "0-16k",
      "n": 103,
      "decode": 285.7,
      "ttft": 0.21,
      "prefill": 4873.0
     },
     {
      "bucket": "16-64k",
      "n": 109,
      "decode": 284.1,
      "ttft": 1.1,
      "prefill": 4778.0
     },
     {
      "bucket": "64-128k",
      "n": 144,
      "decode": 280.8,
      "ttft": 1.08,
      "prefill": 4442.0
     }
    ],
    "ladder": [
     {
      "label": "8k",
      "promptTokens": 8194,
      "ttft": 1.6,
      "prefill": 5221.0,
      "decode": 277.9,
      "clamped": false,
      "skipped": false
     },
     {
      "label": "32k",
      "promptTokens": 32441,
      "ttft": 4.42,
      "prefill": 7423.0,
      "decode": 284.2,
      "clamped": false,
      "skipped": false
     },
     {
      "label": "64k",
      "promptTokens": 65130,
      "ttft": 6.53,
      "prefill": 10045.0,
      "decode": 283.9,
      "clamped": false,
      "skipped": false
     },
     {
      "label": "128k",
      "promptTokens": 130070,
      "ttft": 12.95,
      "prefill": 10100.0,
      "decode": 251.7,
      "clamped": true,
      "skipped": false
     },
     {
      "label": "256k",
      "promptTokens": null,
      "ttft": null,
      "prefill": null,
      "decode": null,
      "clamped": false,
      "skipped": true
     },
     {
      "label": "512k",
      "promptTokens": null,
      "ttft": null,
      "prefill": null,
      "decode": null,
      "clamped": false,
      "skipped": true
     },
     {
      "label": "1m",
      "promptTokens": null,
      "ttft": null,
      "prefill": null,
      "decode": null,
      "clamped": false,
      "skipped": true
     }
    ],
    "gpus": [
     {
      "index": 0,
      "name": "RTX PRO 6000",
      "tempMax": 93,
      "tempMean": 84.1,
      "powerMax": 595.0,
      "powerMean": 506.0,
      "smClockMedian": 2752.0,
      "utilMean": 92.0,
      "throttledPct": 28.8,
      "powerCappedPct": 28.5,
      "thermalPct": 0.3
     }
    ],
    "serverMem": {
     "startGiB": 84.3,
     "endGiB": 84.11,
     "maxGiB": 85.57,
     "growthGiB": -0.18
    },
    "commitFreeMinGiB": 58.8,
    "serverCpuPct": 152.0,
    "restartsAt": [
     2.19,
     4.49,
     6.31,
     8.31,
     10.5,
     12.59,
     14.43,
     16.17,
     18.0,
     19.94
    ],
    "timeline": [
     {
      "t": 0.0,
      "decode": 335.9,
      "prompt": 2297,
      "side": false,
      "error": false
     },
     {
      "t": 0.02,
      "decode": 282.0,
      "prompt": 4836,
      "side": false,
      "error": false
     },
     {
      "t": 0.07,
      "decode": 266.1,
      "prompt": 10169,
      "side": false,
      "error": false
     },
     {
      "t": 0.11,
      "decode": 295.6,
      "prompt": 12363,
      "side": false,
      "error": false
     },
     {
      "t": 0.14,
      "decode": 305.8,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 0.16,
      "decode": 284.0,
      "prompt": 16425,
      "side": false,
      "error": false
     },
     {
      "t": 0.22,
      "decode": 273.3,
      "prompt": 19008,
      "side": false,
      "error": false
     },
     {
      "t": 0.25,
      "decode": 274.7,
      "prompt": 21653,
      "side": false,
      "error": false
     },
     {
      "t": 0.3,
      "decode": 334.5,
      "prompt": 25834,
      "side": false,
      "error": false
     },
     {
      "t": 0.34,
      "decode": 267.0,
      "prompt": 30677,
      "side": false,
      "error": false
     },
     {
      "t": 0.37,
      "decode": 297.5,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 0.38,
      "decode": 308.6,
      "prompt": 34868,
      "side": false,
      "error": false
     },
     {
      "t": 0.46,
      "decode": 254.5,
      "prompt": 40283,
      "side": false,
      "error": false
     },
     {
      "t": 0.51,
      "decode": 290.3,
      "prompt": 43901,
      "side": false,
      "error": false
     },
     {
      "t": 0.56,
      "decode": 306.8,
      "prompt": 47625,
      "side": false,
      "error": false
     },
     {
      "t": 0.59,
      "decode": 294.9,
      "prompt": 53752,
      "side": false,
      "error": false
     },
     {
      "t": 0.64,
      "decode": 269.2,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 0.66,
      "decode": 263.5,
      "prompt": 59548,
      "side": false,
      "error": false
     },
     {
      "t": 0.78,
      "decode": 279.9,
      "prompt": 63043,
      "side": false,
      "error": false
     },
     {
      "t": 0.8,
      "decode": 251.8,
      "prompt": 67167,
      "side": false,
      "error": false
     },
     {
      "t": 0.86,
      "decode": 323.6,
      "prompt": 69988,
      "side": false,
      "error": false
     },
     {
      "t": 0.89,
      "decode": 260.6,
      "prompt": 74320,
      "side": false,
      "error": false
     },
     {
      "t": 0.94,
      "decode": 269.4,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 0.95,
      "decode": 257.5,
      "prompt": 76707,
      "side": false,
      "error": false
     },
     {
      "t": 1.1,
      "decode": 242.2,
      "prompt": 79440,
      "side": false,
      "error": false
     },
     {
      "t": 1.16,
      "decode": 251.1,
      "prompt": 83283,
      "side": false,
      "error": false
     },
     {
      "t": 1.22,
      "decode": 263.2,
      "prompt": 73,
      "side": true,
      "error": false
     },
     {
      "t": 1.23,
      "decode": 302.8,
      "prompt": 88702,
      "side": false,
      "error": false
     },
     {
      "t": 1.41,
      "decode": 277.5,
      "prompt": 91916,
      "side": false,
      "error": false
     },
     {
      "t": 1.44,
      "decode": 267.4,
      "prompt": 97977,
      "side": false,
      "error": false
     },
     {
      "t": 1.49,
      "decode": 265.6,
      "prompt": 103442,
      "side": false,
      "error": false
     },
     {
      "t": 1.55,
      "decode": 291.9,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 1.56,
      "decode": 279.8,
      "prompt": 107139,
      "side": false,
      "error": false
     },
     {
      "t": 1.78,
      "decode": 258.5,
      "prompt": 112136,
      "side": false,
      "error": false
     },
     {
      "t": 1.83,
      "decode": 267.6,
      "prompt": 114577,
      "side": false,
      "error": false
     },
     {
      "t": 1.87,
      "decode": 259.6,
      "prompt": 120473,
      "side": false,
      "error": false
     },
     {
      "t": 1.93,
      "decode": 264.7,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 1.95,
      "decode": 273.2,
      "prompt": 124042,
      "side": false,
      "error": false
     },
     {
      "t": 2.19,
      "decode": 248.1,
      "prompt": 5250,
      "side": false,
      "error": false
     },
     {
      "t": 2.23,
      "decode": 296.9,
      "prompt": 9172,
      "side": false,
      "error": false
     },
     {
      "t": 2.27,
      "decode": 271.6,
      "prompt": 11829,
      "side": false,
      "error": false
     },
     {
      "t": 2.31,
      "decode": 300.1,
      "prompt": 17355,
      "side": false,
      "error": false
     },
     {
      "t": 2.36,
      "decode": 285.3,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 2.38,
      "decode": 309.5,
      "prompt": 22580,
      "side": false,
      "error": false
     },
     {
      "t": 2.45,
      "decode": 251.1,
      "prompt": 28972,
      "side": false,
      "error": false
     },
     {
      "t": 2.51,
      "decode": 251.0,
      "prompt": 34734,
      "side": false,
      "error": false
     },
     {
      "t": 2.55,
      "decode": 288.4,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 2.57,
      "decode": 293.2,
      "prompt": 38451,
      "side": false,
      "error": false
     },
     {
      "t": 2.65,
      "decode": 268.8,
      "prompt": 43762,
      "side": false,
      "error": false
     },
     {
      "t": 2.69,
      "decode": 336.3,
      "prompt": 46921,
      "side": false,
      "error": false
     },
     {
      "t": 2.72,
      "decode": 297.3,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 2.74,
      "decode": 262.4,
      "prompt": 51583,
      "side": false,
      "error": false
     },
     {
      "t": 2.85,
      "decode": 258.2,
      "prompt": 56507,
      "side": false,
      "error": false
     },
     {
      "t": 2.89,
      "decode": 259.0,
      "prompt": 58935,
      "side": false,
      "error": false
     },
     {
      "t": 2.93,
      "decode": 233.5,
      "prompt": 63933,
      "side": false,
      "error": false
     },
     {
      "t": 2.97,
      "decode": 246.5,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 2.98,
      "decode": 279.8,
      "prompt": 67799,
      "side": false,
      "error": false
     },
     {
      "t": 3.12,
      "decode": 242.8,
      "prompt": 73275,
      "side": false,
      "error": false
     },
     {
      "t": 3.16,
      "decode": 254.4,
      "prompt": 75822,
      "side": false,
      "error": false
     },
     {
      "t": 3.2,
      "decode": 259.1,
      "prompt": 78672,
      "side": false,
      "error": false
     },
     {
      "t": 3.25,
      "decode": 294.2,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 3.26,
      "decode": 258.2,
      "prompt": 81436,
      "side": false,
      "error": false
     },
     {
      "t": 3.42,
      "decode": 270.6,
      "prompt": 84256,
      "side": false,
      "error": false
     },
     {
      "t": 3.47,
      "decode": 244.4,
      "prompt": 86995,
      "side": false,
      "error": false
     },
     {
      "t": 3.52,
      "decode": 255.9,
      "prompt": 89477,
      "side": false,
      "error": false
     },
     {
      "t": 3.55,
      "decode": 294.1,
      "prompt": 70,
      "side": true,
      "error": false
     },
     {
      "t": 3.56,
      "decode": 288.5,
      "prompt": 93865,
      "side": false,
      "error": false
     },
     {
      "t": 3.74,
      "decode": 320.4,
      "prompt": 97616,
      "side": false,
      "error": false
     },
     {
      "t": 3.79,
      "decode": 294.2,
      "prompt": 101789,
      "side": false,
      "error": false
     },
     {
      "t": 3.84,
      "decode": 338.3,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 3.86,
      "decode": 221.6,
      "prompt": 105686,
      "side": false,
      "error": false
     },
     {
      "t": 4.06,
      "decode": 279.6,
      "prompt": 108434,
      "side": false,
      "error": false
     },
     {
      "t": 4.11,
      "decode": 242.5,
      "prompt": 112468,
      "side": false,
      "error": false
     },
     {
      "t": 4.15,
      "decode": 259.5,
      "prompt": 115645,
      "side": false,
      "error": false
     },
     {
      "t": 4.21,
      "decode": 282.6,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 4.22,
      "decode": 287.2,
      "prompt": 121038,
      "side": false,
      "error": false
     },
     {
      "t": 4.45,
      "decode": 237.3,
      "prompt": 124826,
      "side": false,
      "error": false
     },
     {
      "t": 4.49,
      "decode": 273.0,
      "prompt": 5507,
      "side": false,
      "error": false
     },
     {
      "t": 4.53,
      "decode": 282.8,
      "prompt": 73,
      "side": true,
      "error": false
     },
     {
      "t": 4.54,
      "decode": 275.3,
      "prompt": 7987,
      "side": false,
      "error": false
     },
     {
      "t": 4.57,
      "decode": 268.7,
      "prompt": 11294,
      "side": false,
      "error": false
     },
     {
      "t": 4.62,
      "decode": 271.5,
      "prompt": 17374,
      "side": false,
      "error": false
     },
     {
      "t": 4.68,
      "decode": 287.5,
      "prompt": 21481,
      "side": false,
      "error": false
     },
     {
      "t": 4.71,
      "decode": 290.4,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 4.73,
      "decode": 264.5,
      "prompt": 26310,
      "side": false,
      "error": false
     },
     {
      "t": 4.81,
      "decode": 264.3,
      "prompt": 29293,
      "side": false,
      "error": false
     },
     {
      "t": 4.84,
      "decode": 253.9,
      "prompt": 33283,
      "side": false,
      "error": false
     },
     {
      "t": 4.88,
      "decode": 350.8,
      "prompt": 37231,
      "side": false,
      "error": false
     },
     {
      "t": 4.93,
      "decode": 260.3,
      "prompt": 40887,
      "side": false,
      "error": false
     },
     {
      "t": 4.96,
      "decode": 240.2,
      "prompt": 70,
      "side": true,
      "error": false
     },
     {
      "t": 4.98,
      "decode": 239.0,
      "prompt": 44287,
      "side": false,
      "error": false
     },
     {
      "t": 5.08,
      "decode": 253.1,
      "prompt": 49411,
      "side": false,
      "error": false
     },
     {
      "t": 5.13,
      "decode": 222.5,
      "prompt": 55814,
      "side": false,
      "error": false
     },
     {
      "t": 5.19,
      "decode": 337.7,
      "prompt": 59117,
      "side": false,
      "error": false
     },
     {
      "t": 5.22,
      "decode": 273.8,
      "prompt": 63392,
      "side": false,
      "error": false
     },
     {
      "t": 5.26,
      "decode": 241.6,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 5.27,
      "decode": 324.3,
      "prompt": 67433,
      "side": false,
      "error": false
     },
     {
      "t": 5.4,
      "decode": 348.4,
      "prompt": 73063,
      "side": false,
      "error": false
     },
     {
      "t": 5.43,
      "decode": 268.0,
      "prompt": 76440,
      "side": false,
      "error": false
     },
     {
      "t": 5.47,
      "decode": 304.1,
      "prompt": 82050,
      "side": false,
      "error": false
     },
     {
      "t": 5.51,
      "decode": 308.9,
      "prompt": 84,
      "side": true,
      "error": false
     },
     {
      "t": 5.53,
      "decode": 256.1,
      "prompt": 88645,
      "side": false,
      "error": false
     },
     {
      "t": 5.7,
      "decode": 268.6,
      "prompt": 91518,
      "side": false,
      "error": false
     },
     {
      "t": 5.75,
      "decode": 258.8,
      "prompt": 95291,
      "side": false,
      "error": false
     },
     {
      "t": 5.8,
      "decode": 253.8,
      "prompt": 101289,
      "side": false,
      "error": false
     },
     {
      "t": 5.85,
      "decode": 277.0,
      "prompt": 107564,
      "side": false,
      "error": false
     },
     {
      "t": 5.91,
      "decode": 269.7,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 5.93,
      "decode": 258.0,
      "prompt": 111213,
      "side": false,
      "error": false
     },
     {
      "t": 6.15,
      "decode": 286.7,
      "prompt": 114146,
      "side": false,
      "error": false
     },
     {
      "t": 6.19,
      "decode": 265.8,
      "prompt": 119111,
      "side": false,
      "error": false
     },
     {
      "t": 6.25,
      "decode": 270.6,
      "prompt": 122365,
      "side": false,
      "error": false
     },
     {
      "t": 6.3,
      "decode": 355.3,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 6.31,
      "decode": 303.9,
      "prompt": 6368,
      "side": false,
      "error": false
     },
     {
      "t": 6.36,
      "decode": 299.7,
      "prompt": 11411,
      "side": false,
      "error": false
     },
     {
      "t": 6.41,
      "decode": 281.4,
      "prompt": 16025,
      "side": false,
      "error": false
     },
     {
      "t": 6.45,
      "decode": 284.2,
      "prompt": 18933,
      "side": false,
      "error": false
     },
     {
      "t": 6.5,
      "decode": 239.9,
      "prompt": 21817,
      "side": false,
      "error": false
     },
     {
      "t": 6.54,
      "decode": 309.2,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 6.55,
      "decode": 293.4,
      "prompt": 28649,
      "side": false,
      "error": false
     },
     {
      "t": 6.63,
      "decode": 320.0,
      "prompt": 33116,
      "side": false,
      "error": false
     },
     {
      "t": 6.67,
      "decode": 320.2,
      "prompt": 36492,
      "side": false,
      "error": false
     },
     {
      "t": 6.7,
      "decode": 254.7,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 6.71,
      "decode": 282.6,
      "prompt": 40732,
      "side": false,
      "error": false
     },
     {
      "t": 6.83,
      "decode": 281.0,
      "prompt": 43582,
      "side": false,
      "error": false
     },
     {
      "t": 6.86,
      "decode": 300.5,
      "prompt": 49645,
      "side": false,
      "error": false
     },
     {
      "t": 6.9,
      "decode": 264.1,
      "prompt": 55662,
      "side": false,
      "error": false
     },
     {
      "t": 6.94,
      "decode": 284.1,
      "prompt": 59966,
      "side": false,
      "error": false
     },
     {
      "t": 6.98,
      "decode": 261.5,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 7.0,
      "decode": 230.3,
      "prompt": 63547,
      "side": false,
      "error": false
     },
     {
      "t": 7.15,
      "decode": 247.3,
      "prompt": 65991,
      "side": false,
      "error": false
     },
     {
      "t": 7.18,
      "decode": 292.2,
      "prompt": 71387,
      "side": false,
      "error": false
     },
     {
      "t": 7.22,
      "decode": 265.0,
      "prompt": 76155,
      "side": false,
      "error": false
     },
     {
      "t": 7.28,
      "decode": 208.4,
      "prompt": 70,
      "side": true,
      "error": false
     },
     {
      "t": 7.3,
      "decode": 265.9,
      "prompt": 81480,
      "side": false,
      "error": false
     },
     {
      "t": 7.46,
      "decode": 255.3,
      "prompt": 85619,
      "side": false,
      "error": false
     },
     {
      "t": 7.51,
      "decode": 254.6,
      "prompt": 90994,
      "side": false,
      "error": false
     },
     {
      "t": 7.57,
      "decode": 273.1,
      "prompt": 94902,
      "side": false,
      "error": false
     },
     {
      "t": 7.62,
      "decode": 235.0,
      "prompt": 98476,
      "side": false,
      "error": false
     },
     {
      "t": 7.67,
      "decode": 306.4,
      "prompt": 84,
      "side": true,
      "error": false
     },
     {
      "t": 7.69,
      "decode": 255.5,
      "prompt": 101776,
      "side": false,
      "error": false
     },
     {
      "t": 7.9,
      "decode": 241.5,
      "prompt": 106593,
      "side": false,
      "error": false
     },
     {
      "t": 7.95,
      "decode": 227.1,
      "prompt": 110957,
      "side": false,
      "error": false
     },
     {
      "t": 8.0,
      "decode": 254.8,
      "prompt": 114461,
      "side": false,
      "error": false
     },
     {
      "t": 8.05,
      "decode": 253.1,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 8.06,
      "decode": 255.2,
      "prompt": 120545,
      "side": false,
      "error": false
     },
     {
      "t": 8.31,
      "decode": 263.6,
      "prompt": 6027,
      "side": false,
      "error": false
     },
     {
      "t": 8.36,
      "decode": 273.8,
      "prompt": 12371,
      "side": false,
      "error": false
     },
     {
      "t": 8.4,
      "decode": 270.5,
      "prompt": 15424,
      "side": false,
      "error": false
     },
     {
      "t": 8.43,
      "decode": 265.1,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 8.45,
      "decode": 291.6,
      "prompt": 21250,
      "side": false,
      "error": false
     },
     {
      "t": 8.51,
      "decode": 266.0,
      "prompt": 25418,
      "side": false,
      "error": false
     },
     {
      "t": 8.56,
      "decode": 268.3,
      "prompt": 29917,
      "side": false,
      "error": false
     },
     {
      "t": 8.61,
      "decode": 350.8,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 8.63,
      "decode": 291.5,
      "prompt": 35212,
      "side": false,
      "error": false
     },
     {
      "t": 8.73,
      "decode": 277.4,
      "prompt": 38157,
      "side": false,
      "error": false
     },
     {
      "t": 8.77,
      "decode": 325.9,
      "prompt": 42467,
      "side": false,
      "error": false
     },
     {
      "t": 8.82,
      "decode": 281.4,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 8.83,
      "decode": 291.8,
      "prompt": 45629,
      "side": false,
      "error": false
     },
     {
      "t": 8.95,
      "decode": 265.5,
      "prompt": 48260,
      "side": false,
      "error": false
     },
     {
      "t": 8.99,
      "decode": 237.5,
      "prompt": 54193,
      "side": false,
      "error": false
     },
     {
      "t": 9.05,
      "decode": 268.1,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 9.07,
      "decode": 308.9,
      "prompt": 59834,
      "side": false,
      "error": false
     },
     {
      "t": 9.2,
      "decode": 257.0,
      "prompt": 64607,
      "side": false,
      "error": false
     },
     {
      "t": 9.25,
      "decode": 286.7,
      "prompt": 70934,
      "side": false,
      "error": false
     },
     {
      "t": 9.29,
      "decode": 297.0,
      "prompt": 73645,
      "side": false,
      "error": false
     },
     {
      "t": 9.34,
      "decode": 322.2,
      "prompt": 91,
      "side": true,
      "error": false
     },
     {
      "t": 9.35,
      "decode": 298.2,
      "prompt": 78594,
      "side": false,
      "error": false
     },
     {
      "t": 9.5,
      "decode": 273.3,
      "prompt": 82418,
      "side": false,
      "error": false
     },
     {
      "t": 9.54,
      "decode": 320.2,
      "prompt": 88482,
      "side": false,
      "error": false
     },
     {
      "t": 9.59,
      "decode": 339.2,
      "prompt": 84,
      "side": true,
      "error": false
     },
     {
      "t": 9.61,
      "decode": 299.7,
      "prompt": 92162,
      "side": false,
      "error": false
     },
     {
      "t": 9.8,
      "decode": 273.6,
      "prompt": 94837,
      "side": false,
      "error": false
     },
     {
      "t": 9.83,
      "decode": 262.8,
      "prompt": 98315,
      "side": false,
      "error": false
     },
     {
      "t": 9.86,
      "decode": 306.6,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 9.88,
      "decode": 288.9,
      "prompt": 102771,
      "side": false,
      "error": false
     },
     {
      "t": 10.09,
      "decode": 273.5,
      "prompt": 109223,
      "side": false,
      "error": false
     },
     {
      "t": 10.13,
      "decode": 296.0,
      "prompt": 112816,
      "side": false,
      "error": false
     },
     {
      "t": 10.17,
      "decode": 293.5,
      "prompt": 116468,
      "side": false,
      "error": false
     },
     {
      "t": 10.22,
      "decode": 255.1,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 10.23,
      "decode": 246.6,
      "prompt": 121733,
      "side": false,
      "error": false
     },
     {
      "t": 10.46,
      "decode": 288.8,
      "prompt": 126037,
      "side": false,
      "error": false
     },
     {
      "t": 10.5,
      "decode": 290.7,
      "prompt": 3564,
      "side": false,
      "error": false
     },
     {
      "t": 10.55,
      "decode": 243.6,
      "prompt": 7193,
      "side": false,
      "error": false
     },
     {
      "t": 10.59,
      "decode": 290.3,
      "prompt": 10455,
      "side": false,
      "error": false
     },
     {
      "t": 10.63,
      "decode": 245.9,
      "prompt": 70,
      "side": true,
      "error": false
     },
     {
      "t": 10.65,
      "decode": 293.4,
      "prompt": 12833,
      "side": false,
      "error": false
     },
     {
      "t": 10.69,
      "decode": 274.1,
      "prompt": 18982,
      "side": false,
      "error": false
     },
     {
      "t": 10.75,
      "decode": 291.8,
      "prompt": 23639,
      "side": false,
      "error": false
     },
     {
      "t": 10.8,
      "decode": 259.6,
      "prompt": 29699,
      "side": false,
      "error": false
     },
     {
      "t": 10.84,
      "decode": 235.2,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 10.86,
      "decode": 301.8,
      "prompt": 32430,
      "side": false,
      "error": false
     },
     {
      "t": 10.96,
      "decode": 291.4,
      "prompt": 37813,
      "side": false,
      "error": false
     },
     {
      "t": 10.99,
      "decode": 278.8,
      "prompt": 41610,
      "side": false,
      "error": false
     },
     {
      "t": 11.04,
      "decode": 296.8,
      "prompt": 47377,
      "side": false,
      "error": false
     },
     {
      "t": 11.09,
      "decode": 265.1,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 11.1,
      "decode": 289.1,
      "prompt": 52549,
      "side": false,
      "error": false
     },
     {
      "t": 11.22,
      "decode": 301.9,
      "prompt": 57868,
      "side": false,
      "error": false
     },
     {
      "t": 11.27,
      "decode": 305.9,
      "prompt": 63966,
      "side": false,
      "error": false
     },
     {
      "t": 11.32,
      "decode": 292.7,
      "prompt": 67031,
      "side": false,
      "error": false
     },
     {
      "t": 11.36,
      "decode": 302.0,
      "prompt": 73,
      "side": true,
      "error": false
     },
     {
      "t": 11.37,
      "decode": 278.3,
      "prompt": 71693,
      "side": false,
      "error": false
     },
     {
      "t": 11.51,
      "decode": 293.6,
      "prompt": 74218,
      "side": false,
      "error": false
     },
     {
      "t": 11.55,
      "decode": 286.7,
      "prompt": 79768,
      "side": false,
      "error": false
     },
     {
      "t": 11.6,
      "decode": 282.8,
      "prompt": 82597,
      "side": false,
      "error": false
     },
     {
      "t": 11.65,
      "decode": 304.4,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 11.67,
      "decode": 264.3,
      "prompt": 88935,
      "side": false,
      "error": false
     },
     {
      "t": 11.84,
      "decode": 283.3,
      "prompt": 91328,
      "side": false,
      "error": false
     },
     {
      "t": 11.88,
      "decode": 316.7,
      "prompt": 95303,
      "side": false,
      "error": false
     },
     {
      "t": 11.91,
      "decode": 278.4,
      "prompt": 97665,
      "side": false,
      "error": false
     },
     {
      "t": 11.95,
      "decode": 369.0,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 11.97,
      "decode": 285.1,
      "prompt": 100332,
      "side": false,
      "error": false
     },
     {
      "t": 12.15,
      "decode": 331.3,
      "prompt": 103095,
      "side": false,
      "error": false
     },
     {
      "t": 12.19,
      "decode": 284.3,
      "prompt": 106208,
      "side": false,
      "error": false
     },
     {
      "t": 12.22,
      "decode": 313.5,
      "prompt": 108310,
      "side": false,
      "error": false
     },
     {
      "t": 12.27,
      "decode": 437.1,
      "prompt": 113741,
      "side": false,
      "error": false
     },
     {
      "t": 12.31,
      "decode": 344.9,
      "prompt": 84,
      "side": true,
      "error": false
     },
     {
      "t": 12.32,
      "decode": 272.8,
      "prompt": 119428,
      "side": false,
      "error": false
     },
     {
      "t": 12.55,
      "decode": 351.2,
      "prompt": 124918,
      "side": false,
      "error": false
     },
     {
      "t": 12.59,
      "decode": 282.5,
      "prompt": 4840,
      "side": false,
      "error": false
     },
     {
      "t": 12.64,
      "decode": 271.9,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 12.65,
      "decode": 321.1,
      "prompt": 9691,
      "side": false,
      "error": false
     },
     {
      "t": 12.7,
      "decode": 267.6,
      "prompt": 14565,
      "side": false,
      "error": false
     },
     {
      "t": 12.76,
      "decode": 270.3,
      "prompt": 19184,
      "side": false,
      "error": false
     },
     {
      "t": 12.8,
      "decode": 313.6,
      "prompt": 22853,
      "side": false,
      "error": false
     },
     {
      "t": 12.83,
      "decode": 314.6,
      "prompt": 27405,
      "side": false,
      "error": false
     },
     {
      "t": 12.87,
      "decode": 311.7,
      "prompt": 73,
      "side": true,
      "error": false
     },
     {
      "t": 12.89,
      "decode": 312.6,
      "prompt": 31650,
      "side": false,
      "error": false
     },
     {
      "t": 12.96,
      "decode": 318.2,
      "prompt": 38555,
      "side": false,
      "error": false
     },
     {
      "t": 13.0,
      "decode": 269.2,
      "prompt": 45492,
      "side": false,
      "error": false
     },
     {
      "t": 13.04,
      "decode": 300.3,
      "prompt": 82,
      "side": true,
      "error": false
     },
     {
      "t": 13.05,
      "decode": 268.2,
      "prompt": 51582,
      "side": false,
      "error": false
     },
     {
      "t": 13.16,
      "decode": 319.5,
      "prompt": 57287,
      "side": false,
      "error": false
     },
     {
      "t": 13.19,
      "decode": 310.6,
      "prompt": 60771,
      "side": false,
      "error": false
     },
     {
      "t": 13.22,
      "decode": 311.6,
      "prompt": 65218,
      "side": false,
      "error": false
     },
     {
      "t": 13.27,
      "decode": 256.1,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 13.29,
      "decode": 345.3,
      "prompt": 71188,
      "side": false,
      "error": false
     },
     {
      "t": 13.43,
      "decode": 269.1,
      "prompt": 75336,
      "side": false,
      "error": false
     },
     {
      "t": 13.46,
      "decode": 300.7,
      "prompt": 80639,
      "side": false,
      "error": false
     },
     {
      "t": 13.5,
      "decode": 270.4,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 13.5,
      "decode": 319.3,
      "prompt": 85296,
      "side": false,
      "error": false
     },
     {
      "t": 13.67,
      "decode": 265.5,
      "prompt": 88800,
      "side": false,
      "error": false
     },
     {
      "t": 13.72,
      "decode": 290.3,
      "prompt": 91964,
      "side": false,
      "error": false
     },
     {
      "t": 13.74,
      "decode": 263.8,
      "prompt": 96235,
      "side": false,
      "error": false
     },
     {
      "t": 13.77,
      "decode": 329.4,
      "prompt": 102575,
      "side": false,
      "error": false
     },
     {
      "t": 13.82,
      "decode": 353.2,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 13.83,
      "decode": 268.7,
      "prompt": 107629,
      "side": false,
      "error": false
     },
     {
      "t": 14.04,
      "decode": 241.3,
      "prompt": 112932,
      "side": false,
      "error": false
     },
     {
      "t": 14.09,
      "decode": 271.9,
      "prompt": 116214,
      "side": false,
      "error": false
     },
     {
      "t": 14.14,
      "decode": 273.3,
      "prompt": 120887,
      "side": false,
      "error": false
     },
     {
      "t": 14.17,
      "decode": 318.6,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 14.19,
      "decode": 289.6,
      "prompt": 124233,
      "side": false,
      "error": false
     },
     {
      "t": 14.43,
      "decode": 269.3,
      "prompt": 6613,
      "side": false,
      "error": false
     },
     {
      "t": 14.46,
      "decode": 264.3,
      "prompt": 12790,
      "side": false,
      "error": false
     },
     {
      "t": 14.52,
      "decode": 283.6,
      "prompt": 18475,
      "side": false,
      "error": false
     },
     {
      "t": 14.57,
      "decode": 314.9,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 14.58,
      "decode": 266.3,
      "prompt": 22593,
      "side": false,
      "error": false
     },
     {
      "t": 14.64,
      "decode": 257.3,
      "prompt": 28874,
      "side": false,
      "error": false
     },
     {
      "t": 14.7,
      "decode": 249.5,
      "prompt": 33404,
      "side": false,
      "error": false
     },
     {
      "t": 14.75,
      "decode": 292.3,
      "prompt": 37885,
      "side": false,
      "error": false
     },
     {
      "t": 14.8,
      "decode": 266.9,
      "prompt": 40556,
      "side": false,
      "error": false
     },
     {
      "t": 14.84,
      "decode": 281.2,
      "prompt": 70,
      "side": true,
      "error": false
     },
     {
      "t": 14.86,
      "decode": 251.4,
      "prompt": 45681,
      "side": false,
      "error": false
     },
     {
      "t": 14.95,
      "decode": 278.3,
      "prompt": 51622,
      "side": false,
      "error": false
     },
     {
      "t": 15.01,
      "decode": 304.6,
      "prompt": 58346,
      "side": false,
      "error": false
     },
     {
      "t": 15.05,
      "decode": 278.6,
      "prompt": 65146,
      "side": false,
      "error": false
     },
     {
      "t": 15.09,
      "decode": 281.8,
      "prompt": 69873,
      "side": false,
      "error": false
     },
     {
      "t": 15.14,
      "decode": 263.5,
      "prompt": 84,
      "side": true,
      "error": false
     },
     {
      "t": 15.16,
      "decode": 362.0,
      "prompt": 73050,
      "side": false,
      "error": false
     },
     {
      "t": 15.31,
      "decode": 298.9,
      "prompt": 77058,
      "side": false,
      "error": false
     },
     {
      "t": 15.36,
      "decode": 289.1,
      "prompt": 79571,
      "side": false,
      "error": false
     },
     {
      "t": 15.4,
      "decode": 244.2,
      "prompt": 85699,
      "side": false,
      "error": false
     },
     {
      "t": 15.46,
      "decode": 267.9,
      "prompt": 90666,
      "side": false,
      "error": false
     },
     {
      "t": 15.5,
      "decode": 327.5,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 15.52,
      "decode": 306.4,
      "prompt": 94220,
      "side": false,
      "error": false
     },
     {
      "t": 15.71,
      "decode": 340.7,
      "prompt": 98406,
      "side": false,
      "error": false
     },
     {
      "t": 15.74,
      "decode": 251.1,
      "prompt": 104061,
      "side": false,
      "error": false
     },
     {
      "t": 15.78,
      "decode": 245.1,
      "prompt": 106872,
      "side": false,
      "error": false
     },
     {
      "t": 15.81,
      "decode": 266.0,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 15.83,
      "decode": 263.9,
      "prompt": 110687,
      "side": false,
      "error": false
     },
     {
      "t": 16.04,
      "decode": 275.9,
      "prompt": 116851,
      "side": false,
      "error": false
     },
     {
      "t": 16.1,
      "decode": 290.0,
      "prompt": 121226,
      "side": false,
      "error": false
     },
     {
      "t": 16.14,
      "decode": 304.5,
      "prompt": 123982,
      "side": false,
      "error": false
     },
     {
      "t": 16.17,
      "decode": 296.1,
      "prompt": 3858,
      "side": false,
      "error": false
     },
     {
      "t": 16.22,
      "decode": 302.1,
      "prompt": 68,
      "side": true,
      "error": false
     },
     {
      "t": 16.24,
      "decode": 303.6,
      "prompt": 6265,
      "side": false,
      "error": false
     },
     {
      "t": 16.27,
      "decode": 249.9,
      "prompt": 10759,
      "side": false,
      "error": false
     },
     {
      "t": 16.31,
      "decode": 299.9,
      "prompt": 16726,
      "side": false,
      "error": false
     },
     {
      "t": 16.36,
      "decode": 284.6,
      "prompt": 20098,
      "side": false,
      "error": false
     },
     {
      "t": 16.39,
      "decode": 274.6,
      "prompt": 23124,
      "side": false,
      "error": false
     },
     {
      "t": 16.44,
      "decode": 272.1,
      "prompt": 67,
      "side": true,
      "error": false
     },
     {
      "t": 16.45,
      "decode": 315.1,
      "prompt": 28248,
      "side": false,
      "error": false
     },
     {
      "t": 16.53,
      "decode": 315.4,
      "prompt": 34257,
      "side": false,
      "error": false
     },
     {
      "t": 16.58,
      "decode": 285.8,
      "prompt": 38249,
      "side": false,
      "error": false
     },
     {
      "t": 16.61,
      "decode": 299.8,
      "prompt": 44831,
      "side": false,
      "error": false
     },
     {
      "t": 16.66,
      "decode": 304.2,
      "prompt": 49109,
      "side": false,
      "error": false
     },
     {
      "t": 16.7,
      "decode": 247.7,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 16.72,
      "decode": 293.7,
      "prompt": 51950,
      "side": false,
      "error": false
     },
     {
      "t": 16.83,
      "decode": 310.5,
      "prompt": 56493,
      "side": false,
      "error": false
     },
     {
      "t": 16.87,
      "decode": 283.9,
      "prompt": 61051,
      "side": false,
      "error": false
     },
     {
      "t": 16.91,
      "decode": 282.0,
      "prompt": 65948,
      "side": false,
      "error": false
     },
     {
      "t": 16.97,
      "decode": 301.3,
      "prompt": 70291,
      "side": false,
      "error": false
     },
     {
      "t": 17.0,
      "decode": 285.7,
      "prompt": 70,
      "side": true,
      "error": false
     },
     {
      "t": 17.02,
      "decode": 281.9,
      "prompt": 76225,
      "side": false,
      "error": false
     },
     {
      "t": 17.16,
      "decode": 336.4,
      "prompt": 80109,
      "side": false,
      "error": false
     },
     {
      "t": 17.21,
      "decode": 303.0,
      "prompt": 83106,
      "side": false,
      "error": false
     },
     {
      "t": 17.24,
      "decode": 304.2,
      "prompt": 88626,
      "side": false,
      "error": false
     },
     {
      "t": 17.29,
      "decode": 337.7,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 17.31,
      "decode": 295.1,
      "prompt": 94674,
      "side": false,
      "error": false
     },
     {
      "t": 17.48,
      "decode": 295.4,
      "prompt": 99703,
      "side": false,
      "error": false
     },
     {
      "t": 17.53,
      "decode": 346.5,
      "prompt": 102093,
      "side": false,
      "error": false
     },
     {
      "t": 17.57,
      "decode": 338.5,
      "prompt": 105546,
      "side": false,
      "error": false
     },
     {
      "t": 17.61,
      "decode": 395.6,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 17.63,
      "decode": 296.9,
      "prompt": 111453,
      "side": false,
      "error": false
     },
     {
      "t": 17.85,
      "decode": 302.3,
      "prompt": 117538,
      "side": false,
      "error": false
     },
     {
      "t": 17.89,
      "decode": 267.2,
      "prompt": 120934,
      "side": false,
      "error": false
     },
     {
      "t": 17.94,
      "decode": 310.1,
      "prompt": 125258,
      "side": false,
      "error": false
     },
     {
      "t": 17.99,
      "decode": 294.3,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 18.0,
      "decode": 275.9,
      "prompt": 2634,
      "side": false,
      "error": false
     },
     {
      "t": 18.04,
      "decode": 309.4,
      "prompt": 6960,
      "side": false,
      "error": false
     },
     {
      "t": 18.09,
      "decode": 282.2,
      "prompt": 10433,
      "side": false,
      "error": false
     },
     {
      "t": 18.13,
      "decode": 358.4,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 18.15,
      "decode": 296.3,
      "prompt": 15586,
      "side": false,
      "error": false
     },
     {
      "t": 18.2,
      "decode": 263.2,
      "prompt": 20133,
      "side": false,
      "error": false
     },
     {
      "t": 18.25,
      "decode": 286.3,
      "prompt": 24378,
      "side": false,
      "error": false
     },
     {
      "t": 18.28,
      "decode": 279.7,
      "prompt": 27897,
      "side": false,
      "error": false
     },
     {
      "t": 18.31,
      "decode": 384.7,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 18.33,
      "decode": 297.7,
      "prompt": 31471,
      "side": false,
      "error": false
     },
     {
      "t": 18.4,
      "decode": 297.8,
      "prompt": 35274,
      "side": false,
      "error": false
     },
     {
      "t": 18.44,
      "decode": 271.1,
      "prompt": 38738,
      "side": false,
      "error": false
     },
     {
      "t": 18.48,
      "decode": 347.2,
      "prompt": 78,
      "side": true,
      "error": false
     },
     {
      "t": 18.49,
      "decode": 309.7,
      "prompt": 43764,
      "side": false,
      "error": false
     },
     {
      "t": 18.6,
      "decode": 311.0,
      "prompt": 49380,
      "side": false,
      "error": false
     },
     {
      "t": 18.65,
      "decode": 286.4,
      "prompt": 53361,
      "side": false,
      "error": false
     },
     {
      "t": 18.69,
      "decode": 268.5,
      "prompt": 65,
      "side": true,
      "error": false
     },
     {
      "t": 18.71,
      "decode": 250.8,
      "prompt": 56535,
      "side": false,
      "error": false
     },
     {
      "t": 18.82,
      "decode": 300.5,
      "prompt": 62348,
      "side": false,
      "error": false
     },
     {
      "t": 18.87,
      "decode": 266.8,
      "prompt": 67326,
      "side": false,
      "error": false
     },
     {
      "t": 18.9,
      "decode": 328.7,
      "prompt": 70575,
      "side": false,
      "error": false
     },
     {
      "t": 18.95,
      "decode": 369.9,
      "prompt": 73,
      "side": true,
      "error": false
     },
     {
      "t": 18.96,
      "decode": 302.1,
      "prompt": 73279,
      "side": false,
      "error": false
     },
     {
      "t": 19.12,
      "decode": 301.2,
      "prompt": 79110,
      "side": false,
      "error": false
     },
     {
      "t": 19.16,
      "decode": 268.9,
      "prompt": 84891,
      "side": false,
      "error": false
     },
     {
      "t": 19.2,
      "decode": 316.1,
      "prompt": 85731,
      "side": false,
      "error": false
     },
     {
      "t": 19.23,
      "decode": 303.8,
      "prompt": 89992,
      "side": false,
      "error": false
     },
     {
      "t": 19.28,
      "decode": 300.2,
      "prompt": 69,
      "side": true,
      "error": false
     },
     {
      "t": 19.3,
      "decode": 301.5,
      "prompt": 94346,
      "side": false,
      "error": false
     },
     {
      "t": 19.49,
      "decode": 312.8,
      "prompt": 99762,
      "side": false,
      "error": false
     },
     {
      "t": 19.53,
      "decode": 312.3,
      "prompt": 105288,
      "side": false,
      "error": false
     },
     {
      "t": 19.58,
      "decode": 284.9,
      "prompt": 107992,
      "side": false,
      "error": false
     },
     {
      "t": 19.62,
      "decode": 301.4,
      "prompt": 110631,
      "side": false,
      "error": false
     },
     {
      "t": 19.65,
      "decode": 360.8,
      "prompt": 91,
      "side": true,
      "error": false
     },
     {
      "t": 19.67,
      "decode": 290.9,
      "prompt": 112924,
      "side": false,
      "error": false
     },
     {
      "t": 19.87,
      "decode": 338.3,
      "prompt": 116385,
      "side": false,
      "error": false
     },
     {
      "t": 19.9,
      "decode": 344.6,
      "prompt": 120938,
      "side": false,
      "error": false
     },
     {
      "t": 19.94,
      "decode": 309.1,
      "prompt": 5472,
      "side": false,
      "error": false
     },
     {
      "t": 19.99,
      "decode": 270.3,
      "prompt": 9484,
      "side": false,
      "error": false
     }
    ],
    "gpuSeries": [
     {
      "t": 0.0,
      "gpus": [
       {
        "i": 0,
        "temp": 69,
        "power": 416.0
       }
      ]
     },
     {
      "t": 0.14,
      "gpus": [
       {
        "i": 0,
        "temp": 67,
        "power": 427.0
       }
      ]
     },
     {
      "t": 0.27,
      "gpus": [
       {
        "i": 0,
        "temp": 70,
        "power": 410.0
       }
      ]
     },
     {
      "t": 0.4,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 545.0
       }
      ]
     },
     {
      "t": 0.54,
      "gpus": [
       {
        "i": 0,
        "temp": 73,
        "power": 466.0
       }
      ]
     },
     {
      "t": 0.67,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 518.0
       }
      ]
     },
     {
      "t": 0.8,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 439.0
       }
      ]
     },
     {
      "t": 0.94,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 453.0
       }
      ]
     },
     {
      "t": 1.07,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 588.0
       }
      ]
     },
     {
      "t": 1.2,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 456.0
       }
      ]
     },
     {
      "t": 1.34,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 581.0
       }
      ]
     },
     {
      "t": 1.47,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 466.0
       }
      ]
     },
     {
      "t": 1.6,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 583.0
       }
      ]
     },
     {
      "t": 1.74,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 587.0
       }
      ]
     },
     {
      "t": 1.87,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 464.0
       }
      ]
     },
     {
      "t": 2.0,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 591.0
       }
      ]
     },
     {
      "t": 2.14,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 588.0
       }
      ]
     },
     {
      "t": 2.27,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 481.0
       }
      ]
     },
     {
      "t": 2.4,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 591.0
       }
      ]
     },
     {
      "t": 2.54,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 455.0
       }
      ]
     },
     {
      "t": 2.67,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 418.0
       }
      ]
     },
     {
      "t": 2.8,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 577.0
       }
      ]
     },
     {
      "t": 2.94,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 379.0
       }
      ]
     },
     {
      "t": 3.07,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 584.0
       }
      ]
     },
     {
      "t": 3.2,
      "gpus": [
       {
        "i": 0,
        "temp": 75,
        "power": 506.0
       }
      ]
     },
     {
      "t": 3.34,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 588.0
       }
      ]
     },
     {
      "t": 3.47,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 489.0
       }
      ]
     },
     {
      "t": 3.6,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 580.0
       }
      ]
     },
     {
      "t": 3.74,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 340.0
       }
      ]
     },
     {
      "t": 3.87,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 452.0
       }
      ]
     },
     {
      "t": 4.0,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 590.0
       }
      ]
     },
     {
      "t": 4.14,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 457.0
       }
      ]
     },
     {
      "t": 4.27,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 591.0
       }
      ]
     },
     {
      "t": 4.4,
      "gpus": [
       {
        "i": 0,
        "temp": 85,
        "power": 588.0
       }
      ]
     },
     {
      "t": 4.54,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 437.0
       }
      ]
     },
     {
      "t": 4.67,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 462.0
       }
      ]
     },
     {
      "t": 4.8,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 475.0
       }
      ]
     },
     {
      "t": 4.94,
      "gpus": [
       {
        "i": 0,
        "temp": 74,
        "power": 467.0
       }
      ]
     },
     {
      "t": 5.07,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 379.0
       }
      ]
     },
     {
      "t": 5.2,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 422.0
       }
      ]
     },
     {
      "t": 5.34,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 587.0
       }
      ]
     },
     {
      "t": 5.47,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 474.0
       }
      ]
     },
     {
      "t": 5.6,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 582.0
       }
      ]
     },
     {
      "t": 5.74,
      "gpus": [
       {
        "i": 0,
        "temp": 76,
        "power": 453.0
       }
      ]
     },
     {
      "t": 5.87,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 477.0
       }
      ]
     },
     {
      "t": 6.0,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 587.0
       }
      ]
     },
     {
      "t": 6.14,
      "gpus": [
       {
        "i": 0,
        "temp": 77,
        "power": 509.0
       }
      ]
     },
     {
      "t": 6.27,
      "gpus": [
       {
        "i": 0,
        "temp": 80,
        "power": 452.0
       }
      ]
     },
     {
      "t": 6.4,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 467.0
       }
      ]
     },
     {
      "t": 6.54,
      "gpus": [
       {
        "i": 0,
        "temp": 79,
        "power": 440.0
       }
      ]
     },
     {
      "t": 6.67,
      "gpus": [
       {
        "i": 0,
        "temp": 78,
        "power": 433.0
       }
      ]
     },
     {
      "t": 6.8,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 465.0
       }
      ]
     },
     {
      "t": 6.94,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 524.0
       }
      ]
     },
     {
      "t": 7.07,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 582.0
       }
      ]
     },
     {
      "t": 7.2,
      "gpus": [
       {
        "i": 0,
        "temp": 81,
        "power": 448.0
       }
      ]
     },
     {
      "t": 7.34,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 585.0
       }
      ]
     },
     {
      "t": 7.47,
      "gpus": [
       {
        "i": 0,
        "temp": 85,
        "power": 423.0
       }
      ]
     },
     {
      "t": 7.6,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 486.0
       }
      ]
     },
     {
      "t": 7.74,
      "gpus": [
       {
        "i": 0,
        "temp": 92,
        "power": 588.0
       }
      ]
     },
     {
      "t": 7.87,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 423.0
       }
      ]
     },
     {
      "t": 8.0,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 449.0
       }
      ]
     },
     {
      "t": 8.14,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 585.0
       }
      ]
     },
     {
      "t": 8.27,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 447.0
       }
      ]
     },
     {
      "t": 8.4,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 453.0
       }
      ]
     },
     {
      "t": 8.54,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 470.0
       }
      ]
     },
     {
      "t": 8.67,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 577.0
       }
      ]
     },
     {
      "t": 8.8,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 506.0
       }
      ]
     },
     {
      "t": 8.94,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 470.0
       }
      ]
     },
     {
      "t": 9.07,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 445.0
       }
      ]
     },
     {
      "t": 9.2,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 488.0
       }
      ]
     },
     {
      "t": 9.34,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 493.0
       }
      ]
     },
     {
      "t": 9.47,
      "gpus": [
       {
        "i": 0,
        "temp": 92,
        "power": 587.0
       }
      ]
     },
     {
      "t": 9.6,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 512.0
       }
      ]
     },
     {
      "t": 9.74,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 591.0
       }
      ]
     },
     {
      "t": 9.87,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 533.0
       }
      ]
     },
     {
      "t": 10.0,
      "gpus": [
       {
        "i": 0,
        "temp": 93,
        "power": 587.0
       }
      ]
     },
     {
      "t": 10.14,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 465.0
       }
      ]
     },
     {
      "t": 10.27,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 586.0
       }
      ]
     },
     {
      "t": 10.4,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 587.0
       }
      ]
     },
     {
      "t": 10.54,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 497.0
       }
      ]
     },
     {
      "t": 10.67,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 589.0
       }
      ]
     },
     {
      "t": 10.8,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 497.0
       }
      ]
     },
     {
      "t": 10.94,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 405.0
       }
      ]
     },
     {
      "t": 11.07,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 450.0
       }
      ]
     },
     {
      "t": 11.2,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 478.0
       }
      ]
     },
     {
      "t": 11.34,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 486.0
       }
      ]
     },
     {
      "t": 11.47,
      "gpus": [
       {
        "i": 0,
        "temp": 93,
        "power": 591.0
       }
      ]
     },
     {
      "t": 11.6,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 483.0
       }
      ]
     },
     {
      "t": 11.74,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 589.0
       }
      ]
     },
     {
      "t": 11.87,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 450.0
       }
      ]
     },
     {
      "t": 12.0,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 587.0
       }
      ]
     },
     {
      "t": 12.14,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 569.0
       }
      ]
     },
     {
      "t": 12.27,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 506.0
       }
      ]
     },
     {
      "t": 12.4,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 582.0
       }
      ]
     },
     {
      "t": 12.54,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 445.0
       }
      ]
     },
     {
      "t": 12.67,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 526.0
       }
      ]
     },
     {
      "t": 12.8,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 495.0
       }
      ]
     },
     {
      "t": 12.94,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 588.0
       }
      ]
     },
     {
      "t": 13.07,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 524.0
       }
      ]
     },
     {
      "t": 13.2,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 471.0
       }
      ]
     },
     {
      "t": 13.34,
      "gpus": [
       {
        "i": 0,
        "temp": 92,
        "power": 589.0
       }
      ]
     },
     {
      "t": 13.47,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 493.0
       }
      ]
     },
     {
      "t": 13.6,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 588.0
       }
      ]
     },
     {
      "t": 13.74,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 471.0
       }
      ]
     },
     {
      "t": 13.87,
      "gpus": [
       {
        "i": 0,
        "temp": 93,
        "power": 584.0
       }
      ]
     },
     {
      "t": 14.0,
      "gpus": [
       {
        "i": 0,
        "temp": 92,
        "power": 583.0
       }
      ]
     },
     {
      "t": 14.14,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 472.0
       }
      ]
     },
     {
      "t": 14.27,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 586.0
       }
      ]
     },
     {
      "t": 14.4,
      "gpus": [
       {
        "i": 0,
        "temp": 85,
        "power": 563.0
       }
      ]
     },
     {
      "t": 14.54,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 471.0
       }
      ]
     },
     {
      "t": 14.67,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 504.0
       }
      ]
     },
     {
      "t": 14.8,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 512.0
       }
      ]
     },
     {
      "t": 14.94,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 560.0
       }
      ]
     },
     {
      "t": 15.07,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 504.0
       }
      ]
     },
     {
      "t": 15.2,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 588.0
       }
      ]
     },
     {
      "t": 15.34,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 463.0
       }
      ]
     },
     {
      "t": 15.47,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 488.0
       }
      ]
     },
     {
      "t": 15.6,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 586.0
       }
      ]
     },
     {
      "t": 15.74,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 445.0
       }
      ]
     },
     {
      "t": 15.87,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 589.0
       }
      ]
     },
     {
      "t": 16.0,
      "gpus": [
       {
        "i": 0,
        "temp": 93,
        "power": 583.0
       }
      ]
     },
     {
      "t": 16.14,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 490.0
       }
      ]
     },
     {
      "t": 16.27,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 521.0
       }
      ]
     },
     {
      "t": 16.4,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 465.0
       }
      ]
     },
     {
      "t": 16.54,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 511.0
       }
      ]
     },
     {
      "t": 16.67,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 472.0
       }
      ]
     },
     {
      "t": 16.8,
      "gpus": [
       {
        "i": 0,
        "temp": 92,
        "power": 589.0
       }
      ]
     },
     {
      "t": 16.94,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 480.0
       }
      ]
     },
     {
      "t": 17.07,
      "gpus": [
       {
        "i": 0,
        "temp": 93,
        "power": 589.0
       }
      ]
     },
     {
      "t": 17.2,
      "gpus": [
       {
        "i": 0,
        "temp": 85,
        "power": 524.0
       }
      ]
     },
     {
      "t": 17.34,
      "gpus": [
       {
        "i": 0,
        "temp": 92,
        "power": 590.0
       }
      ]
     },
     {
      "t": 17.47,
      "gpus": [
       {
        "i": 0,
        "temp": 84,
        "power": 478.0
       }
      ]
     },
     {
      "t": 17.6,
      "gpus": [
       {
        "i": 0,
        "temp": 90,
        "power": 520.0
       }
      ]
     },
     {
      "t": 17.74,
      "gpus": [
       {
        "i": 0,
        "temp": 91,
        "power": 586.0
       }
      ]
     },
     {
      "t": 17.87,
      "gpus": [
       {
        "i": 0,
        "temp": 89,
        "power": 464.0
       }
      ]
     },
     {
      "t": 18.0,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 524.0
       }
      ]
     },
     {
      "t": 18.13,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 522.0
       }
      ]
     },
     {
      "t": 18.27,
      "gpus": [
       {
        "i": 0,
        "temp": 84,
        "power": 467.0
       }
      ]
     },
     {
      "t": 18.4,
      "gpus": [
       {
        "i": 0,
        "temp": 84,
        "power": 402.0
       }
      ]
     },
     {
      "t": 18.54,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 587.0
       }
      ]
     },
     {
      "t": 18.67,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 493.0
       }
      ]
     },
     {
      "t": 18.8,
      "gpus": [
       {
        "i": 0,
        "temp": 87,
        "power": 587.0
       }
      ]
     },
     {
      "t": 18.94,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 478.0
       }
      ]
     },
     {
      "t": 19.07,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 588.0
       }
      ]
     },
     {
      "t": 19.2,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 506.0
       }
      ]
     },
     {
      "t": 19.34,
      "gpus": [
       {
        "i": 0,
        "temp": 86,
        "power": 582.0
       }
      ]
     },
     {
      "t": 19.47,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 426.0
       }
      ]
     },
     {
      "t": 19.6,
      "gpus": [
       {
        "i": 0,
        "temp": 83,
        "power": 456.0
       }
      ]
     },
     {
      "t": 19.74,
      "gpus": [
       {
        "i": 0,
        "temp": 88,
        "power": 588.0
       }
      ]
     },
     {
      "t": 19.87,
      "gpus": [
       {
        "i": 0,
        "temp": 85,
        "power": 381.0
       }
      ]
     },
     {
      "t": 20.0,
      "gpus": [
       {
        "i": 0,
        "temp": 82,
        "power": 489.0
       }
      ]
     }
    ]
   },
   "cloudTaskTime": null,
   "rows": 250,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "flashnext-q4-strata",
   "name": "Qwen3.8-Flash-Next",
   "short": "Flash-Next Q4 Strata",
   "variant": "Q4 · Strata engine",
   "vendor": "qwen",
   "params": "125B-A6B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": "flashnext-q4-1gpu-medium",
   "maxEffort": false,
   "speedOnly": true,
   "status": "done",
   "notes": "Speed only: the same GGUF on the Strata engine with DFlash2 drafting (its MTP drafter wasn't installed). A 12-task check passed: tool calling 6/6, TS coding 6/6.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": {
    "decode": 206.3,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": null,
    "ttft": null,
    "firstOutput": null,
    "taskTime": null,
    "prefill": {
     "8k": 5268.0,
     "32k": 8210.0,
     "64k": 8416.0,
     "117k": 8349.0
    },
    "ttftAt": {
     "8k": 1.4,
     "32k": 3.8,
     "64k": 7.1,
     "117k": 12.9
    },
    "decodeAt": {
     "8k": 174.0,
     "32k": 212.0,
     "64k": 212.0,
     "117k": 218.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 206.3,
     "off": null,
     "acceptance": 53.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "flashnext-q5-2gpu-medium",
   "name": "Qwen3.8-Flash-Next",
   "short": "Flash-Next Q5",
   "variant": "Q5 · both GPUs",
   "vendor": "qwen",
   "params": "125B-A6B",
   "quant": "UD-Q5_K_XL",
   "placement": "2gpu",
   "where": "PRO 6000 + 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "medium",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Higher-precision weights split across both cards; scored on 1 run.",
   "vramGiB": [
    88.5,
    20.3
   ],
   "ramGiB": 2.9,
   "scores": {
    "textCore": 96.7,
    "textCoreCI": [
     92.1,
     100.0
    ],
    "allSuites": 97.0,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 90.0,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 0.9,
    "zh_intent": 9.2,
    "finance_extract": 6.6,
    "ts_coding": 42.1,
    "reasoning": 32.1,
    "vision": 1.4,
    "browser_agent": 4.2,
    "agent_e2e": 9.9,
    "repo_qa": 1.6
   },
   "agentFixS": 5.7,
   "fullSuites": {
    "score": 97.0,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.0,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 135.0,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 158.7,
    "ttft": 0.39,
    "firstOutput": 1.6,
    "taskTime": 6.0,
    "prefill": {
     "8k": 4499.0,
     "32k": 5007.0,
     "64k": 5009.0,
     "117k": 4687.0
    },
    "ttftAt": {
     "8k": 2.0,
     "32k": 6.8,
     "64k": 13.5,
     "117k": 26.5
    },
    "decodeAt": {
     "8k": 130.0,
     "32k": 79.0,
     "64k": 96.0,
     "117k": 66.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 135.0,
     "off": 80.5,
     "acceptance": 58.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 80,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "glm47flash-5090",
   "name": "GLM-4.7-Flash",
   "short": "GLM-4.7-Flash",
   "variant": "Q5",
   "vendor": "zai",
   "params": "30B-A3B",
   "quant": "UD-Q5_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Fast but weak at coding on these tasks.",
   "vramGiB": [
    null,
    22.9
   ],
   "ramGiB": 0.9,
   "scores": {
    "textCore": 62.4,
    "textCoreCI": [
     54.0,
     70.9
    ],
    "allSuites": 62.4,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 74.2,
     "finance_extract": 83.3,
     "ts_coding": 0.0,
     "reasoning": 33.3,
     "vision": null,
     "browser_agent": 100.0,
     "agent_e2e": 66.7,
     "repo_qa": 41.7
    },
    "repo_replay": 44.4,
    "debug": 40.0,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 1.0,
    "zh_intent": 13.9,
    "finance_extract": 14.7,
    "ts_coding": 42.5,
    "reasoning": 80.1,
    "vision": null,
    "browser_agent": 4.6,
    "agent_e2e": 18.4,
    "repo_qa": 3.5
   },
   "agentFixS": 9.3,
   "fullSuites": {
    "score": 62.4,
    "tasks": 53,
    "rows": 53,
    "suites": {
     "tool_calling": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 74.2,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 0.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 33.3,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 41.7,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 44.4,
     "runs": 9,
     "tasks": 9,
     "meanScore": 0.44,
     "medianWallS": 61.0,
     "medianTimeToCorrectS": 29.0,
     "medianSteps": 40.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 35.2
    },
    "debug": {
     "rate": 40.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 0.4,
     "medianWallS": 76.0,
     "medianTimeToFixS": 63.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 10.0,
     "medianSteps": 40.0
    }
   },
   "speed": {
    "decode": 211.4,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": 164.9,
    "ttft": 0.1,
    "firstOutput": 7.8,
    "taskTime": 11.2,
    "prefill": {
     "8k": 8920.0,
     "32k": 4202.0,
     "58k": 2610.0
    },
    "ttftAt": {
     "8k": 1.0,
     "32k": 8.0,
     "58k": 23.4
    },
    "decodeAt": {
     "8k": 175.0,
     "32k": 123.0,
     "58k": 94.0
    },
    "ctx": 65536,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 87,
   "coreTasks": 53,
   "coreRows": 53
  },
  {
   "id": "glm53-iq1s-hybrid",
   "name": "GLM-5.3",
   "short": "GLM-5.3 IQ1",
   "variant": "IQ1_S · GPUs + RAM",
   "vendor": "zai",
   "params": "753B-A40B",
   "quant": "UD-IQ1_S",
   "placement": "hybrid",
   "where": "2 GPUs + RAM",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "All experts at ~1.5 bits: 217 GB of weights across both GPUs and RAM.",
   "vramGiB": [
    89.2,
    24.6
   ],
   "ramGiB": 17.0,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": {
    "decode": 3.0,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": null,
    "ttft": null,
    "firstOutput": null,
    "taskTime": null,
    "prefill": null,
    "ttftAt": null,
    "decodeAt": null,
    "ctx": 32768,
    "mtp": {
     "on": 3.0,
     "off": null,
     "acceptance": 59.0,
     "draft": 2
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "glm53flash-q2-2gpu",
   "name": "GLM-5.3-Flash",
   "short": "GLM-5.3-Flash Q2",
   "variant": "Q2 · both GPUs",
   "vendor": "zai",
   "params": "321B-A18B",
   "quant": "UD-Q2_K_XL",
   "placement": "2gpu",
   "where": "PRO 6000 + 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "high",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Best Chinese-intent score; built-in MTP layer (draft 2). Text only on this build.",
   "vramGiB": [
    83.9,
    25.3
   ],
   "ramGiB": 2.2,
   "scores": {
    "textCore": 94.0,
    "textCoreCI": [
     88.4,
     98.6
    ],
    "allSuites": 94.0,
    "suites": {
     "tool_calling": 88.9,
     "zh_intent": 99.1,
     "finance_extract": 97.2,
     "ts_coding": 83.3,
     "reasoning": 83.3,
     "vision": null,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 0.8,
    "zh_intent": 7.3,
    "finance_extract": 4.1,
    "ts_coding": 34.3,
    "reasoning": 8.9,
    "vision": null,
    "browser_agent": 5.6,
    "agent_e2e": 15.3,
    "repo_qa": 1.9
   },
   "agentFixS": 9.8,
   "fullSuites": {
    "score": 94.0,
    "tasks": 59,
    "rows": 177,
    "suites": {
     "tool_calling": {
      "score": 88.9,
      "tasks": 6,
      "rows": 18
     },
     "zh_intent": {
      "score": 99.1,
      "tasks": 6,
      "rows": 18
     },
     "finance_extract": {
      "score": 97.2,
      "tasks": 6,
      "rows": 18
     },
     "ts_coding": {
      "score": 83.3,
      "tasks": 6,
      "rows": 18
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 54
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 114.0,
     "medianTimeToCorrectS": 104.0,
     "medianSteps": 17.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 51.7
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 68.0,
     "medianTimeToFixS": 43.0,
     "reproducedFirst": 80.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 18.0
    }
   },
   "speed": {
    "decode": 95.9,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 102.0,
    "ttft": 0.44,
    "firstOutput": 1.49,
    "taskTime": 5.2,
    "prefill": {
     "8k": 2265.0,
     "32k": 1910.0,
     "64k": 1770.0,
     "117k": 1583.0
    },
    "ttftAt": {
     "8k": 3.7,
     "32k": 17.4,
     "64k": 37.2,
     "117k": 76.9
    },
    "decodeAt": {
     "8k": 87.0,
     "32k": 108.0,
     "64k": 89.0,
     "117k": 94.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 95.9,
     "off": null,
     "acceptance": 58.0,
     "draft": 2
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 241,
   "coreTasks": 53,
   "coreRows": 159
  },
  {
   "id": "glm53slim-hybrid",
   "name": "GLM-5.3",
   "short": "GLM-5.3 SLIM",
   "variant": "SLIM IQ2_M · GPUs + RAM",
   "vendor": "zai",
   "params": "753B-A40B (192/256 experts)",
   "quant": "UD-IQ2_M-E192",
   "placement": "hybrid",
   "where": "2 GPUs + RAM",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "Pruned to 192 of 256 experts: 180 GB of weights across both GPUs and RAM.",
   "vramGiB": [
    89.8,
    28.9
   ],
   "ramGiB": 12.8,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": {
    "decode": 11.7,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": null,
    "ttft": null,
    "firstOutput": null,
    "taskTime": null,
    "prefill": {
     "8k": 282.0,
     "32k": 257.0
    },
    "ttftAt": {
     "8k": 29.2,
     "32k": 141.6
    },
    "decodeAt": {
     "8k": 11.0,
     "32k": 9.0
    },
    "ctx": 65536,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "inkling2mini-5090",
   "name": "Inkling-2-Mini",
   "short": "Inkling-2-Mini",
   "variant": "Q4 (US reference)",
   "vendor": "tml",
   "params": "26B-A3.4B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "US open-weight reference model; no draft model on this llama.cpp build.",
   "vramGiB": [
    null,
    21.0
   ],
   "ramGiB": 1.8,
   "scores": {
    "textCore": 87.4,
    "textCoreCI": [
     80.5,
     94.2
    ],
    "allSuites": 88.8,
    "suites": {
     "tool_calling": 66.7,
     "zh_intent": 82.5,
     "finance_extract": 100.0,
     "ts_coding": 50.0,
     "reasoning": 100.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 66.7,
    "debug": 80.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 1.3,
    "zh_intent": 16.2,
    "finance_extract": 13.4,
    "ts_coding": 126.6,
    "reasoning": 39.0,
    "vision": 1.9,
    "browser_agent": 5.8,
    "agent_e2e": 42.4,
    "repo_qa": 2.4
   },
   "agentFixS": 30.1,
   "fullSuites": {
    "score": 88.8,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 82.5,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 50.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 66.7,
     "runs": 9,
     "tasks": 9,
     "meanScore": 0.67,
     "medianWallS": 196.0,
     "medianTimeToCorrectS": 113.0,
     "medianSteps": 27.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 153.6
    },
    "debug": {
     "rate": 80.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 0.8,
     "medianWallS": 120.0,
     "medianTimeToFixS": 53.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 50.0,
     "medianSteps": 38.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 13.8,
     "maxPromptTokens": 113606,
     "medianSteps": 70.0,
     "regressions": 0,
     "stuckEvents": 1,
     "lateEarlyDecode": 0.9
    }
   },
   "speed": {
    "decode": 128.8,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": 126.5,
    "ttft": 0.31,
    "firstOutput": 3.09,
    "taskTime": 9.0,
    "prefill": {
     "8k": 6918.0,
     "32k": 6621.0,
     "64k": 5703.0,
     "117k": 4538.0
    },
    "ttftAt": {
     "8k": 1.3,
     "32k": 5.2,
     "64k": 12.0,
     "117k": 27.6
    },
    "decodeAt": {
     "8k": 126.0,
     "32k": 117.0,
     "64k": 109.0,
     "117k": 95.0
    },
    "ctx": 131072,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 96,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "ling31flash-hybrid",
   "name": "Ling-3.1-flash",
   "short": "Ling-3.1-flash",
   "variant": "IQ2_M · GPUs + RAM",
   "vendor": "ant",
   "params": "572B-A25B",
   "quant": "AD-IQ2_M",
   "placement": "hybrid",
   "where": "2 GPUs + RAM",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "227 GB of weights across both GPUs and RAM.",
   "vramGiB": [
    89.4,
    28.9
   ],
   "ramGiB": 12.5,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": {
    "decode": 8.8,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": null,
    "ttft": null,
    "firstOutput": null,
    "taskTime": null,
    "prefill": {
     "8k": 37.0
    },
    "ttftAt": {
     "8k": 224.0
    },
    "decodeAt": {
     "8k": 6.0
    },
    "ctx": 65536,
    "mtp": {
     "on": 8.8,
     "off": null,
     "acceptance": 61.0,
     "draft": 2
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "ling32air-6000",
   "name": "Ling-3.2-air",
   "short": "Ling-3.2-air",
   "variant": "Q4",
   "vendor": "ant",
   "params": "124B-A5.5B",
   "quant": "Q4_K_M",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Fast decoder; weak at coding and math here.",
   "vramGiB": [
    78.2,
    null
   ],
   "ramGiB": 1.5,
   "scores": {
    "textCore": 71.3,
    "textCoreCI": [
     62.1,
     80.3
    ],
    "allSuites": 74.5,
    "suites": {
     "tool_calling": 66.7,
     "zh_intent": 86.8,
     "finance_extract": 100.0,
     "ts_coding": 16.7,
     "reasoning": 33.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 83.3,
     "repo_qa": 83.3
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 1.1,
    "zh_intent": 6.1,
    "finance_extract": 3.6,
    "ts_coding": 70.9,
    "reasoning": 111.6,
    "vision": 1.2,
    "browser_agent": 6.9,
    "agent_e2e": 10.9,
    "repo_qa": 1.5
   },
   "agentFixS": 4.7,
   "fullSuites": {
    "score": 74.5,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 86.8,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 16.7,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 33.3,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 83.3,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 180.5,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 217.8,
    "ttft": 0.24,
    "firstOutput": 1.58,
    "taskTime": 4.9,
    "prefill": {
     "8k": 6718.0,
     "32k": 6134.0,
     "58k": 5129.0
    },
    "ttftAt": {
     "8k": 1.3,
     "32k": 5.5,
     "58k": 11.9
    },
    "decodeAt": {
     "8k": 193.0,
     "32k": 182.0,
     "58k": 176.0
    },
    "ctx": 65536,
    "mtp": {
     "on": 180.5,
     "off": null,
     "acceptance": 38.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 74,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "mimo26flash-2gpu",
   "name": "MiMo-V2.6-Flash",
   "short": "MiMo-V2.6-Flash",
   "variant": "2.5 bpw · both GPUs",
   "vendor": "xiaomi",
   "params": "309B-A15B",
   "quant": "BPW2.5",
   "placement": "2gpu",
   "where": "PRO 6000 + 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Separate MTP head (draft 3, 41% acceptance); weak at finance math here.",
   "vramGiB": [
    79.3,
    20.3
   ],
   "ramGiB": 4.0,
   "scores": {
    "textCore": 88.7,
    "textCoreCI": [
     81.9,
     94.8
    ],
    "allSuites": 88.7,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 85.1,
     "finance_extract": 99.1,
     "ts_coding": 83.3,
     "reasoning": 50.0,
     "vision": null,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 91.7
    },
    "repo_replay": 88.9,
    "debug": 100.0,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 1.1,
    "zh_intent": 6.7,
    "finance_extract": 4.1,
    "ts_coding": 97.0,
    "reasoning": 57.7,
    "vision": null,
    "browser_agent": 5.2,
    "agent_e2e": 18.7,
    "repo_qa": 0.9
   },
   "agentFixS": 10.2,
   "fullSuites": {
    "score": 89.0,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 85.1,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 99.1,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 50.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 94.4,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 88.9,
     "runs": 9,
     "tasks": 9,
     "meanScore": 0.89,
     "medianWallS": 170.0,
     "medianTimeToCorrectS": 121.0,
     "medianSteps": 26.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 63.2
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 117.0,
     "medianTimeToFixS": 65.0,
     "reproducedFirst": 90.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 28.0
    }
   },
   "speed": {
    "decode": 125.5,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 134.4,
    "ttft": 0.25,
    "firstOutput": 0.91,
    "taskTime": 4.6,
    "prefill": {
     "8k": 3499.0,
     "32k": 3450.0,
     "64k": 3183.0,
     "117k": 2813.0
    },
    "ttftAt": {
     "8k": 2.4,
     "32k": 9.6,
     "64k": 20.7,
     "117k": 43.3
    },
    "decodeAt": {
     "8k": 120.0,
     "32k": 119.0,
     "64k": 108.0,
     "117k": 90.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 125.5,
     "off": null,
     "acceptance": 41.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 93,
   "coreTasks": 53,
   "coreRows": 53
  },
  {
   "id": "minimax31flash-hybrid",
   "name": "MiniMax-M3.1-Flash",
   "short": "MiniMax-M3.1-Flash",
   "variant": "Q2 · GPUs + RAM",
   "vendor": "minimax",
   "params": "428B-A23B",
   "quant": "UD-Q2_K_XL",
   "placement": "hybrid",
   "where": "2 GPUs + 128 GB RAM",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": "high",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Experts that don't fit in VRAM are memory-mapped from RAM, so it decodes about 22 tok/s. At that speed it ran the first 3 tasks of each core suite (no vision). Long-context QA covers 16K only: on the ~55K-token questions its server ran out of VRAM, even with 6 GiB left free on the PRO 6000.",
   "vramGiB": [
    89.9,
    31.1
   ],
   "ramGiB": 5.7,
   "scores": {
    "textCore": 78.3,
    "textCoreCI": [
     65.0,
     90.8
    ],
    "allSuites": 78.3,
    "suites": {
     "tool_calling": 33.3,
     "zh_intent": 93.3,
     "finance_extract": 100.0,
     "ts_coding": 66.7,
     "reasoning": 66.7,
     "vision": null,
     "browser_agent": 100.0,
     "agent_e2e": 66.7,
     "repo_qa": 100.0
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 7.4,
    "zh_intent": 52.2,
    "finance_extract": 29.1,
    "ts_coding": 263.1,
    "reasoning": 63.4,
    "vision": null,
    "browser_agent": 54.1,
    "agent_e2e": 506.4,
    "repo_qa": 2.8
   },
   "agentFixS": 77.6,
   "fullSuites": {
    "score": 78.3,
    "tasks": 24,
    "rows": 24,
    "suites": {
     "tool_calling": {
      "score": 33.3,
      "tasks": 3,
      "rows": 3
     },
     "zh_intent": {
      "score": 93.3,
      "tasks": 3,
      "rows": 3
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 3,
      "rows": 3
     },
     "ts_coding": {
      "score": 66.7,
      "tasks": 3,
      "rows": 3
     },
     "reasoning": {
      "score": 66.7,
      "tasks": 3,
      "rows": 3
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 3,
      "rows": 3
     },
     "agent_e2e": {
      "score": 66.7,
      "tasks": 3,
      "rows": 3
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 3,
      "rows": 3
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 22.0,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 24.3,
    "ttft": 1.9,
    "firstOutput": 12.08,
    "taskTime": 49.4,
    "prefill": {
     "8k": 349.0,
     "32k": 312.0
    },
    "ttftAt": {
     "8k": 38.1,
     "32k": 122.8
    },
    "decodeAt": {
     "8k": 20.0,
     "32k": 22.0
    },
    "ctx": 65536,
    "mtp": {
     "on": 22.0,
     "off": null,
     "acceptance": 62.0,
     "draft": 1
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 24,
   "coreTasks": 24,
   "coreRows": 24
  },
  {
   "id": "qwen36-35b-a3b",
   "name": "Qwen3.6-35B-A3B",
   "short": "Qwen3.6-35B",
   "variant": "thinking",
   "vendor": "qwen",
   "params": "35B-A3B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Small MoE, thinking on, no draft model.",
   "vramGiB": [
    null,
    24.9
   ],
   "ramGiB": null,
   "scores": {
    "textCore": 87.0,
    "textCoreCI": [
     80.9,
     92.8
    ],
    "allSuites": 88.5,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 79.1,
     "finance_extract": 100.0,
     "ts_coding": 77.8,
     "reasoning": 61.1,
     "vision": 100.0,
     "browser_agent": 86.7,
     "agent_e2e": 94.4,
     "repo_qa": 97.2
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 0.7,
    "zh_intent": 11.2,
    "finance_extract": 14.7,
    "ts_coding": 45.8,
    "reasoning": 18.1,
    "vision": 1.4,
    "browser_agent": 3.1,
    "agent_e2e": 6.9,
    "repo_qa": 2.3
   },
   "agentFixS": 5.3,
   "fullSuites": {
    "score": 88.5,
    "tasks": 136,
    "rows": 266,
    "suites": {
     "tool_calling": {
      "score": 93.8,
      "tasks": 20,
      "rows": 32
     },
     "zh_intent": {
      "score": 85.2,
      "tasks": 19,
      "rows": 31
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 11,
      "rows": 23
     },
     "ts_coding": {
      "score": 76.9,
      "tasks": 14,
      "rows": 26
     },
     "reasoning": {
      "score": 69.2,
      "tasks": 14,
      "rows": 26
     },
     "vision": {
      "score": 100.0,
      "tasks": 10,
      "rows": 22
     },
     "browser_agent": {
      "score": 86.7,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 94.7,
      "tasks": 7,
      "rows": 19
     },
     "repo_qa": {
      "score": 90.3,
      "tasks": 36,
      "rows": 72
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 238.5,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": 243.1,
    "ttft": 0.17,
    "firstOutput": 2.88,
    "taskTime": 6.2,
    "prefill": {
     "8k": 15172.0,
     "32k": 15633.0,
     "64k": 13418.0,
     "117k": 10542.0
    },
    "ttftAt": {
     "8k": 0.6,
     "32k": 2.2,
     "64k": 5.1,
     "117k": 11.8
    },
    "decodeAt": {
     "8k": 230.0,
     "32k": 208.0,
     "64k": 173.0,
     "117k": 143.0
    },
    "ctx": 131072,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 317,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "qwen36-35b-a3b-cpu",
   "name": "Qwen3.6-35B-A3B",
   "short": "Qwen3.6-35B CPU",
   "variant": "CPU only",
   "vendor": "qwen",
   "params": "35B-A3B",
   "quant": "UD-Q4_K_XL",
   "placement": "cpu",
   "where": "Ryzen 9 9950X3D2",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "done",
   "notes": "Speed only: the CPU alone is a fallback, not a daily driver.",
   "vramGiB": null,
   "ramGiB": 34.5,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": {
    "decode": 13.7,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": null,
    "ttft": null,
    "firstOutput": null,
    "taskTime": null,
    "prefill": {
     "8k": 157.0
    },
    "ttftAt": {
     "8k": 52.5
    },
    "decodeAt": {
     "8k": 13.0
    },
    "ctx": 32768,
    "mtp": {
     "on": 13.7,
     "off": null,
     "acceptance": 48.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "qwen36-35b-a3b-mtp",
   "name": "Qwen3.6-35B-A3B",
   "short": "Qwen3.6-35B MTP",
   "variant": "thinking + MTP",
   "vendor": "qwen",
   "params": "35B-A3B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Fastest decoder here; good for batch jobs and quick answers.",
   "vramGiB": [
    null,
    24.9
   ],
   "ramGiB": null,
   "scores": {
    "textCore": 86.5,
    "textCoreCI": [
     80.9,
     91.9
    ],
    "allSuites": 88.0,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 82.1,
     "finance_extract": 100.0,
     "ts_coding": 88.9,
     "reasoning": 55.6,
     "vision": 100.0,
     "browser_agent": 93.3,
     "agent_e2e": 83.3,
     "repo_qa": 88.9
    },
    "repo_replay": 85.2,
    "debug": 80.0,
    "long_horizon": 94.7
   },
   "suiteTimeS": {
    "tool_calling": 0.6,
    "zh_intent": 8.9,
    "finance_extract": 11.5,
    "ts_coding": 34.0,
    "reasoning": 14.1,
    "vision": 1.0,
    "browser_agent": 3.1,
    "agent_e2e": 5.8,
    "repo_qa": 1.4
   },
   "agentFixS": 4.1,
   "fullSuites": {
    "score": 87.2,
    "tasks": 65,
    "rows": 195,
    "suites": {
     "tool_calling": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "zh_intent": {
      "score": 82.1,
      "tasks": 6,
      "rows": 18
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "ts_coding": {
      "score": 88.9,
      "tasks": 6,
      "rows": 18
     },
     "reasoning": {
      "score": 55.6,
      "tasks": 6,
      "rows": 18
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 93.3,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 83.3,
      "tasks": 6,
      "rows": 18
     },
     "repo_qa": {
      "score": 81.5,
      "tasks": 18,
      "rows": 54
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 85.2,
     "runs": 27,
     "tasks": 9,
     "meanScore": 0.85,
     "medianWallS": 23.0,
     "medianTimeToCorrectS": 18.0,
     "medianSteps": 15.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 40.7
    },
    "debug": {
     "rate": 80.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 0.8,
     "medianWallS": 31.0,
     "medianTimeToFixS": 17.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 19.0
    },
    "long_horizon": {
     "rate": 94.7,
     "score": 93.6,
     "meanScore": 0.94,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 18,
     "stagesTotal": 19,
     "recall": 66.7,
     "violations": 1,
     "medianWallMin": 3.1,
     "maxPromptTokens": 101659,
     "medianSteps": 58.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.71
    }
   },
   "speed": {
    "decode": 288.4,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 340.7,
    "ttft": 0.14,
    "firstOutput": 1.89,
    "taskTime": 4.8,
    "prefill": {
     "8k": 13801.0,
     "32k": 13337.0,
     "64k": 11216.0,
     "117k": 8726.0
    },
    "ttftAt": {
     "8k": 0.7,
     "32k": 2.6,
     "64k": 6.0,
     "117k": 14.2
    },
    "decodeAt": {
     "8k": 270.0,
     "32k": 237.0,
     "64k": 222.0,
     "117k": 176.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 288.4,
     "off": 238.5,
     "acceptance": 56.0,
     "draft": 3
    },
    "concurrency": [
     {
      "streams": 1,
      "aggregate": 270.1,
      "perStream": 289.1
     },
     {
      "streams": 2,
      "aggregate": 428.3,
      "perStream": 231.5
     },
     {
      "streams": 4,
      "aggregate": 502.6,
      "perStream": 141.9
     }
    ]
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 280,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "qwen36-35b-a3b-nothink",
   "name": "Qwen3.6-35B-A3B",
   "short": "Qwen3.6-35B no-think",
   "variant": "no thinking",
   "vendor": "qwen",
   "params": "35B-A3B",
   "quant": "UD-Q4_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Answers in about a second; weak on coding and math.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 76.9,
    "textCoreCI": [
     68.9,
     84.4
    ],
    "allSuites": 79.4,
    "suites": {
     "tool_calling": 100.0,
     "zh_intent": 79.3,
     "finance_extract": 99.5,
     "ts_coding": 55.6,
     "reasoning": 50.0,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 77.8,
     "repo_qa": 52.8
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 0.5,
    "zh_intent": 0.9,
    "finance_extract": 1.6,
    "ts_coding": 5.8,
    "reasoning": 3.2,
    "vision": 0.4,
    "browser_agent": 2.3,
    "agent_e2e": 3.7,
    "repo_qa": 0.4
   },
   "agentFixS": 2.8,
   "fullSuites": {
    "score": 78.9,
    "tasks": 65,
    "rows": 183,
    "suites": {
     "tool_calling": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "zh_intent": {
      "score": 79.3,
      "tasks": 6,
      "rows": 18
     },
     "finance_extract": {
      "score": 99.5,
      "tasks": 6,
      "rows": 18
     },
     "ts_coding": {
      "score": 55.6,
      "tasks": 6,
      "rows": 18
     },
     "reasoning": {
      "score": 50.0,
      "tasks": 6,
      "rows": 18
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 77.8,
      "tasks": 6,
      "rows": 18
     },
     "repo_qa": {
      "score": 47.6,
      "tasks": 18,
      "rows": 42
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 241.9,
    "decodeSource": "median during benchmark tasks",
    "inTaskDecode": 245.3,
    "ttft": 0.14,
    "firstOutput": 0.15,
    "taskTime": 1.1,
    "prefill": null,
    "ttftAt": null,
    "decodeAt": null,
    "ctx": null,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 228,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "qwen38-27b-basalt",
   "name": "Qwen3.8-27B",
   "short": "Qwen3.8-27B Basalt",
   "variant": "NVFP4 · Basalt engine",
   "vendor": "qwen",
   "params": "27B dense",
   "quant": "QUASAR-NVFP4 (.basalt pack)",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "medium",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "The 27B on the Basalt engine with its NVFP4 pack (4-bit floating point, not the Q5 GGUF used above) and DFlash 2 drafting, reasoning effort medium.",
   "vramGiB": [
    null,
    21.5
   ],
   "ramGiB": 5.0,
   "scores": {
    "textCore": 94.4,
    "textCoreCI": [
     90.3,
     98.1
    ],
    "allSuites": 95.0,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 93.9,
     "finance_extract": 100.0,
     "ts_coding": 94.4,
     "reasoning": 88.9,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 94.4,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 0.5,
    "zh_intent": 5.6,
    "finance_extract": 2.7,
    "ts_coding": 16.0,
    "reasoning": 17.3,
    "vision": 0.6,
    "browser_agent": 2.7,
    "agent_e2e": 6.7,
    "repo_qa": 2.0
   },
   "agentFixS": 4.4,
   "fullSuites": {
    "score": 95.0,
    "tasks": 65,
    "rows": 195,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 18
     },
     "zh_intent": {
      "score": 93.9,
      "tasks": 6,
      "rows": 18
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "ts_coding": {
      "score": 94.4,
      "tasks": 6,
      "rows": 18
     },
     "reasoning": {
      "score": 88.9,
      "tasks": 6,
      "rows": 18
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 94.4,
      "tasks": 6,
      "rows": 18
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 54
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 56.0,
     "medianTimeToCorrectS": 48.0,
     "medianSteps": 17.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 61.0
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 45.0,
     "medianTimeToFixS": 21.0,
     "reproducedFirst": 80.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 22.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 2.5,
     "maxPromptTokens": 64387,
     "medianSteps": 43.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.75
    }
   },
   "speed": {
    "decode": 193.3,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": 347.4,
    "ttft": 0.11,
    "firstOutput": 1.28,
    "taskTime": 3.7,
    "prefill": {
     "8k": 16628.0,
     "32k": 13751.0,
     "64k": 11186.0,
     "117k": 8454.0
    },
    "ttftAt": {
     "8k": 0.6,
     "32k": 2.4,
     "64k": 5.9,
     "117k": 14.3
    },
    "decodeAt": {
     "8k": 266.0,
     "32k": 215.0,
     "64k": 189.0,
     "117k": 165.0
    },
    "ctx": 131072,
    "mtp": {
     "on": null,
     "off": null,
     "acceptance": 32.0,
     "draft": null
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 232,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "qwen38-27b-max",
   "name": "Qwen3.8-27B",
   "short": "Qwen3.8-27B max",
   "variant": "dense · effort xhigh",
   "vendor": "qwen",
   "params": "27B dense",
   "quant": "UD-Q5_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "xhigh",
   "engineOf": null,
   "maxEffort": true,
   "speedOnly": false,
   "status": "done",
   "notes": "Dense model at the highest reasoning effort (xhigh).",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": 96.3,
    "textCoreCI": [
     91.8,
     99.6
    ],
    "allSuites": 96.3,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 87.2,
     "finance_extract": 100.0,
     "ts_coding": 100.0,
     "reasoning": 100.0,
     "vision": null,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 90.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 1.4,
    "zh_intent": 28.2,
    "finance_extract": 11.9,
    "ts_coding": 224.3,
    "reasoning": 56.3,
    "vision": null,
    "browser_agent": 5.4,
    "agent_e2e": 40.9,
    "repo_qa": 2.2
   },
   "agentFixS": 17.5,
   "fullSuites": {
    "score": 96.3,
    "tasks": 53,
    "rows": 53,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 87.2,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 12,
      "rows": 12
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 9,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 182.0,
     "medianTimeToCorrectS": 123.0,
     "medianSteps": 24.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 42.4
    },
    "debug": {
     "rate": 90.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 0.9,
     "medianWallS": 134.0,
     "medianTimeToFixS": 69.0,
     "reproducedFirst": 70.0,
     "rootCauseNamed": 70.0,
     "medianSteps": 24.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 9.7,
     "maxPromptTokens": 81707,
     "medianSteps": 49.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.73
    }
   },
   "speed": {
    "decode": 128.7,
    "decodeSource": "median during benchmark tasks",
    "inTaskDecode": 138.1,
    "ttft": 0.44,
    "firstOutput": 2.52,
    "taskTime": 12.2,
    "prefill": null,
    "ttftAt": null,
    "decodeAt": null,
    "ctx": null,
    "mtp": null,
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 90,
   "coreTasks": 53,
   "coreRows": 53
  },
  {
   "id": "qwen38-27b-medium",
   "name": "Qwen3.8-27B",
   "short": "Qwen3.8-27B",
   "variant": "dense · effort medium",
   "vendor": "qwen",
   "params": "27B dense",
   "quant": "UD-Q5_K_XL",
   "placement": "1gpu",
   "where": "RTX 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "medium",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Dense model; strongest on agentic coding (real-repo fixes, debugging, long sessions).",
   "vramGiB": [
    null,
    27.5
   ],
   "ramGiB": null,
   "scores": {
    "textCore": 92.8,
    "textCoreCI": [
     87.1,
     97.6
    ],
    "allSuites": 93.6,
    "suites": {
     "tool_calling": 77.8,
     "zh_intent": 92.2,
     "finance_extract": 100.0,
     "ts_coding": 94.4,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 94.4,
     "repo_qa": 100.0
    },
    "repo_replay": 100.0,
    "debug": 100.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 1.1,
    "zh_intent": 9.9,
    "finance_extract": 6.8,
    "ts_coding": 37.9,
    "reasoning": 32.5,
    "vision": 1.1,
    "browser_agent": 5.2,
    "agent_e2e": 12.5,
    "repo_qa": 2.0
   },
   "agentFixS": 6.7,
   "fullSuites": {
    "score": 94.7,
    "tasks": 126,
    "rows": 256,
    "suites": {
     "tool_calling": {
      "score": 78.1,
      "tasks": 20,
      "rows": 32
     },
     "zh_intent": {
      "score": 94.9,
      "tasks": 19,
      "rows": 31
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 11,
      "rows": 23
     },
     "ts_coding": {
      "score": 96.2,
      "tasks": 14,
      "rows": 26
     },
     "reasoning": {
      "score": 88.5,
      "tasks": 14,
      "rows": 26
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 18
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 15
     },
     "agent_e2e": {
      "score": 94.7,
      "tasks": 7,
      "rows": 19
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 30,
      "rows": 66
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 100.0,
     "runs": 27,
     "tasks": 9,
     "meanScore": 1.0,
     "medianWallS": 88.0,
     "medianTimeToCorrectS": 81.0,
     "medianSteps": 15.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 39.7
    },
    "debug": {
     "rate": 100.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 1.0,
     "medianWallS": 60.0,
     "medianTimeToFixS": 36.0,
     "reproducedFirst": 80.0,
     "rootCauseNamed": 100.0,
     "medianSteps": 19.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 4.0,
     "maxPromptTokens": 53474,
     "medianSteps": 43.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.84
    }
   },
   "speed": {
    "decode": 133.6,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 156.5,
    "ttft": 0.35,
    "firstOutput": 1.98,
    "taskTime": 6.1,
    "prefill": {
     "8k": 3650.0,
     "32k": 3383.0,
     "64k": 2962.0,
     "117k": 2475.0
    },
    "ttftAt": {
     "8k": 2.4,
     "32k": 10.1,
     "64k": 22.6,
     "117k": 49.6
    },
    "decodeAt": {
     "8k": 140.0,
     "32k": 117.0,
     "64k": 100.0,
     "117k": 76.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 133.6,
     "off": null,
     "acceptance": 56.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 341,
   "coreTasks": 59,
   "coreRows": 177
  },
  {
   "id": "qwen4-35b-a3b-basalt",
   "name": "Qwen4-35B-A3B",
   "short": "Qwen4-35B Basalt",
   "variant": "NVFP4 · Basalt (DFlash 2)",
   "vendor": "qwen",
   "params": "35B-A3B (+20.5B PLE)",
   "quant": "NVFP4 (.basalt pack)",
   "placement": "1gpu",
   "where": "RTX PRO 6000",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": "high",
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Qwen4-35B-A3B (35B main / 3.8B active MoE + 20.5B per-layer n-gram table read from NVMe) on Basalt main (compiled for sm_120 with NVFP4 experts, DFlash 2 block drafter, int8 KV cache, dynamic vision, native 1M context), effort high. Runs on the RTX PRO 6000 alone (22.6 GiB VRAM), leaving the RTX 5090 completely free.",
   "vramGiB": [
    22.6,
    null
   ],
   "ramGiB": 29.1,
   "scores": {
    "textCore": 88.4,
    "textCoreCI": [
     79.7,
     95.8
    ],
    "allSuites": 89.7,
    "suites": {
     "tool_calling": 66.7,
     "zh_intent": 90.6,
     "finance_extract": 100.0,
     "ts_coding": 83.3,
     "reasoning": 83.3,
     "vision": 100.0,
     "browser_agent": 100.0,
     "agent_e2e": 83.3,
     "repo_qa": 100.0
    },
    "repo_replay": 77.8,
    "debug": 90.0,
    "long_horizon": 100.0
   },
   "suiteTimeS": {
    "tool_calling": 0.5,
    "zh_intent": 2.8,
    "finance_extract": 1.2,
    "ts_coding": 23.1,
    "reasoning": 2.5,
    "vision": 0.7,
    "browser_agent": 6.0,
    "agent_e2e": 5.3,
    "repo_qa": 2.2
   },
   "agentFixS": 4.0,
   "fullSuites": {
    "score": 89.7,
    "tasks": 65,
    "rows": 65,
    "suites": {
     "tool_calling": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 90.6,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "vision": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 100.0,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": {
    "repo_replay": {
     "rate": 77.8,
     "runs": 9,
     "tasks": 9,
     "meanScore": 0.78,
     "medianWallS": 33.0,
     "medianTimeToCorrectS": 21.0,
     "medianSteps": 29.0,
     "regressions": 0,
     "timeouts": 0,
     "minFreeCommitGiB": 81.4
    },
    "debug": {
     "rate": 90.0,
     "runs": 10,
     "tasks": 10,
     "meanScore": 0.9,
     "medianWallS": 34.0,
     "medianTimeToFixS": 9.0,
     "reproducedFirst": 60.0,
     "rootCauseNamed": 90.0,
     "medianSteps": 20.0
    },
    "long_horizon": {
     "rate": 100.0,
     "score": 100.0,
     "meanScore": 1.0,
     "sessions": 3,
     "runs": 3,
     "stagesPassed": 19,
     "stagesTotal": 19,
     "recall": 100.0,
     "violations": 0,
     "medianWallMin": 1.3,
     "maxPromptTokens": 68232,
     "medianSteps": 50.0,
     "regressions": 0,
     "stuckEvents": 0,
     "lateEarlyDecode": 0.97
    }
   },
   "speed": {
    "decode": 371.4,
    "decodeSource": "speed test, short prompts",
    "inTaskDecode": 471.0,
    "ttft": 0.28,
    "firstOutput": 0.88,
    "taskTime": 2.8,
    "prefill": {
     "8k": 14492.0,
     "32k": 18096.0,
     "64k": 22084.0,
     "117k": 21759.0
    },
    "ttftAt": {
     "8k": 0.7,
     "32k": 2.0,
     "64k": 3.1,
     "117k": 5.6
    },
    "decodeAt": {
     "8k": 382.0,
     "32k": 367.0,
     "64k": 353.0,
     "117k": 346.0
    },
    "ctx": 262144,
    "mtp": {
     "on": null,
     "off": null,
     "acceptance": 66.0,
     "draft": null
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 102,
   "coreTasks": 59,
   "coreRows": 59
  },
  {
   "id": "step37flash-2gpu",
   "name": "Step-3.7-Flash",
   "short": "Step-3.7-Flash",
   "variant": "IQ4_XS · both GPUs",
   "vendor": "stepfun",
   "params": "198B MoE",
   "quant": "UD-IQ4_XS",
   "placement": "2gpu",
   "where": "PRO 6000 + 5090",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": false,
   "status": "done",
   "notes": "Several reasoning and coding answers looped until the 32K token limit.",
   "vramGiB": [
    76.8,
    25.5
   ],
   "ramGiB": 4.1,
   "scores": {
    "textCore": 82.8,
    "textCoreCI": [
     73.7,
     91.1
    ],
    "allSuites": 82.8,
    "suites": {
     "tool_calling": 83.3,
     "zh_intent": 78.7,
     "finance_extract": 100.0,
     "ts_coding": 66.7,
     "reasoning": 50.0,
     "vision": null,
     "browser_agent": 100.0,
     "agent_e2e": 100.0,
     "repo_qa": 83.3
    },
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": {
    "tool_calling": 0.8,
    "zh_intent": 50.0,
    "finance_extract": 17.1,
    "ts_coding": 169.8,
    "reasoning": 151.2,
    "vision": null,
    "browser_agent": 4.4,
    "agent_e2e": 15.1,
    "repo_qa": 1.8
   },
   "agentFixS": 11.9,
   "fullSuites": {
    "score": 82.1,
    "tasks": 59,
    "rows": 59,
    "suites": {
     "tool_calling": {
      "score": 83.3,
      "tasks": 6,
      "rows": 6
     },
     "zh_intent": {
      "score": 78.7,
      "tasks": 6,
      "rows": 6
     },
     "finance_extract": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "ts_coding": {
      "score": 66.7,
      "tasks": 6,
      "rows": 6
     },
     "reasoning": {
      "score": 50.0,
      "tasks": 6,
      "rows": 6
     },
     "browser_agent": {
      "score": 100.0,
      "tasks": 5,
      "rows": 5
     },
     "agent_e2e": {
      "score": 100.0,
      "tasks": 6,
      "rows": 6
     },
     "repo_qa": {
      "score": 77.8,
      "tasks": 18,
      "rows": 18
     }
    }
   },
   "agentic": null,
   "speed": {
    "decode": 129.8,
    "decodeSource": "speed test, MTP on",
    "inTaskDecode": 152.4,
    "ttft": 0.28,
    "firstOutput": 5.15,
    "taskTime": 12.4,
    "prefill": {
     "8k": 4183.0,
     "32k": 4107.0,
     "64k": 3712.0,
     "117k": 3181.0
    },
    "ttftAt": {
     "8k": 2.0,
     "32k": 8.3,
     "64k": 18.1,
     "117k": 39.0
    },
    "decodeAt": {
     "8k": 142.0,
     "32k": 151.0,
     "64k": 122.0,
     "117k": 96.0
    },
    "ctx": 131072,
    "mtp": {
     "on": 129.8,
     "off": null,
     "acceptance": 53.0,
     "draft": 3
    },
    "concurrency": null
   },
   "endurance": null,
   "cloudTaskTime": null,
   "rows": 74,
   "coreTasks": 53,
   "coreRows": 53
  },
  {
   "id": "deepseek41-rco-hybrid",
   "name": "DeepSeek-V4.1-Flash",
   "short": "DeepSeek-V4.1-Flash",
   "variant": "IQ2_XXS · GPUs + RAM",
   "vendor": "deepseek",
   "params": "763B-A16B",
   "quant": "GSQ-RCO IQ2_XXS",
   "placement": "hybrid",
   "where": "2 GPUs + RAM + SSD",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "All 384 experts (the Coder above keeps half); the Engram table stays on NVMe.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": null,
   "endurance": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "glm53flash-q4-hybrid",
   "name": "GLM-5.3-Flash",
   "short": "GLM-5.3-Flash Q4",
   "variant": "Q4 · GPUs + RAM",
   "vendor": "zai",
   "params": "321B-A18B",
   "quant": "UD-Q4_K_XL",
   "placement": "hybrid",
   "where": "2 GPUs + RAM",
   "recommended": false,
   "reference": false,
   "partial": false,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "The Q2 above fits in VRAM; this 4-bit build spills experts into RAM.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": null,
   "endurance": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "kimik3-reap55-stream",
   "name": "Kimi-K3",
   "short": "Kimi-K3",
   "variant": "REAP IQ1_M · streamed",
   "vendor": "moonshot",
   "params": "2.78T-A104B (400/896 experts)",
   "quant": "IQ1_M",
   "placement": "stream",
   "where": "2 GPUs + RAM + 2 NVMe",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "343 GB: more than VRAM plus RAM, so experts are read from both NVMe drives as needed.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": null,
   "endurance": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  },
  {
   "id": "glm53-iq4xs-stream",
   "name": "GLM-5.3",
   "short": "GLM-5.3 IQ4",
   "variant": "IQ4_XS · streamed",
   "vendor": "zai",
   "params": "753B-A40B",
   "quant": "UD-IQ4_XS",
   "placement": "stream",
   "where": "2 GPUs + RAM + 2 NVMe",
   "recommended": false,
   "reference": false,
   "partial": true,
   "effort": null,
   "engineOf": null,
   "maxEffort": false,
   "speedOnly": true,
   "status": "queued",
   "notes": "365 GB at ~4 bits: streamed from both NVMe drives.",
   "vramGiB": null,
   "ramGiB": null,
   "scores": {
    "textCore": null,
    "textCoreCI": null,
    "allSuites": null,
    "suites": null,
    "repo_replay": null,
    "debug": null,
    "long_horizon": null
   },
   "suiteTimeS": null,
   "agentFixS": null,
   "fullSuites": null,
   "agentic": null,
   "speed": null,
   "endurance": null,
   "rows": 0,
   "coreTasks": null,
   "coreRows": null
  }
 ],
 "mtpSweep": {
  "model": "Qwen3.8-Flash-Next Q4 · RTX PRO 6000",
  "points": [
   {
    "draft": 0,
    "tps": 104.1
   },
   {
    "draft": 2,
    "tps": 155.5
   },
   {
    "draft": 3,
    "tps": 155.6
   },
   {
    "draft": 4,
    "tps": 161.8
   }
  ]
 },
 "nvme": [
  {
   "drive": "C: Samsung 990 EVO Plus 4 TB",
   "seq": 5.32,
   "rand2m": 3.7,
   "rand256k": 2.14,
   "rand64k": 0.87
  },
  {
   "drive": "D: KIOXIA XG10 512 GB",
   "seq": 3.58,
   "rand2m": 3.57,
   "rand256k": null,
   "rand64k": null
  },
  {
   "drive": "Both at once",
   "seq": null,
   "rand2m": 7.34,
   "rand256k": null,
   "rand64k": null
  }
 ],
 "hardwareFindings": [
  {
   "title": "Basalt engine, same Q4 weights",
   "verdict": "recommended",
   "metric": "x1.7 decode",
   "body": "Basalt is an open-source (MIT) inference engine for NVIDIA Blackwell GPUs; it runs a fixed list of models from its own converted .basalt packs. It runs the daily driver's Q4 weights at 282 tok/s vs 163 on llama.cpp; at 117k context 271 vs 99 tok/s, prefill about 10K vs 5K tok/s. Text core 96.0 vs 96.1 on llama.cpp. Real-repo fixes 96%, debugging 100%, long sessions 100%. Strata: 206 tok/s with DFlash2 drafting. The 27B on Basalt (its NVFP4 pack, RTX 5090): 193 vs 134 tok/s, text core 94.4 vs 92.8."
  },
  {
   "title": "One model per GPU",
   "verdict": "recommended",
   "metric": "156 tok/s",
   "body": "Qwen3.8-Flash-Next Q4 on the PRO 6000 while the 5090 runs a second model: about 4% slower than alone."
  },
  {
   "title": "One model across both GPUs",
   "verdict": "works",
   "metric": "96-135 tok/s",
   "body": "Layer split fits 200-320B models (GLM-5.3-Flash, MiMo, Step, Q5) but none beat the single-GPU Q4."
  },
  {
   "title": "Both GPUs + system RAM",
   "verdict": "avoid",
   "metric": "3–22 tok/s",
   "body": "Bigger models whose experts spill into RAM run, but slowly on llama.cpp: MiniMax-M3.1-Flash 428B 22 tok/s, DeepSeek-V4.1-Flash 748B 17 tok/s, GLM-5.3 753B SLIM IQ2_M 12 tok/s and GLM-5.3 753B IQ1_S 3 tok/s, at best about 1/7 of the single-GPU Q4. MiniMax-M3.1-Flash scored 78.3 on its 24 core tasks. Exception: on Basalt (peer mode + DSpark), DeepSeek-V4.1-Flash-1214 763B reached 62 tok/s (94.7 text core)."
  },
  {
   "title": "Tensor parallel (-sm tensor)",
   "verdict": "avoid",
   "metric": "crash",
   "body": "Crashes on GLM-5.3-Flash in this llama.cpp build (unsupported tensor view); layer split only."
  },
  {
   "title": "CPU only",
   "verdict": "avoid",
   "metric": "14-19 tok/s",
   "body": "Qwen3.6-35B-A3B on 16 Zen 5 cores: 157 tok/s prefill. The CPU's real job is hosting MoE experts."
  },
  {
   "title": "Big lookup tables on SSD",
   "verdict": "recommended",
   "metric": "105 tok/s",
   "body": "DeepSeek-V4.1's 111 GB Engram table stays on NVMe (read one row per token): a 763B-class model on one GPU with ~8 GB of RAM."
  },
  {
   "title": "Two NVMe drives in parallel",
   "verdict": "works",
   "metric": "7.3 GB/s",
   "body": "3.7 + 3.6 GB/s for 2 MB random reads. Splitting a streamed model across both drives doubles read speed."
  },
  {
   "title": "MTP speculative decoding",
   "verdict": "recommended",
   "metric": "x1.5",
   "body": "Built-in multi-token prediction: 104 tok/s without, 156-162 tok/s with draft length 2-4."
  },
  {
   "title": "Windows commit limit",
   "verdict": "works",
   "metric": "pagefile",
   "body": "WDDM charges VRAM to system commit: a 90 GB model needs a large fixed pagefile, even with 128 GB of RAM."
  }
 ],
 "pairs": [
  [
   "flashnext-q4-1gpu-medium",
   "cloud-claude-opus-55-max"
  ],
  [
   "flashnext-q4-1gpu-max",
   "cloud-claude-opus-55-max"
  ],
  [
   "flashnext-q4-1gpu-medium",
   "cloud-gpt-6-astra-max"
  ],
  [
   "qwen38-27b-medium",
   "cloud-gemini-4-neon-xhigh"
  ],
  [
   "flashnext-q4-1gpu-medium",
   "flashnext-q5-2gpu-medium"
  ],
  [
   "flashnext-q4-1gpu-medium",
   "glm53flash-q2-2gpu"
  ],
  [
   "flashnext-q4-1gpu-medium",
   "deepseek41-coder-6000"
  ],
  [
   "flashnext-q4-1gpu-medium",
   "qwen38-27b-medium"
  ]
 ],
 "maxEffort": {
  "local": [
   "flashnext-q4-1gpu-max",
   "qwen38-27b-max"
  ],
  "cloud": [
   "cloud-claude-opus-55-max",
   "cloud-gemini-4-hydrogen-xhigh",
   "cloud-gemini-4-neon-xhigh",
   "cloud-gpt-6-astra-max",
   "cloud-gpt-62-sol-max",
   "cloud-gpt-63-astra-max"
  ],
  "pending": {
   "local": [],
   "cloud": []
  }
 },
 "longContext": {
  "sizes": [
   {
    "key": "32k",
    "label": "32K",
    "tokens": 30194
   },
   {
    "key": "128k",
    "label": "128K",
    "tokens": 121807
   },
   {
    "key": "256k",
    "label": "256K",
    "tokens": 248164
   },
   {
    "key": "512k",
    "label": "512K",
    "tokens": 493583
   },
   {
    "key": "1m",
    "label": "1M",
    "tokens": 986280
   }
  ],
  "questions": 20,
  "answerBudget": 16384,
  "depthBins": [
   "0-20%",
   "20-40%",
   "40-60%",
   "60-80%",
   "80-100%"
  ],
  "runs": [
   {
    "id": "deepseek41-basalt-longctx",
    "model": "deepseek41-basalt",
    "name": "DeepSeek-V4.1-Flash",
    "variant": "IQ1_M · Basalt engine",
    "vendor": "deepseek",
    "engine": "Basalt",
    "setup": {
     "en": "Basalt · both GPUs + RAM + NVMe · native 1M context · fp8 KV",
     "zh": "Basalt · 双卡 + 内存 + NVMe · 原生 1M 上下文 · fp8 KV"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 191.5,
     "coldTtft": 0.8,
     "prefill": 250.0,
     "warmTtft": null,
     "decode": 110.4,
     "taskTime": 2.5,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 29468.5,
      "coldTtft": 12.8,
      "prefill": 2321.0,
      "warmTtft": null,
      "decode": 127.1,
      "taskTime": 13.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 119679.5,
      "coldTtft": 51.6,
      "prefill": 2326.0,
      "warmTtft": null,
      "decode": 127.0,
      "taskTime": 52.3,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 98.3,
      "ci": [
       95.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 83.3,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 245309.5,
      "coldTtft": 107.3,
      "prefill": 2290.0,
      "warmTtft": null,
      "decode": 125.8,
      "taskTime": 108.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 99.0,
      "ci": [
       97.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 90.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 487234.5,
      "coldTtft": 242.8,
      "prefill": 2010.0,
      "warmTtft": null,
      "decode": 124.6,
      "taskTime": 243.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "1m": {
      "acc": 99.3,
      "ci": [
       97.9,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 92.9,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 973943.5,
      "coldTtft": 578.9,
      "prefill": 1685.0,
      "warmTtft": null,
      "decode": 119.0,
      "taskTime": 582.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "1m": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "1m"
   },
   {
    "id": "deepseek41-1214-stq25-basalt-longctx",
    "model": "deepseek41-1214-stq25-basalt",
    "name": "DeepSeek-V4.1-Flash-1214",
    "variant": "STQ-2.5 · Basalt engine",
    "vendor": "deepseek",
    "engine": "Basalt",
    "setup": {
     "en": "Basalt main · both GPUs + RAM (0% SSD spill) · native 1M context · fp8 KV",
     "zh": "Basalt main · 双卡 + 内存（0% 专家掉盘）· 原生 1M 上下文 · fp8 KV"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 191.5,
     "coldTtft": 1.4,
     "prefill": 140.0,
     "warmTtft": null,
     "decode": 81.9,
     "taskTime": 2.9,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 29468.5,
      "coldTtft": 9.8,
      "prefill": 3024.0,
      "warmTtft": null,
      "decode": 81.4,
      "taskTime": 10.7,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 100.0,
      "chain": 75.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 119679.5,
      "coldTtft": 32.1,
      "prefill": 3739.0,
      "warmTtft": null,
      "decode": 86.2,
      "taskTime": 33.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 245309.5,
      "coldTtft": 61.1,
      "prefill": 4023.0,
      "warmTtft": null,
      "decode": 81.2,
      "taskTime": 62.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 487234.5,
      "coldTtft": 122.4,
      "prefill": 3984.0,
      "warmTtft": null,
      "decode": 79.5,
      "taskTime": 123.6,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "1m": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 92.9,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 973943.5,
      "coldTtft": 264.8,
      "prefill": 3682.0,
      "warmTtft": null,
      "decode": 79.4,
      "taskTime": 269.3,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 1
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "1m": [
      100.0,
      100.0,
      100.0,
      100.0,
      66.7
     ]
    },
    "largest": "1m"
   },
   {
    "id": "qwen38-27b-longctx",
    "model": "qwen38-27b-medium",
    "name": "Qwen3.8-27B",
    "variant": "dense · effort medium",
    "vendor": "qwen",
    "engine": "llama.cpp",
    "setup": {
     "en": "RTX PRO 6000 · YaRN ×4 · q8_0 KV cache",
     "zh": "RTX PRO 6000 · YaRN ×4 · q8_0 KV 缓存"
    },
    "running": false,
    "closedBook": {
     "acc": 10.0,
     "ci": [
      0.0,
      25.0
     ],
     "single": 14.3,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 2,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 172.0,
     "coldTtft": 0.3,
     "prefill": 679.0,
     "warmTtft": 0.16,
     "decode": 138.2,
     "taskTime": 2.6,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 99.3,
      "ci": [
       97.9,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 92.9,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 30376.0,
      "coldTtft": 8.5,
      "prefill": 3585.0,
      "warmTtft": 0.46,
      "decode": 151.3,
      "taskTime": 1.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 1,
      "promptTokens": 122044.0,
      "coldTtft": 47.4,
      "prefill": 2578.0,
      "warmTtft": 0.78,
      "decode": 101.0,
      "taskTime": 3.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 1,
      "promptTokens": 248390.0,
      "coldTtft": 135.8,
      "prefill": 1831.0,
      "warmTtft": 1.19,
      "decode": 69.0,
      "taskTime": 4.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 98.8,
      "ci": [
       96.2,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 87.5,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 493831.0,
      "coldTtft": 414.8,
      "prefill": 1191.0,
      "warmTtft": 2.06,
      "decode": 43.5,
      "taskTime": 7.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "1m": {
      "acc": 92.9,
      "ci": [
       80.7,
       100.0
      ],
      "single": 100.0,
      "chain": 75.0,
      "list": 78.6,
      "n": 20,
      "solved": 18,
      "complete": true,
      "lost": 2,
      "gained": 1,
      "promptTokens": 986658.0,
      "coldTtft": 1457.2,
      "prefill": 677.0,
      "warmTtft": 4.2,
      "decode": 23.3,
      "taskTime": 12.0,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "1m": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "1m"
   },
   {
    "id": "flashnext-q4-basalt-longctx",
    "model": "flashnext-q4-basalt",
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q4 · Basalt engine",
    "vendor": "qwen",
    "engine": "Basalt",
    "setup": {
     "en": "Basalt · RTX PRO 6000 · YaRN ×4 · int8 KV cache",
     "zh": "Basalt · RTX PRO 6000 · YaRN ×4 · int8 KV 缓存"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 172.0,
     "coldTtft": 0.2,
     "prefill": 894.0,
     "warmTtft": null,
     "decode": 344.7,
     "taskTime": 1.2,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 30376.0,
      "coldTtft": 3.1,
      "prefill": 10036.0,
      "warmTtft": null,
      "decode": 460.8,
      "taskTime": 3.6,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 122044.0,
      "coldTtft": 12.6,
      "prefill": 9774.0,
      "warmTtft": 2.99,
      "decode": 403.2,
      "taskTime": 3.5,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 99.0,
      "ci": [
       97.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 90.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 248390.0,
      "coldTtft": 26.0,
      "prefill": 9582.0,
      "warmTtft": 3.65,
      "decode": 375.9,
      "taskTime": 4.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 97.1,
      "ci": [
       92.1,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 71.4,
      "n": 20,
      "solved": 18,
      "complete": true,
      "lost": 2,
      "gained": 0,
      "promptTokens": 493831.0,
      "coldTtft": 58.2,
      "prefill": 8512.0,
      "warmTtft": 4.79,
      "decode": 338.9,
      "taskTime": 5.3,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "1m": {
      "acc": 89.3,
      "ci": [
       74.3,
       100.0
      ],
      "single": 100.0,
      "chain": 50.0,
      "list": 92.9,
      "n": 20,
      "solved": 17,
      "complete": true,
      "lost": 3,
      "gained": 0,
      "promptTokens": 986658.0,
      "coldTtft": 145.6,
      "prefill": 6790.0,
      "warmTtft": 6.67,
      "decode": 255.8,
      "taskTime": 7.3,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "1m": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "1m"
   },
   {
    "id": "deepseek41-coder-longctx",
    "model": "deepseek41-coder-6000",
    "name": "DeepSeek-V4.1-Flash Coder",
    "variant": "half the experts pruned",
    "vendor": "deepseek",
    "engine": "llama.cpp",
    "setup": {
     "en": "RTX PRO 6000 · native 1M context · no drafter",
     "zh": "RTX PRO 6000 · 原生 1M 上下文 · 不开草稿模型"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 191.5,
     "coldTtft": 0.4,
     "prefill": 509.0,
     "warmTtft": 0.16,
     "decode": 74.1,
     "taskTime": 1.9,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 99.0,
      "ci": [
       97.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 90.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 29468.5,
      "coldTtft": 23.5,
      "prefill": 1256.0,
      "warmTtft": 0.79,
      "decode": 74.7,
      "taskTime": 1.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 94.4,
      "ci": [
       83.9,
       100.0
      ],
      "single": 100.0,
      "chain": 75.0,
      "list": 94.4,
      "n": 20,
      "solved": 18,
      "complete": true,
      "lost": 2,
      "gained": 1,
      "promptTokens": 119679.5,
      "coldTtft": 121.5,
      "prefill": 987.0,
      "warmTtft": 1.67,
      "decode": 67.0,
      "taskTime": 2.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 1
     },
     "256k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 1,
      "promptTokens": 245309.5,
      "coldTtft": 347.4,
      "prefill": 707.0,
      "warmTtft": 2.8,
      "decode": 61.2,
      "taskTime": 4.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 94.3,
      "ci": [
       83.6,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 42.9,
      "n": 20,
      "solved": 18,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 487234.5,
      "coldTtft": 1044.3,
      "prefill": 467.0,
      "warmTtft": 5.65,
      "decode": 49.1,
      "taskTime": 7.2,
      "errors": 0,
      "truncated": 1,
      "formatMisses": 0
     },
     "1m": {
      "acc": 85.0,
      "ci": [
       70.0,
       100.0
      ],
      "single": 92.9,
      "chain": 100.0,
      "list": null,
      "n": 20,
      "solved": 17,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 973941.0,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": 9.66,
      "decode": 36.6,
      "taskTime": 12.3,
      "errors": 2,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "1m": [
      100.0,
      100.0,
      100.0,
      100.0,
      66.7
     ]
    },
    "largest": "1m"
   },
   {
    "id": "flashnext-q4-longctx",
    "model": "flashnext-q4-1gpu-medium",
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q4 · effort medium",
    "vendor": "qwen",
    "engine": "llama.cpp",
    "setup": {
     "en": "Both GPUs · YaRN ×4 · q8_0 KV cache",
     "zh": "双卡 · YaRN ×4 · q8_0 KV 缓存"
    },
    "running": false,
    "closedBook": {
     "acc": 10.0,
     "ci": [
      0.0,
      25.0
     ],
     "single": 14.3,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 2,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 172.0,
     "coldTtft": 0.5,
     "prefill": 390.0,
     "warmTtft": 0.19,
     "decode": 137.9,
     "taskTime": 2.2,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 30376.0,
      "coldTtft": 7.7,
      "prefill": 3963.0,
      "warmTtft": 0.4,
      "decode": 158.4,
      "taskTime": 1.7,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 122044.0,
      "coldTtft": 30.8,
      "prefill": 3979.0,
      "warmTtft": 0.54,
      "decode": 129.8,
      "taskTime": 2.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 98.8,
      "ci": [
       96.2,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 87.5,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 248390.0,
      "coldTtft": 67.6,
      "prefill": 3683.0,
      "warmTtft": 0.71,
      "decode": 106.7,
      "taskTime": 2.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 99.3,
      "ci": [
       97.9,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 92.9,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 493831.0,
      "coldTtft": 157.6,
      "prefill": 3143.0,
      "warmTtft": 1.11,
      "decode": 73.8,
      "taskTime": 3.5,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "1m": {
      "acc": 76.6,
      "ci": [
       58.6,
       92.9
      ],
      "single": 78.6,
      "chain": 75.0,
      "list": 66.1,
      "n": 20,
      "solved": 14,
      "complete": true,
      "lost": 6,
      "gained": 0,
      "promptTokens": 986658.0,
      "coldTtft": 419.2,
      "prefill": 2359.0,
      "warmTtft": 1.95,
      "decode": 46.9,
      "taskTime": 5.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 3
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "1m": [
      66.7,
      66.7,
      100.0,
      66.7,
      100.0
     ]
    },
    "largest": "1m"
   },
   {
    "id": "qwen4-35b-a3b-basalt-longctx",
    "model": "qwen4-35b-a3b-basalt",
    "name": "Qwen4-35B-A3B",
    "variant": "NVFP4 · Basalt (DFlash 2)",
    "vendor": "qwen",
    "engine": "Basalt",
    "setup": {
     "en": "Basalt · RTX PRO 6000 · native 1M context · int8 KV",
     "zh": "Basalt · RTX PRO 6000 · 原生 1M 上下文 · int8 KV"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 184.0,
     "coldTtft": 0.2,
     "prefill": 1187.0,
     "warmTtft": null,
     "decode": 419.9,
     "taskTime": 0.6,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 30388.0,
      "coldTtft": 1.5,
      "prefill": 20873.0,
      "warmTtft": null,
      "decode": 510.2,
      "taskTime": 1.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 122056.0,
      "coldTtft": 5.9,
      "prefill": 21235.0,
      "warmTtft": null,
      "decode": 525.5,
      "taskTime": 6.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 92.9,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 248402.0,
      "coldTtft": 13.0,
      "prefill": 19656.0,
      "warmTtft": null,
      "decode": 399.8,
      "taskTime": 13.6,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 85.0,
      "ci": [
       65.0,
       100.0
      ],
      "single": 92.9,
      "chain": 50.0,
      "list": 100.0,
      "n": 20,
      "solved": 17,
      "complete": true,
      "lost": 3,
      "gained": 0,
      "promptTokens": 493843.0,
      "coldTtft": 29.6,
      "prefill": 17000.0,
      "warmTtft": null,
      "decode": 377.1,
      "taskTime": 30.0,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 3
     },
     "1m": {
      "acc": 59.0,
      "ci": [
       37.0,
       80.0
      ],
      "single": 71.4,
      "chain": 0.0,
      "list": 90.0,
      "n": 20,
      "solved": 11,
      "complete": true,
      "lost": 9,
      "gained": 0,
      "promptTokens": 986670.0,
      "coldTtft": 77.4,
      "prefill": 12871.0,
      "warmTtft": null,
      "decode": 298.0,
      "taskTime": 77.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 8
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      66.7
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      66.7,
      100.0
     ],
     "1m": [
      66.7,
      100.0,
      50.0,
      66.7,
      66.7
     ]
    },
    "largest": "1m"
   },
   {
    "id": "qwen36-35b-mtp-longctx",
    "model": "qwen36-35b-a3b-mtp",
    "name": "Qwen3.6-35B-A3B",
    "variant": "thinking + MTP",
    "vendor": "qwen",
    "engine": "llama.cpp",
    "setup": {
     "en": "RTX PRO 6000 · YaRN ×4 · q8_0 KV cache",
     "zh": "RTX PRO 6000 · YaRN ×4 · q8_0 KV 缓存"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 172.0,
     "coldTtft": 0.2,
     "prefill": 1133.0,
     "warmTtft": 0.1,
     "decode": 292.0,
     "taskTime": 5.0,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 83.4,
      "ci": [
       67.4,
       97.9
      ],
      "single": 78.6,
      "chain": 100.0,
      "list": 84.4,
      "n": 20,
      "solved": 15,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 30376.0,
      "coldTtft": 2.5,
      "prefill": 12260.0,
      "warmTtft": 0.2,
      "decode": 315.5,
      "taskTime": 1.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 2
     },
     "128k": {
      "acc": 79.4,
      "ci": [
       62.0,
       94.4
      ],
      "single": 78.6,
      "chain": 100.0,
      "list": 44.2,
      "n": 20,
      "solved": 15,
      "complete": true,
      "lost": 3,
      "gained": 3,
      "promptTokens": 122044.0,
      "coldTtft": 14.6,
      "prefill": 8418.0,
      "warmTtft": 0.38,
      "decode": 224.8,
      "taskTime": 2.5,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 3
     },
     "256k": {
      "acc": 73.3,
      "ci": [
       53.3,
       91.7
      ],
      "single": 78.6,
      "chain": 50.0,
      "list": 83.3,
      "n": 20,
      "solved": 14,
      "complete": true,
      "lost": 4,
      "gained": 3,
      "promptTokens": 248390.0,
      "coldTtft": 43.8,
      "prefill": 5702.0,
      "warmTtft": 0.62,
      "decode": 155.6,
      "taskTime": 3.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 5
     },
     "512k": {
      "acc": 35.0,
      "ci": [
       15.0,
       55.0
      ],
      "single": 28.6,
      "chain": 75.0,
      "list": 0.0,
      "n": 20,
      "solved": 7,
      "complete": true,
      "lost": 8,
      "gained": 0,
      "promptTokens": 493831.0,
      "coldTtft": 142.9,
      "prefill": 3469.0,
      "warmTtft": 1.2,
      "decode": 97.2,
      "taskTime": 5.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 11
     },
     "1m": {
      "acc": 30.0,
      "ci": [
       10.0,
       50.0
      ],
      "single": 35.7,
      "chain": 25.0,
      "list": 0.0,
      "n": 20,
      "solved": 6,
      "complete": true,
      "lost": 10,
      "gained": 1,
      "promptTokens": 986658.0,
      "coldTtft": 504.0,
      "prefill": 1961.0,
      "warmTtft": 1.96,
      "decode": 55.8,
      "taskTime": 9.7,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 10
     }
    },
    "skipped": null,
    "depth": {
     "32k": [
      100.0,
      100.0,
      33.3,
      100.0,
      66.7
     ],
     "128k": [
      100.0,
      66.7,
      100.0,
      66.7,
      66.7
     ],
     "256k": [
      100.0,
      100.0,
      66.7,
      66.7,
      66.7
     ],
     "512k": [
      0.0,
      0.0,
      0.0,
      100.0,
      33.3
     ],
     "1m": [
      33.3,
      33.3,
      50.0,
      33.3,
      33.3
     ]
    },
    "largest": "1m"
   },
   {
    "id": "cloud-claude-opus-55-longctx",
    "model": "cloud-claude-opus-55",
    "name": "Claude Opus 5.5",
    "variant": "cloud · effort high",
    "vendor": "anthropic",
    "engine": "cloud",
    "setup": {
     "en": "GitHub Copilot · long-context tier · effort high",
     "zh": "GitHub Copilot · 长上下文档位 · 推理强度 high"
    },
    "running": false,
    "closedBook": null,
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 70690.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 3.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 212405.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 4.5,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 408194.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 5.3,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 784943.0,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 7.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": {
     "1m": "Claude counts the 1M dump as 1.54M tokens; its budget is 952K"
    },
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "512k"
   },
   {
    "id": "cloud-gemini-4-neon-longctx",
    "model": "cloud-gemini-4-neon",
    "name": "Gemini 4 Neon",
    "variant": "cloud · effort high",
    "vendor": "google",
    "engine": "cloud",
    "setup": {
     "en": "GitHub Copilot · long-context tier · effort high",
     "zh": "GitHub Copilot · 长上下文档位 · 推理强度 high"
    },
    "running": false,
    "closedBook": null,
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 49233.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 10.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 146744.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 11.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 280274.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 13.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 540181.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 21.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": {
     "1m": "The API rejected the 1M request (400 invalid request body)"
    },
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "512k"
   },
   {
    "id": "glm53flash-longctx",
    "model": "glm53flash-q2-2gpu",
    "name": "GLM-5.3-Flash",
    "variant": "Q2 · both GPUs",
    "vendor": "zai",
    "engine": "llama.cpp",
    "setup": {
     "en": "Both GPUs · up to 512K (1M doesn't fit) · no MTP drafter",
     "zh": "双卡 · 最多 512K（1M 装不下）· 不开 MTP 草稿"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 169.0,
     "coldTtft": 0.8,
     "prefill": 222.0,
     "warmTtft": 0.25,
     "decode": 70.7,
     "taskTime": 1.9,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 92.9,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 27811.0,
      "coldTtft": 18.1,
      "prefill": 1531.0,
      "warmTtft": 0.55,
      "decode": 72.3,
      "taskTime": 1.6,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 99.3,
      "ci": [
       97.9,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 92.9,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 1,
      "promptTokens": 113042.0,
      "coldTtft": 81.9,
      "prefill": 1381.0,
      "warmTtft": 0.66,
      "decode": 62.3,
      "taskTime": 2.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 78.0,
      "ci": [
       58.6,
       94.3
      ],
      "single": 78.6,
      "chain": 75.0,
      "list": 80.4,
      "n": 20,
      "solved": 14,
      "complete": true,
      "lost": 6,
      "gained": 1,
      "promptTokens": 231131.0,
      "coldTtft": 194.3,
      "prefill": 1191.0,
      "warmTtft": 0.81,
      "decode": 53.4,
      "taskTime": 2.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 4
     },
     "512k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 100.0,
      "chain": 75.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 1,
      "promptTokens": 458625.0,
      "coldTtft": 489.0,
      "prefill": 938.0,
      "warmTtft": 1.22,
      "decode": 41.0,
      "taskTime": 3.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 1
     }
    },
    "skipped": {
     "1m": "1M needs ~14 GiB more KV cache, which would leave the RTX 5090 under 4 GB free"
    },
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      66.7
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      33.3,
      66.7
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "512k"
   },
   {
    "id": "inkling2mini-longctx",
    "model": "inkling2mini-5090",
    "name": "Inkling-2-Mini",
    "variant": "Q4 (US reference)",
    "vendor": "tml",
    "engine": "llama.cpp",
    "setup": {
     "en": "RTX PRO 6000 · native 1M context",
     "zh": "RTX PRO 6000 · 原生 1M 上下文"
    },
    "running": false,
    "closedBook": {
     "acc": 0.0,
     "ci": [
      0.0,
      0.0
     ],
     "single": 0.0,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 0,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 189.0,
     "coldTtft": 0.3,
     "prefill": 845.0,
     "warmTtft": 0.17,
     "decode": 124.8,
     "taskTime": 5.8,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 36277.0,
      "coldTtft": 5.9,
      "prefill": 6217.0,
      "warmTtft": 0.44,
      "decode": 108.8,
      "taskTime": 2.3,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 92.9,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 145848.0,
      "coldTtft": 36.0,
      "prefill": 4103.0,
      "warmTtft": 0.95,
      "decode": 86.7,
      "taskTime": 3.5,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "256k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 0,
      "promptTokens": 300521.0,
      "coldTtft": 108.9,
      "prefill": 2776.0,
      "warmTtft": 1.56,
      "decode": 66.6,
      "taskTime": 6.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "512k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 100.0,
      "chain": 75.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": 1,
      "gained": 0,
      "promptTokens": 598774.0,
      "coldTtft": 370.4,
      "prefill": 1623.0,
      "warmTtft": 2.8,
      "decode": 44.6,
      "taskTime": 7.2,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 1
     }
    },
    "skipped": {
     "1m": "needs 1212853 tokens > n_ctx 1048576"
    },
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      66.7
     ],
     "256k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "512k"
   },
   {
    "id": "cloud-gpt-6-astra-longctx",
    "model": "cloud-gpt-6-astra",
    "name": "GPT-6 Astra",
    "variant": "cloud · effort high",
    "vendor": "openai",
    "engine": "cloud",
    "setup": {
     "en": "GitHub Copilot · long-context tier · effort high",
     "zh": "GitHub Copilot · 长上下文档位 · 推理强度 high"
    },
    "running": false,
    "closedBook": null,
    "bySize": {
     "32k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 42727.5,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 7.1,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 85.0,
      "ci": [
       70.0,
       100.0
      ],
      "single": 92.9,
      "chain": 50.0,
      "list": 100.0,
      "n": 20,
      "solved": 17,
      "complete": true,
      "lost": 3,
      "gained": 0,
      "promptTokens": 128015.0,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 7.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 3
     },
     "256k": {
      "acc": 75.0,
      "ci": [
       55.0,
       95.0
      ],
      "single": 85.7,
      "chain": 25.0,
      "list": 100.0,
      "n": 20,
      "solved": 15,
      "complete": true,
      "lost": 5,
      "gained": 0,
      "promptTokens": 246885.0,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 10.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 5
     },
     "512k": {
      "acc": 90.0,
      "ci": [
       75.0,
       100.0
      ],
      "single": 92.9,
      "chain": 75.0,
      "list": 100.0,
      "n": 20,
      "solved": 18,
      "complete": true,
      "lost": 2,
      "gained": 0,
      "promptTokens": 475528.0,
      "coldTtft": null,
      "prefill": null,
      "warmTtft": null,
      "decode": null,
      "taskTime": 16.9,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 2
     }
    },
    "skipped": {
     "1m": "937K tokens; its budget is 922K"
    },
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "128k": [
      50.0,
      100.0,
      100.0,
      100.0,
      100.0
     ],
     "256k": [
      66.7,
      100.0,
      100.0,
      66.7,
      100.0
     ],
     "512k": [
      100.0,
      100.0,
      100.0,
      66.7,
      100.0
     ]
    },
    "largest": "512k"
   },
   {
    "id": "flashnext-q4-longctx-native",
    "model": "flashnext-q4-1gpu-medium",
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q4 · effort medium",
    "vendor": "qwen",
    "engine": "llama.cpp",
    "setup": {
     "en": "RTX PRO 6000 · native 256K, no YaRN",
     "zh": "RTX PRO 6000 · 原生 256K，不开 YaRN"
    },
    "running": false,
    "closedBook": {
     "acc": 5.0,
     "ci": [
      0.0,
      15.0
     ],
     "single": 7.1,
     "chain": 0.0,
     "list": 0.0,
     "n": 20,
     "solved": 1,
     "complete": true,
     "lost": null,
     "gained": null,
     "promptTokens": 172.0,
     "coldTtft": 0.5,
     "prefill": 411.0,
     "warmTtft": 0.17,
     "decode": 162.4,
     "taskTime": 2.4,
     "errors": 0,
     "truncated": 0,
     "formatMisses": 0
    },
    "bySize": {
     "32k": {
      "acc": 95.0,
      "ci": [
       85.0,
       100.0
      ],
      "single": 92.9,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 19,
      "complete": true,
      "lost": null,
      "gained": null,
      "promptTokens": 30376.0,
      "coldTtft": 7.3,
      "prefill": 4171.0,
      "warmTtft": 0.38,
      "decode": 178.4,
      "taskTime": 1.4,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     },
     "128k": {
      "acc": 100.0,
      "ci": [
       100.0,
       100.0
      ],
      "single": 100.0,
      "chain": 100.0,
      "list": 100.0,
      "n": 20,
      "solved": 20,
      "complete": true,
      "lost": 0,
      "gained": 1,
      "promptTokens": 122044.0,
      "coldTtft": 29.8,
      "prefill": 4116.0,
      "warmTtft": 0.53,
      "decode": 142.4,
      "taskTime": 1.8,
      "errors": 0,
      "truncated": 0,
      "formatMisses": 0
     }
    },
    "skipped": {
     "256k": "needs 264837 tokens > n_ctx 262144"
    },
    "depth": {
     "32k": [
      100.0,
      100.0,
      100.0,
      100.0,
      66.7
     ],
     "128k": [
      100.0,
      100.0,
      100.0,
      100.0,
      100.0
     ]
    },
    "largest": "128k"
   }
  ],
  "queued": []
 },
 "pelican": {
  "prompt": "Generate an animated SVG of a pelican riding a bicycle.",
  "system": "Reply with one complete, self-contained SVG file in a single ```svg code block. Animate it with SMIL (<animate>, <animateTransform>, <animateMotion>) or CSS keyframes inside the SVG. No JavaScript and no external files, fonts or links: the SVG will be shown in an <img> tag on a web page.",
  "perModel": 3,
  "credit": {
   "name": "Simon Willison",
   "url": "https://simonwillison.net/tags/pelican-riding-a-bicycle/"
  },
  "entries": [
   {
    "id": "flashnext-q5-2gpu-medium-pelican",
    "model": "flashnext-q5-2gpu-medium",
    "onBoard": true,
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q5 · both GPUs",
    "vendor": "qwen",
    "local": true,
    "where": "PRO 6000 + 5090",
    "effort": "medium",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/flashnext-q5-2gpu-medium-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 38.4,
      "tokens": 5240,
      "tps": 137.9
     },
     {
      "n": 2,
      "file": "data/pelican/flashnext-q5-2gpu-medium-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 38.5,
      "tokens": 5804,
      "tps": 151.1
     },
     {
      "n": 3,
      "file": "data/pelican/flashnext-q5-2gpu-medium-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 36.7,
      "tokens": 5596,
      "tps": 153.1
     }
    ]
   },
   {
    "id": "qwen38-27b-max-pelican",
    "model": "qwen38-27b-max",
    "onBoard": true,
    "name": "Qwen3.8-27B",
    "variant": "dense · effort xhigh",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "effort": "xhigh",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/qwen38-27b-max-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 230.0,
      "tokens": 29591,
      "tps": 128.8
     },
     {
      "n": 2,
      "file": "data/pelican/qwen38-27b-max-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 320.8,
      "tokens": 39968,
      "tps": 124.7
     },
     {
      "n": 3,
      "file": "data/pelican/qwen38-27b-max-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 323.7,
      "tokens": 41077,
      "tps": 127.1
     }
    ]
   },
   {
    "id": "flashnext-q4-1gpu-medium-pelican",
    "model": "flashnext-q4-1gpu-medium",
    "onBoard": true,
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q4 · effort medium",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "effort": "medium",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/flashnext-q4-1gpu-medium-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 48.1,
      "tokens": 8030,
      "tps": 168.4
     },
     {
      "n": 2,
      "file": "data/pelican/flashnext-q4-1gpu-medium-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 43.9,
      "tokens": 7252,
      "tps": 165.6
     },
     {
      "n": 3,
      "file": "data/pelican/flashnext-q4-1gpu-medium-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 37.8,
      "tokens": 6459,
      "tps": 171.5
     }
    ]
   },
   {
    "id": "flashnext-q4-basalt-pelican",
    "model": "flashnext-q4-basalt",
    "onBoard": true,
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q4 · Basalt engine",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "effort": "medium",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/flashnext-q4-basalt-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 19.0,
      "tokens": 6895,
      "tps": 372.8
     },
     {
      "n": 2,
      "file": "data/pelican/flashnext-q4-basalt-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 13.4,
      "tokens": 5526,
      "tps": 414.3
     },
     {
      "n": 3,
      "file": "data/pelican/flashnext-q4-basalt-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 18.4,
      "tokens": 6721,
      "tps": 366.2
     }
    ]
   },
   {
    "id": "deepseek41-1214-stq25-basalt-pelican",
    "model": "deepseek41-1214-stq25-basalt",
    "onBoard": true,
    "name": "DeepSeek-V4.1-Flash-1214",
    "variant": "STQ-2.5 · Basalt engine",
    "vendor": "deepseek",
    "local": true,
    "where": "2 GPUs + RAM + NVMe",
    "effort": "low",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/deepseek41-1214-stq25-basalt-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 271.1,
      "tokens": 17688,
      "tps": 65.5
     },
     {
      "n": 2,
      "file": "data/pelican/deepseek41-1214-stq25-basalt-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 263.2,
      "tokens": 17032,
      "tps": 64.7
     },
     {
      "n": 3,
      "file": "data/pelican/deepseek41-1214-stq25-basalt-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 285.3,
      "tokens": 19050,
      "tps": 66.8
     }
    ]
   },
   {
    "id": "qwen38-27b-basalt-pelican",
    "model": "qwen38-27b-basalt",
    "onBoard": true,
    "name": "Qwen3.8-27B",
    "variant": "NVFP4 · Basalt engine",
    "vendor": "qwen",
    "local": true,
    "where": "RTX 5090",
    "effort": "medium",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/qwen38-27b-basalt-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 23.6,
      "tokens": 6866,
      "tps": 291.3
     },
     {
      "n": 2,
      "file": "data/pelican/qwen38-27b-basalt-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 22.1,
      "tokens": 6155,
      "tps": 279.4
     },
     {
      "n": 3,
      "file": "data/pelican/qwen38-27b-basalt-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 52.0,
      "tokens": 13564,
      "tps": 260.9
     }
    ]
   },
   {
    "id": "glm53flash-q2-2gpu-pelican",
    "model": "glm53flash-q2-2gpu",
    "onBoard": true,
    "name": "GLM-5.3-Flash",
    "variant": "Q2 · both GPUs",
    "vendor": "zai",
    "local": true,
    "where": "PRO 6000 + 5090",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/glm53flash-q2-2gpu-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 213.3,
      "tokens": 20508,
      "tps": 96.4
     },
     {
      "n": 2,
      "file": "data/pelican/glm53flash-q2-2gpu-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 121.4,
      "tokens": 11738,
      "tps": 96.9
     },
     {
      "n": 3,
      "file": "data/pelican/glm53flash-q2-2gpu-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 200.2,
      "tokens": 18992,
      "tps": 95.0
     }
    ]
   },
   {
    "id": "deepseek41-basalt-pelican",
    "model": "deepseek41-basalt",
    "onBoard": true,
    "name": "DeepSeek-V4.1-Flash",
    "variant": "IQ1_M · Basalt engine",
    "vendor": "deepseek",
    "local": true,
    "where": "2 GPUs + RAM + NVMe",
    "effort": "low",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/deepseek41-basalt-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 183.7,
      "tokens": 21006,
      "tps": 115.3
     },
     {
      "n": 2,
      "file": "data/pelican/deepseek41-basalt-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 71.5,
      "tokens": 10720,
      "tps": 150.0
     },
     {
      "n": 3,
      "file": "data/pelican/deepseek41-basalt-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 51.9,
      "tokens": 7863,
      "tps": 151.5
     }
    ]
   },
   {
    "id": "deepseek41-coder-6000-pelican",
    "model": "deepseek41-coder-6000",
    "onBoard": true,
    "name": "DeepSeek-V4.1-Flash Coder",
    "variant": "half the experts pruned",
    "vendor": "deepseek",
    "local": true,
    "where": "RTX PRO 6000 + SSD",
    "effort": "low",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "not well-formed XML (not well-formed (invalid token): line 183, column 11)",
      "seconds": 144.1,
      "tokens": 13226,
      "tps": 92.0
     },
     {
      "n": 2,
      "file": "data/pelican/deepseek41-coder-6000-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 142.7,
      "tokens": 12233,
      "tps": 85.8
     },
     {
      "n": 3,
      "file": "data/pelican/deepseek41-coder-6000-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 147.3,
      "tokens": 13896,
      "tps": 94.4
     }
    ]
   },
   {
    "id": "qwen4-35b-a3b-basalt-pelican",
    "model": "qwen4-35b-a3b-basalt",
    "onBoard": true,
    "name": "Qwen4-35B-A3B",
    "variant": "NVFP4 · Basalt (DFlash 2)",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/qwen4-35b-a3b-basalt-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 16.6,
      "tokens": 8395,
      "tps": 514.6
     },
     {
      "n": 2,
      "file": "data/pelican/qwen4-35b-a3b-basalt-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 34.0,
      "tokens": 16538,
      "tps": 489.8
     },
     {
      "n": 3,
      "file": "data/pelican/qwen4-35b-a3b-basalt-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 24.8,
      "tokens": 11625,
      "tps": 472.5
     }
    ]
   },
   {
    "id": "inkling2mini-5090-pelican",
    "model": "inkling2mini-5090",
    "onBoard": true,
    "name": "Inkling-2-Mini",
    "variant": "Q4 (US reference)",
    "vendor": "tml",
    "local": true,
    "where": "RTX PRO 6000",
    "effort": null,
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/inkling2mini-5090-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 224.2,
      "tokens": 27184,
      "tps": 121.3
     },
     {
      "n": 2,
      "file": "data/pelican/inkling2mini-5090-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 255.8,
      "tokens": 30534,
      "tps": 119.4
     },
     {
      "n": 3,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "ran out of tokens before the SVG was complete",
      "seconds": 277.2,
      "tokens": 32768,
      "tps": 118.3
     }
    ]
   },
   {
    "id": "qwen36-35b-a3b-mtp-pelican",
    "model": "qwen36-35b-a3b-mtp",
    "onBoard": true,
    "name": "Qwen3.6-35B-A3B",
    "variant": "thinking + MTP",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "effort": null,
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/qwen36-35b-a3b-mtp-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 17.6,
      "tokens": 6067,
      "tps": 347.9
     },
     {
      "n": 2,
      "file": "data/pelican/qwen36-35b-a3b-mtp-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 34.4,
      "tokens": 10852,
      "tps": 316.1
     },
     {
      "n": 3,
      "file": "data/pelican/qwen36-35b-a3b-mtp-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 33.5,
      "tokens": 10191,
      "tps": 305.2
     }
    ]
   },
   {
    "id": "glm53slim-hybrid-low-pelican",
    "model": "glm53slim-hybrid-low",
    "onBoard": false,
    "name": "GLM-5.3",
    "variant": "SLIM IQ2_M · GPUs + RAM",
    "vendor": "zai",
    "local": true,
    "where": "2 GPUs + RAM",
    "effort": "low",
    "complete": false,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "ran out of tokens before the SVG was complete",
      "seconds": 4865.5,
      "tokens": 49152,
      "tps": 10.2
     }
    ]
   },
   {
    "id": "glm53slim-hybrid-pelican",
    "model": "glm53slim-hybrid",
    "onBoard": true,
    "name": "GLM-5.3",
    "variant": "SLIM IQ2_M · GPUs + RAM",
    "vendor": "zai",
    "local": true,
    "where": "2 GPUs + RAM",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "ran out of tokens before the SVG was complete",
      "seconds": 3158.5,
      "tokens": 32768,
      "tps": 10.6
     },
     {
      "n": 2,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "ran out of tokens before the SVG was complete",
      "seconds": 3089.7,
      "tokens": 32768,
      "tps": 10.6
     },
     {
      "n": 3,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "ran out of tokens before the SVG was complete",
      "seconds": 3238.6,
      "tokens": 32768,
      "tps": 10.1
     }
    ]
   },
   {
    "id": "ling31flash-hybrid-pelican",
    "model": "ling31flash-hybrid",
    "onBoard": true,
    "name": "Ling-3.1-flash",
    "variant": "IQ2_M · GPUs + RAM",
    "vendor": "ant",
    "local": true,
    "where": "2 GPUs + RAM",
    "effort": null,
    "complete": false,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "ran out of tokens before the SVG was complete",
      "seconds": 4332.5,
      "tokens": 32768,
      "tps": 7.6
     },
     {
      "n": 2,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "the request timed out",
      "seconds": 5400.2,
      "tokens": null,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gpt-6-astra-max-pelican",
    "model": "cloud-gpt-6-astra-max",
    "onBoard": true,
    "name": "GPT-6 Astra",
    "variant": "cloud · effort max",
    "vendor": "openai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "max",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gpt-6-astra-max-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 416.0,
      "tokens": 17930,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gpt-6-astra-max-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 257.4,
      "tokens": 11514,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gpt-6-astra-max-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 312.5,
      "tokens": 13860,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gpt-63-astra-max-pelican",
    "model": "cloud-gpt-63-astra-max",
    "onBoard": true,
    "name": "GPT-6.3 Astra",
    "variant": "cloud · effort max",
    "vendor": "openai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "max",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gpt-63-astra-max-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 688.4,
      "tokens": 39045,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gpt-63-astra-max-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 710.2,
      "tokens": 42820,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gpt-63-astra-max-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 785.0,
      "tokens": 45929,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gemini-4-neon-xhigh-pelican",
    "model": "cloud-gemini-4-neon-xhigh",
    "onBoard": true,
    "name": "Gemini 4 Neon",
    "variant": "cloud · effort xhigh",
    "vendor": "google",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "xhigh",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gemini-4-neon-xhigh-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 495.1,
      "tokens": 55765,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gemini-4-neon-xhigh-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 464.7,
      "tokens": 56716,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gemini-4-neon-xhigh-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 509.9,
      "tokens": 59986,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-claude-opus-55-max-pelican",
    "model": "cloud-claude-opus-55-max",
    "onBoard": true,
    "name": "Claude Opus 5.5",
    "variant": "cloud · effort max",
    "vendor": "anthropic",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "max",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "the provider's content filter blocked the reply",
      "seconds": 482.2,
      "tokens": 48000,
      "tps": null
     },
     {
      "n": 2,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "the provider's content filter blocked the reply",
      "seconds": 540.8,
      "tokens": 53818,
      "tps": null
     },
     {
      "n": 3,
      "file": null,
      "ok": false,
      "animated": false,
      "problem": "the provider's content filter blocked the reply",
      "seconds": 487.4,
      "tokens": 48000,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gpt-62-sol-max-pelican",
    "model": "cloud-gpt-62-sol-max",
    "onBoard": true,
    "name": "GPT-6.2 Sol",
    "variant": "cloud · effort max",
    "vendor": "openai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "max",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gpt-62-sol-max-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 108.1,
      "tokens": 14207,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gpt-62-sol-max-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 110.5,
      "tokens": 14933,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gpt-62-sol-max-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 127.1,
      "tokens": 17233,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gemini-4-hydrogen-xhigh-pelican",
    "model": "cloud-gemini-4-hydrogen-xhigh",
    "onBoard": true,
    "name": "Gemini 4 Hydrogen",
    "variant": "cloud · effort xhigh",
    "vendor": "google",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "xhigh",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gemini-4-hydrogen-xhigh-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 346.5,
      "tokens": 52872,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gemini-4-hydrogen-xhigh-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 294.2,
      "tokens": 46434,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gemini-4-hydrogen-xhigh-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 353.1,
      "tokens": 53560,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-claude-haiku-55-pelican",
    "model": "cloud-claude-haiku-55",
    "onBoard": false,
    "name": "Claude Haiku 5.5",
    "variant": "cloud · effort high",
    "vendor": "anthropic",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-claude-haiku-55-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 56.5,
      "tokens": 9351,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-claude-haiku-55-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 26.9,
      "tokens": 5267,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-claude-haiku-55-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 41.6,
      "tokens": 9045,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-claude-opus-55-pelican",
    "model": "cloud-claude-opus-55",
    "onBoard": false,
    "name": "Claude Opus 5.5",
    "variant": "cloud · effort high",
    "vendor": "anthropic",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-claude-opus-55-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 29.7,
      "tokens": 3518,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-claude-opus-55-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 32.4,
      "tokens": 3874,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-claude-opus-55-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 81.3,
      "tokens": 8845,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-claude-sonnet-55-pelican",
    "model": "cloud-claude-sonnet-55",
    "onBoard": false,
    "name": "Claude Sonnet 5.5",
    "variant": "cloud · effort high",
    "vendor": "anthropic",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-claude-sonnet-55-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 25.5,
      "tokens": 3161,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-claude-sonnet-55-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 23.0,
      "tokens": 3382,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-claude-sonnet-55-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 23.3,
      "tokens": 3398,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gpt-62-astra-pelican",
    "model": "cloud-gpt-62-astra",
    "onBoard": false,
    "name": "GPT-6.2 Astra",
    "variant": "cloud · effort high",
    "vendor": "openai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gpt-62-astra-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 94.4,
      "tokens": 5747,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gpt-62-astra-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 87.1,
      "tokens": 5616,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gpt-62-astra-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 91.6,
      "tokens": 5327,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gemini-38-flash-pelican",
    "model": "cloud-gemini-38-flash",
    "onBoard": false,
    "name": "Gemini 3.8 Flash",
    "variant": "cloud · effort high",
    "vendor": "google",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gemini-38-flash-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 242.1,
      "tokens": 33870,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gemini-38-flash-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 247.9,
      "tokens": 31492,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gemini-38-flash-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 253.1,
      "tokens": 37976,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-gemini-4-argon-pelican",
    "model": "cloud-gemini-4-argon",
    "onBoard": false,
    "name": "Gemini 4 Argon",
    "variant": "cloud · effort high",
    "vendor": "google",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "high",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-gemini-4-argon-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 228.2,
      "tokens": 18315,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-gemini-4-argon-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 206.5,
      "tokens": 16378,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-gemini-4-argon-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 263.1,
      "tokens": 21214,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-grok-47-pelican",
    "model": "cloud-grok-47",
    "onBoard": false,
    "name": "Grok 4.7",
    "variant": "cloud · effort medium",
    "vendor": "xai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "medium",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-grok-47-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 484.2,
      "tokens": 34293,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-grok-47-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 585.3,
      "tokens": 43459,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-grok-47-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 435.9,
      "tokens": 31064,
      "tps": null
     }
    ]
   },
   {
    "id": "cloud-mai-code-2-pelican",
    "model": "cloud-mai-code-2",
    "onBoard": false,
    "name": "MAI Code 2",
    "variant": "cloud · effort max",
    "vendor": "microsoft",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "effort": "max",
    "complete": true,
    "running": false,
    "attempts": [
     {
      "n": 1,
      "file": "data/pelican/cloud-mai-code-2-1.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 105.9,
      "tokens": 7326,
      "tps": null
     },
     {
      "n": 2,
      "file": "data/pelican/cloud-mai-code-2-2.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 143.6,
      "tokens": 9815,
      "tps": null
     },
     {
      "n": 3,
      "file": "data/pelican/cloud-mai-code-2-3.svg",
      "ok": true,
      "animated": true,
      "problem": null,
      "seconds": 117.5,
      "tokens": 8115,
      "tps": null
     }
    ]
   }
  ],
  "queued": []
 },
 "frontierGap": {
  "benchmarks": [
   {
    "key": "arc_agi2",
    "name": "ARC-AGI-2",
    "items": 40,
    "unit": "tasks solved",
    "about": "Abstract visual puzzles: infer the rule from a few example grids, then produce the output grid exactly (two tries per test grid). 40 of the 120 public evaluation tasks, the same for every model.",
    "url": "https://github.com/arcprize/ARC-AGI-2",
    "source": "ARC Prize, Apache-2.0"
   },
   {
    "key": "omniscience",
    "name": "AA-Omniscience",
    "items": 100,
    "unit": "answered correctly",
    "about": "Hard factual questions across science, software, finance, health, humanities and law. 100 questions of the public set whose answers are a number or a short name, graded by code; \"I don't know\" is allowed, and the index counts a wrong answer as -1.",
    "url": "https://huggingface.co/datasets/ArtificialAnalysis/AA-Omniscience-Public-v1.1",
    "source": "Artificial Analysis, Apache-2.0"
   }
  ],
  "runs": [
   {
    "id": "cloud-gemini-4-argon-gap",
    "model": "cloud-gemini-4-argon",
    "onBoard": false,
    "name": "Gemini 4 Argon",
    "variant": null,
    "vendor": "google",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "high",
      "otherEffort": 1,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 195.5,
      "medianTokens": 16037.5,
      "n": 40,
      "solved": 40,
      "score": 100.0,
      "ci": [
       91.2,
       100.0
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 52.4,
      "medianTokens": 2567.0,
      "n": 100,
      "correct": 33,
      "incorrect": 7,
      "idk": 60,
      "score": 33.0,
      "ci": [
       24.6,
       42.7
      ],
      "index": 26.0,
      "complete": true
     }
    }
   },
   {
    "id": "cloud-gpt-6-astra-gap",
    "model": "cloud-gpt-6-astra",
    "onBoard": false,
    "name": "GPT-6 Astra",
    "variant": null,
    "vendor": "openai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 74.8,
      "medianTokens": 5121.5,
      "n": 40,
      "solved": 39,
      "score": 98.8,
      "ci": [
       89.1,
       99.9
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 40.8,
      "medianTokens": 1539.0,
      "n": 100,
      "correct": 51,
      "incorrect": 9,
      "idk": 40,
      "score": 51.0,
      "ci": [
       41.3,
       60.6
      ],
      "index": 42.0,
      "complete": true
     }
    }
   },
   {
    "id": "cloud-claude-opus-55-gap",
    "model": "cloud-claude-opus-55",
    "onBoard": false,
    "name": "Claude Opus 5.5",
    "variant": null,
    "vendor": "anthropic",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 60.9,
      "medianTokens": 7651.0,
      "n": 40,
      "solved": 38,
      "score": 95.8,
      "ci": [
       84.7,
       99.0
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 14.3,
      "medianTokens": 1109.0,
      "n": 100,
      "correct": 55,
      "incorrect": 18,
      "idk": 27,
      "score": 55.0,
      "ci": [
       45.2,
       64.4
      ],
      "index": 37.0,
      "complete": true
     }
    }
   },
   {
    "id": "cloud-gpt-63-astra-gap",
    "model": "cloud-gpt-63-astra-max",
    "onBoard": true,
    "name": "GPT-6.3 Astra",
    "variant": "cloud · effort max",
    "vendor": "openai",
    "local": false,
    "where": "Cloud (GitHub Copilot)",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 41.0,
      "medianTokens": 3154.0,
      "n": 40,
      "solved": 38,
      "score": 95.0,
      "ci": [
       83.5,
       98.6
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 28.1,
      "medianTokens": 1062.0,
      "n": 100,
      "correct": 53,
      "incorrect": 16,
      "idk": 31,
      "score": 53.0,
      "ci": [
       43.3,
       62.5
      ],
      "index": 37.0,
      "complete": true
     }
    }
   },
   {
    "id": "deepseek41-1214-stq25-basalt-gap",
    "model": "deepseek41-1214-stq25-basalt",
    "onBoard": true,
    "name": "DeepSeek-V4.1-Flash-1214",
    "variant": "STQ-2.5 · Basalt engine",
    "vendor": "deepseek",
    "local": true,
    "where": "2 GPUs + RAM + NVMe",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 466.8,
      "medianTokens": 41427.0,
      "budget": 65536,
      "n": 40,
      "solved": 16,
      "score": 47.1,
      "ci": [
       32.6,
       62.1
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "low",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 61.6,
      "medianTokens": 4048.0,
      "budget": 32768,
      "n": 100,
      "correct": 35,
      "incorrect": 53,
      "idk": 12,
      "score": 35.0,
      "ci": [
       26.4,
       44.7
      ],
      "index": -18.0,
      "complete": true
     }
    }
   },
   {
    "id": "deepseek41-basalt-gap",
    "model": "deepseek41-basalt",
    "onBoard": true,
    "name": "DeepSeek-V4.1-Flash",
    "variant": "IQ1_M · Basalt engine",
    "vendor": "deepseek",
    "local": true,
    "where": "2 GPUs + RAM + NVMe",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 1,
      "medianSeconds": 331.6,
      "medianTokens": 50232.5,
      "budget": 65536,
      "n": 40,
      "solved": 9,
      "score": 25.8,
      "ci": [
       14.8,
       41.1
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "low",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 51.7,
      "medianTokens": 6345.5,
      "budget": 32768,
      "n": 100,
      "correct": 34,
      "incorrect": 54,
      "idk": 12,
      "score": 34.0,
      "ci": [
       25.5,
       43.7
      ],
      "index": -20.0,
      "complete": true
     }
    }
   },
   {
    "id": "flashnext-q4-basalt-gap",
    "model": "flashnext-q4-basalt",
    "onBoard": true,
    "name": "Qwen3.8-Flash-Next",
    "variant": "Q4 · Basalt engine",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "xhigh",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 193.7,
      "medianTokens": 52183.0,
      "budget": 65536,
      "n": 40,
      "solved": 9,
      "score": 25.8,
      "ci": [
       14.8,
       41.1
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "medium",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 7.8,
      "medianTokens": 2556.0,
      "budget": 32768,
      "n": 100,
      "correct": 29,
      "incorrect": 55,
      "idk": 16,
      "score": 29.0,
      "ci": [
       21.0,
       38.5
      ],
      "index": -26.0,
      "complete": true
     }
    }
   },
   {
    "id": "qwen38-27b-gap",
    "model": "qwen38-27b-max",
    "onBoard": true,
    "name": "Qwen3.8-27B",
    "variant": "dense · effort xhigh",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "xhigh",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 6,
      "medianSeconds": 573.9,
      "medianTokens": 68129.0,
      "budget": 65536,
      "rerunBudget": {
       "tokens": 98304,
       "n": 22
      },
      "n": 40,
      "solved": 8,
      "score": 23.8,
      "ci": [
       13.2,
       38.9
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "medium",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 17.5,
      "medianTokens": 2469.5,
      "budget": 32768,
      "n": 100,
      "correct": 15,
      "incorrect": 36,
      "idk": 49,
      "score": 15.0,
      "ci": [
       9.3,
       23.3
      ],
      "index": -21.0,
      "complete": true
     }
    }
   },
   {
    "id": "qwen4-35b-a3b-basalt-gap",
    "model": "qwen4-35b-a3b-basalt",
    "onBoard": true,
    "name": "Qwen4-35B-A3B",
    "variant": "NVFP4 · Basalt (DFlash 2)",
    "vendor": "qwen",
    "local": true,
    "where": "RTX PRO 6000",
    "running": false,
    "results": {
     "arc_agi2": {
      "effort": "xhigh",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 98.3,
      "medianTokens": 51787.0,
      "budget": 65536,
      "n": 40,
      "solved": 3,
      "score": 8.3,
      "ci": [
       3.0,
       20.9
      ],
      "complete": true
     },
     "omniscience": {
      "effort": "high",
      "otherEffort": 0,
      "errors": 0,
      "truncated": 0,
      "medianSeconds": 15.7,
      "medianTokens": 5434.0,
      "budget": 32768,
      "n": 100,
      "correct": 14,
      "incorrect": 10,
      "idk": 76,
      "score": 14.0,
      "ci": [
       8.5,
       22.1
      ],
      "index": 4.0,
      "complete": true
     }
    }
   }
  ],
  "queued": [],
  "reference": {
   "arc_agi2": {
    "label": "ARC Prize leaderboard (semi-private set)",
    "url": "https://arcprize.org/leaderboard",
    "scores": {
     "Claude Opus 5.5": 93.3,
     "GPT-6 Astra": 95.0,
     "Gemini 4 Argon": 91.3,
     "Qwen3.8-27B": 42.4
    }
   }
  }
 },
 "verdict": {
  "pick": "flashnext-q4-1gpu-medium",
  "en": "Qwen3.8-Flash-Next Q4 on the RTX PRO 6000 is the daily driver: top-tier quality (96.1 text core; 9 local setups score inside the leader's 95% interval, with Flash-Next Q5, Qwen3.8-27B max, Flash-Next Q4 Basalt, DeepSeek-V4.1 1214 STQ-2.5, Qwen3.8-27B Basalt, GLM-5.3-Flash Q2, Qwen3.8-27B and DeepSeek-V4.1 Basalt), fast (163 tok/s, 5.2 s per task; the only faster model in the top tier is Qwen3.8-27B Basalt), and it leaves the other GPU free for a second model. The same weights on the Basalt engine decode 1.7x faster at the same quality (text core 96.0, inside the pick's 95% interval; real-repo fixes, debugging and long sessions at least as good); this workstation has run it on Basalt since 26 Nov. Cloud references on the same tasks: Gemini 4 Neon (xhigh), GPT-6 Astra (max) and GPT-6.3 Astra (max) score 96.7 (inside the local pick's 95% interval); the local pick is ahead of Claude Opus 5.5 (max), GPT-6.2 Sol (max) and Gemini 4 Hydrogen (xhigh).",
  "zh": "主力：Qwen3.8-Flash-Next Q4，单卡 RTX PRO 6000。质量第一梯队（文本核心 96.1；有 9 个本地配置落在第一名的 95% 置信区间内，另外几个是 Flash-Next Q5、Qwen3.8-27B max、Flash-Next Q4 Basalt、DeepSeek-V4.1 1214 STQ-2.5、Qwen3.8-27B Basalt、GLM-5.3-Flash Q2、Qwen3.8-27B、DeepSeek-V4.1 Basalt），速度快（163 tok/s，单题 5.2 秒；第一梯队里比它快的其他模型只有 Qwen3.8-27B Basalt），另一张卡空出来跑第二个模型。同一套权重换 Basalt 引擎，解码快 1.7 倍，质量一样（文本核心 96.0，在主力的 95% 置信区间内；真实仓库修 bug、调试、长程都不比原来差），11 月 26 日起这台机器日常改用 Basalt。云端参照（同一套题）：Gemini 4 Neon (xhigh)、GPT-6 Astra (max)、GPT-6.3 Astra (max) 96.7 分（在本地主力的 95% 置信区间内），本地主力高于 Claude Opus 5.5 (max)、GPT-6.2 Sol (max)、Gemini 4 Hydrogen (xhigh)。",
  "headline": {
   "en": "Qwen3.8-Flash-Next Q4 on the RTX PRO 6000 is the daily driver: top-tier quality (96.1 text core) and fast (163 tok/s). Since 26 Nov it runs on the Basalt engine: the same weights at 282 tok/s, 1.7× llama.cpp.",
   "zh": "主力：Qwen3.8-Flash-Next Q4，单卡 RTX PRO 6000，质量第一梯队（文本核心 96.1），速度快（163 tok/s）。11 月 26 日起改用 Basalt 引擎：同一套权重 282 tok/s，是 llama.cpp 的 1.7 倍。"
  },
  "findings": [
   {
    "key": "engine",
    "tone": "recommended",
    "value": "1.7×",
    "unit": {
     "en": "decode",
     "zh": "生成"
    },
    "title": {
     "en": "Daily engine since 26 Nov: Basalt",
     "zh": "11 月 26 日起的日常引擎：Basalt"
    },
    "text": {
     "en": "Same weights: 282 tok/s (1.7× llama.cpp), 3.2 s per task, text core 96.0 vs 96.1; agentic results at least as good.",
     "zh": "同一套权重：282 tok/s（llama.cpp 的 1.7 倍），单题 3.2 秒，文本核心 96.0 对 96.1，Agent 任务不比原来差。"
    },
    "about": {
     "en": "Open-source (MIT), NVIDIA Blackwell GPUs only, and a fixed list of models in its own .basalt format. Audited here: it listens on 127.0.0.1 only, has no telemetry or update checks, and fetching URLs named in requests is turned off.",
     "zh": "开源（MIT），只支持 NVIDIA Blackwell 显卡和它列出的几个模型，用自己的 .basalt 格式。已在本机审查：只监听 127.0.0.1，没有遥测，不检查更新；请求里的网址已设为不读取。"
    },
    "link": {
     "url": "https://github.com/jesdga95/basalt",
     "label": {
      "en": "Project",
      "zh": "项目主页"
     }
    },
    "href": "#hardware"
   },
   {
    "key": "second-gpu",
    "tone": "recommended",
    "value": "193",
    "unit": "tok/s",
    "title": {
     "en": "Second model: Qwen3.8-27B on Basalt",
     "zh": "第二个模型：Qwen3.8-27B（Basalt）"
    },
    "text": {
     "en": "On the RTX 5090: 193 tok/s with Basalt's NVFP4 pack, text core 94.4, 3.7 s per task, 9/9 real-repo fixes.",
     "zh": "放在 RTX 5090 上，用 Basalt 的 NVFP4 权重包：193 tok/s，文本核心 94.4，单题 3.7 秒，真实仓库修 bug 9/9。"
    },
    "model": "qwen38-27b-basalt"
   },
   {
    "key": "max-vs-max",
    "tone": "note",
    "value": "−0.4",
    "unit": {
     "en": "pts",
     "zh": "分"
    },
    "title": {
     "en": "Our max vs the cloud's max",
     "zh": "本地最强对云端最强"
    },
    "text": {
     "en": "Qwen3.8-27B xhigh 96.3 vs GPT-6.3 Astra max 96.7 (tied with Gemini 4 Neon xhigh and GPT-6 Astra max): within noise. Behind on debugging (−10); on public hard benchmarks the cloud leads: ARC-AGI-2 100% vs 47% and AA-Omniscience 55% vs 35%.",
     "zh": "Qwen3.8-27B xhigh 96.3 对 GPT-6.3 Astra max 96.7（和 Gemini 4 Neon xhigh、GPT-6 Astra max 并列），差距在误差内。落后：调试（−10）。公开难题上云端领先：ARC-AGI-2 100% 对 47%，AA-Omniscience 55% 对 35%。"
    },
    "href": "#max-vs-max",
    "see": {
     "href": "#frontier-gap",
     "label": {
      "en": "Frontier gap ↑",
      "zh": "Frontier gap ↑"
     }
    }
   },
   {
    "key": "long-context",
    "tone": "works",
    "value": "14/20",
    "unit": {
     "en": "at 1M tokens",
     "zh": "1M token 时"
    },
    "title": {
     "en": "Solid to 512K, weaker at 1M",
     "zh": "512K 以内很稳，1M 时变弱"
    },
    "text": {
     "en": "Asked about a 986K-token code dump, the Q4 got 14 of 20 questions right (32K to 1M: 100 / 100 / 99 / 99 / 77%; closed book 10%). 3 of the misses were right answers without the required answer line. Reading the dump took 7.0 min on both GPUs with YaRN ×4; follow-up questions 1.9 s. On Basalt, the daily engine, the same weights got 17 of 20 on the RTX PRO 6000 alone, read the dump in 2.4 min and decoded 256 tok/s. Highest local score at 1M: DeepSeek-V4.1-Flash (Basalt) got 19 of 20 (99.3%, 9.6 min to read, 119 tok/s). Through GitHub Copilot at 512K: Claude Opus 5.5 20/20, Gemini 4 Neon 20/20, GPT-6 Astra 18/20 (2 without the answer line); 1M is over their prompt limits there.",
     "zh": "给 Q4 一份 986K token 的代码，20 题答对 14 题（32K 到 1M：100 / 100 / 99 / 99 / 77%；不给代码只答对 10%）。其中 3 题其实答对了，只是没按要求写答案行。双卡加 YaRN ×4，读完整份要 7.0 分钟，之后每个追问 1.9 秒。日常用的 Basalt 引擎上，同一套权重只用 RTX PRO 6000 一张卡答对 17 题，读完整份 2.4 分钟，生成 256 tok/s。本地 1M 最高分：DeepSeek-V4.1-Flash（Basalt）答对 19 题（99.3%，读入 9.6 分钟，生成 119 tok/s）。闭源模型经 GitHub Copilot，在 512K：Claude Opus 5.5 20/20、Gemini 4 Neon 20/20、GPT-6 Astra 18/20（2 题没写答案行）；1M 超出它们在 Copilot 上的长度上限。"
    },
    "href": "#long-context"
   },
   {
    "key": "effort",
    "tone": "avoid",
    "value": "86.5",
    "unit": {
     "en": "at xhigh",
     "zh": "xhigh 时"
    },
    "title": {
     "en": "More reasoning hurt the Q4",
     "zh": "Q4 思考强度开高反而变差"
    },
    "text": {
     "en": "Flash-Next Q4 at xhigh scored 86.5 vs 96.1 at medium; 2 answers hit the 64K-token cap. The 27B went the other way: 92.8 to 96.3.",
     "zh": "Flash-Next Q4 开到 xhigh 是 86.5 分，medium 是 96.1，有 2 道题写满了 64K token 上限。27B 正好相反：92.8 升到 96.3。"
    },
    "href": "#max-vs-max"
   },
   {
    "key": "giants",
    "tone": "avoid",
    "value": "3–22",
    "unit": "tok/s",
    "title": {
     "en": "Giant models in system RAM: too slow on llama.cpp",
     "zh": "放进内存的超大模型：llama.cpp 太慢"
    },
    "text": {
     "en": "MiniMax-M3.1-Flash 428B, DeepSeek-V4.1-Flash 748B, GLM-5.3 753B SLIM IQ2_M and GLM-5.3 753B IQ1_S decode 3–22 tok/s on both GPUs plus system RAM, at best about 1/7 of the Q4; the best score was MiniMax-M3.1-Flash's 78.3 on 24 tasks. Exception: on Basalt (peer mode + DSpark), DeepSeek-V4.1-Flash-1214 763B reached 62 tok/s (94.7 text core).",
     "zh": "MiniMax-M3.1-Flash 428B、DeepSeek-V4.1-Flash 748B、GLM-5.3 753B SLIM IQ2_M、GLM-5.3 753B IQ1_S 放在两张卡加内存上只有 3–22 tok/s，最快也只有 Q4 的 1/7 左右；分数最高的 MiniMax-M3.1-Flash 是 78.3（24 题）。例外：换 Basalt（peer 模式 + DSpark）后，DeepSeek-V4.1-Flash-1214 763B 跑到了 62 tok/s（文本核心 94.7）。"
    },
    "href": "#hardware"
   }
  ]
 },
 "methodology": [
  {
   "title": "Same tasks for every model",
   "body": "The headline score uses the first tasks of every suite (6 in most), intersected across models, so every model answers exactly the same 59 questions. Partial runs are scored on the subset they finished."
  },
  {
   "title": "Text core = ranking metric",
   "body": "Mean of the 8 text suites' scores (vision excluded, so text-only models compete on equal terms). 95% confidence intervals come from a task-level bootstrap; overlapping intervals mean the gap is noise."
  },
  {
   "title": "Graded by code, not by a judge model",
   "body": "Hidden unit tests, exact numeric answers, field-level JSON matching and real test suites. No LLM judge."
  },
  {
   "title": "Agentic suites are separate",
   "body": "Real-repo bug fixes, debugging and long sessions run real tools in scratch clones with a sandbox that blocks network, child processes and writes outside the working copy. They are reported apart from the core score."
  },
  {
   "title": "Long context to 1M tokens",
   "body": "One dump of real code per size (30K to 986K tokens) and the same 20 questions at every size, their answers at the same relative depths: look-ups, chains of constants planted far apart, and lists of tagged files (F1). A closed-book run of the same questions shows what guessing earns. A size runs only if the dump plus a fixed 16,384-token answer budget fits the setup's context, counted by the server's own tokenizer. Qwen3.8 models go past their trained 262K tokens with YaRN ×4."
  },
  {
   "title": "Speed is measured on this PC",
   "body": "Decode = short prompts with the model's speculative decoding on; first output = median time until the first answer token or tool call of a core task, after any thinking; prefill and TTFT measured at 8K-117K tokens of context; task time = median wall time per core task, thinking included."
  },
  {
   "title": "Private data stays private",
   "body": "The tasks come from the owner's real work, so only aggregate scores are published here: no prompts, answers, task ids, account or institution names."
  },
  {
   "title": "Cloud references",
   "body": "Claude Opus 5.5, GPT-6 Astra, GPT-6.2 Sol, Gemini 4 Neon and Gemini 4 Hydrogen answer the same tasks through the GitHub Copilot CLI at their highest reasoning effort (max; xhigh for Gemini, its top setting) with built-in tools off (published now: Gemini 4 Neon (xhigh), GPT-6 Astra (max), GPT-6.3 Astra (max), Claude Opus 5.5 (max), GPT-6.2 Sol (max), Gemini 4 Hydrogen (xhigh)). Each task's own tools are given to the model over MCP and run by the same harness and graders. They are references, not ranked with the local setups, and their speed is not comparable."
  },
  {
   "title": "Pelican on a bicycle",
   "body": "Simon Willison's informal test, animated: every model gets the same prompt (\"Generate an animated SVG of a pelican riding a bicycle\") at its board settings, 3 tries each, and every try is shown. The code only checks that the reply is a well-formed SVG that draws and animates; whether it looks like a pelican on a bicycle is for you to judge. Not part of any score."
  },
  {
   "title": "Our max vs their max",
   "body": "The comparison pits the best local result at the highest reasoning effort our models accept (Qwen3.8: xhigh) against the best cloud reference at its highest effort, suite by suite, on the same questions and graders. Local max runs get a 65,536-token output budget per reply (32,768 for the other local runs) so long xhigh reasoning isn't cut off; the cloud CLI sets its own."
  },
  {
   "title": "Frontier gap: public hard benchmarks",
   "body": "Our own tasks are saturated (the best local and cloud models both score about 96), so two public benchmarks that the closed frontier models still lead run on the same harness. ARC-AGI-2: 40 of the 120 public evaluation puzzles (fixed seed), exact grid match, two attempts per test as in the official pass@2. AA-Omniscience: 100 of the 300 public questions whose answer is a number or a short name, 5 per request, \"I don't know\" allowed; graded by code (numbers within 1%, names by normalized match), and a wrong answer costs a point in the index, so this is not the official judge-graded score. Cloud models run at effort high (the CLI drops replies after about 10 minutes); local models at xhigh with a 65,536-token budget for ARC (a model's tasks that hit it may be rerun with a larger budget, listed under its bar) and at medium for Omniscience. Errors, time-outs and cut-off replies count as wrong. The sets are public, so training contamination is possible. Gemini 4 Argon reviewed the plan."
  }
 ]
};
