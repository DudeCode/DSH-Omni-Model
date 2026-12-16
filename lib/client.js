window.__ModuleLoader__.load({id:`dsh-omni-model`,factory:require=>{var module={exports:{}};var exports=module.exports;Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});
const {useEffect}=require('react');
function providerRank(id){if(id==='deepseek-account')return 0;if(id==='deepseek-official')return 1;return 2}
function orderGroups(groups){return [...groups].sort((a,b)=>providerRank(a.id)-providerRank(b.id)||String(a.name).localeCompare(String(b.name)))}

// Aggregate flat provider groups into model-first entries.
// entry = { key, name, badge?, reasoning?, items:[{providerId,providerName,model}], hasReasoning }
function cleanModelName(value){return String(value??'').split(/[·•|]/)[0].replace(/\s*[（(][^）)]*[）)]\s*$/,'').trim()}
const OPENROUTER_MODELS=[{"id":"stealth/tinsel-alpha","name":"Tinsel Alpha"},{"id":"qwen/qwen4-35b-a3b","name":"Qwen4 35B A3B"},{"id":"minimax/minimax-m4","name":"MiniMax M4"},{"id":"~recursive/flint-latest","name":"Flint Latest"},{"id":"recursive/flint-v1.1","name":"Flint 1.1"},{"id":"z-ai/glm-5.4","name":"GLM 5.4"},{"id":"amazon/ergo-1.0","name":"Amazon Ergo"},{"id":"scaledown/toolcall","name":"Toolcall"},{"id":"~google/gemini-hydrogen-latest","name":"Gemini Hydrogen Latest"},{"id":"~google/gemini-carbon-latest","name":"Gemini Carbon Latest"},{"id":"~google/gemini-neon-latest","name":"Gemini Neon Latest"},{"id":"~moonshotai/kimi-pro-latest","name":"Kimi Pro Latest"},{"id":"stepfun/step-5","name":"Step 5"},{"id":"inclusionai/lingsante-3.1-air-vl","name":"LingSante 3.1 Air VL"},{"id":"inclusionai/ling-3.2-air","name":"Ling 3.2 Air"},{"id":"upstage/solar-mini-4-5","name":"Solar Mini 4.5"},{"id":"upstage/solar-pro-4-contributor","name":"Solar Pro 4 Contributor"},{"id":"xiaomi/mimo-v2.6-flash-mopd","name":"MiMo-V2.6-Flash-MOPD"},{"id":"thinkingmachines/inkling-2-mini","name":"Inkling 2 Mini"},{"id":"radixark/daisyrose-27b","name":"DaisyRose 27B"},{"id":"mistralai/pixtral-large-2502","name":"Pixtral Large 2502"},{"id":"google/gemini-4-neon","name":"Gemini 4 Neon"},{"id":"openai/gpt-6.2-astra-pro","name":"GPT-6.2 Astra Pro"},{"id":"openai/gpt-6.2-astra","name":"GPT-6.2 Astra"},{"id":"openai/gpt-6.2-sol-pro","name":"GPT-6.2 Sol Pro"},{"id":"openai/gpt-6.2-sol","name":"GPT-6.2 Sol"},{"id":"tencent/hy4-flash","name":"Hy4 flash"},{"id":"qwen/qwen4-max","name":"Qwen4 Max"},{"id":"google/gemini-4-hydrogen","name":"Gemini 4 Hydrogen"},{"id":"baidu/ernie-5.5-flash-preview","name":"ERNIE-5.5-Flash-Preview"},{"id":"baidu/ernie-light-dt-1.0-intl","name":"ERNIE-Light-DT-1.0"},{"id":"google/gemini-4-carbon","name":"Gemini 4 Carbon"},{"id":"thinkingmachines/inkling-2-small","name":"Inkling 2 Small"},{"id":"anthropic/claude-fable-5.2","name":"Claude Fable 5.2"},{"id":"meta/muse-ember","name":"Muse Ember"},{"id":"anthropic/claude-mythos-5.2","name":"Claude Mythos 5.2"},{"id":"liquid/lfm-3-1.7b","name":"LFM3-1.7B"},{"id":"google/gemini-omni-1.2-flash","name":"Gemini Omni 1.2 Flash"},{"id":"kt/midm-k-3.0-pro","name":"Mi:dm K 3.0 Pro"},{"id":"google/gemini-omni-1.1-flash","name":"Gemini Omni 1.1 Flash"},{"id":"ricursiveai/ripple-65b-preview","name":"Ripple 65B Preview"},{"id":"tencent/hy4","name":"Hy4"},{"id":"motif-technologies/motif-3","name":"Motif 3"},{"id":"z-ai/glm-5.3-flashx-legal","name":"GLM 5.3 FlashX Legal"},{"id":"openai/gpt-5.6-cyber","name":"GPT-5.6 Cyber"},{"id":"anthropic/claude-mythos-5","name":"Claude Mythos 5"},{"id":"anthropic/claude-mythos-5.1","name":"Claude Mythos 5.1"},{"id":"particle-ai/particle-1","name":"Particle-1"},{"id":"openai/gpt-6.1-terra-pro","name":"GPT-6.1 Terra Pro"},{"id":"openai/gpt-6.1-terra","name":"GPT-6.1 Terra"},{"id":"moonshotai/kimi-k3.1-pro","name":"Kimi K3.1 Pro"},{"id":"minimax/minimax-m3.1-flash","name":"MiniMax M3.1 Flash"},{"id":"deepseek/deepseek-v4.1-flash-1017","name":"DeepSeek V4.1 Flash 1017"},{"id":"elorian/glimpse","name":"Glimpse"},{"id":"reflection/beam-1.0-501b-a23b","name":"Beam 1.0 501B A23B"},{"id":"prism-ml/ternary-bonsai-2-9b","name":"Ternary Bonsai 2 9B"},{"id":"meta/muse-spark-open","name":"Muse Spark Open"},{"id":"nvidia/nemotron-3.5-super-vl","name":"Nemotron 3.5 Super VL"},{"id":"~unbiased/pareto-latest","name":"Pareto Latest"},{"id":"liquid/lfm-2.5-24b-a2b","name":"LFM2.5-24B-A2B"},{"id":"google/gemini-4-argon","name":"Gemini 4 Argon"},{"id":"scaledown/summarize","name":"Summarize"},{"id":"scaledown/extract","name":"Extract"},{"id":"meta/muse-wonder","name":"Muse Wonder"},{"id":"anthropic/claude-haiku-5.5","name":"Claude Haiku 5.5"},{"id":"google/gemini-nano-banana-2.1","name":"Nano Banana 2.1"},{"id":"mistralai/mistral-large-4-0","name":"Mistral Large 4"},{"id":"inclusionai/ling-3.1-flash","name":"Ling 3.1 Flash"},{"id":"openai/gpt-6.1-sol-pro","name":"GPT-6.1 Sol Pro"},{"id":"openai/gpt-6.1-sol","name":"GPT-6.1 Sol"},{"id":"anthropic/claude-sonnet-5.5","name":"Claude Sonnet 5.5"},{"id":"perceptron/perceptron-mk1.5","name":"Perceptron Mk1.5"},{"id":"fireworks/ember-1","name":"Ember-1"},{"id":"z-ai/glm-5.3-prime","name":"GLM 5.3 Prime"},{"id":"qwen/qwen3.8-max-prime","name":"Qwen3.8 Max Prime"},{"id":"aion-labs/aion-3.5-mini","name":"Aion 3.5 Mini"},{"id":"aion-labs/aion-3.5","name":"Aion 3.5"},{"id":"cohere/command-a-plus","name":"Command A+"},{"id":"openai/gpt-6-luna-pro","name":"GPT-6 Luna Pro"},{"id":"openai/gpt-6-luna","name":"GPT-6 Luna"},{"id":"openai/gpt-6-sol-pro","name":"GPT-6 Sol Pro"},{"id":"openai/gpt-6-sol","name":"GPT-6 Sol"},{"id":"anthropic/claude-opus-5.5","name":"Claude Opus 5.5"},{"id":"xiaomi/mimo-v2.6-pro-ultraspeed","name":"MiMo-V2.6-Pro-UltraSpeed"},{"id":"xiaomi/mimo-v2.6-flash","name":"MiMo-V2.6-Flash"},{"id":"xiaomi/mimo-v2.6-pro","name":"MiMo-V2.6-Pro"},{"id":"x-ai/grok-4.7","name":"Grok 4.7"},{"id":"qwen/qwen3.8-omni-flash","name":"Qwen3.8 Omni Flash"},{"id":"prism-ml/ternary-bonsai-2-27b","name":"Ternary Bonsai 2 27B"},{"id":"z-ai/glm-5.3-flashx","name":"GLM 5.3 FlashX"},{"id":"~deepseek/deepseek-pro-latest","name":"DeepSeek Pro Latest"},{"id":"~deepseek/deepseek-flash-latest","name":"DeepSeek Flash Latest"},{"id":"inference-net/schematron-v2-turbo","name":"Schematron V2 Turbo"},{"id":"inference-net/schematron-v2-small","name":"Schematron V2 Small"},{"id":"~openai/gpt-astra-latest","name":"GPT Astra Latest"},{"id":"~openai/gpt-sol-latest","name":"GPT Sol Latest"},{"id":"~openai/gpt-terra-latest","name":"GPT Terra Latest"},{"id":"~openai/gpt-luna-latest","name":"GPT Luna Latest"},{"id":"sakana/fugu-ultra-v2","name":"Fugu Ultra v2"},{"id":"sakana/fugu-max","name":"Fugu Max"},{"id":"inclusionai/ling-3.0-flash-vl","name":"Ling 3.0 Flash VL"},{"id":"deepseek/deepseek-v4.1-flash","name":"DeepSeek V4.1 Flash"},{"id":"openai/gpt-6-astra","name":"GPT-6 Astra"},{"id":"openai/gpt-6-astra-pro","name":"GPT-6 Astra Pro"},{"id":"qwen/qwen3.8-max-0902","name":"Qwen3.8 Max"},{"id":"meta/muse-spark-1.3-contributor","name":"Muse Spark 1.3 Contributor"},{"id":"meta/muse-spark-1.3","name":"Muse Spark 1.3"},{"id":"google/gemini-3.8-flash","name":"Gemini 3.8 Flash"},{"id":"anthropic/claude-fable-5.1","name":"Claude Fable 5.1"},{"id":"ibm-granite/granite-4.2-8b","name":"Granite 4.2 8B"},{"id":"tencent/hy4-preview","name":"Hy4 preview"},{"id":"~z-ai/glm-flash-latest","name":"GLM Flash Latest"},{"id":"qwen/qwen3.8-flash","name":"Qwen3.8 Flash"},{"id":"z-ai/glm-5.3-flash","name":"GLM 5.3 Flash"},{"id":"meta/muse-spark-1.2-contributor","name":"Muse Spark 1.2 Contributor"},{"id":"deepseek/deepseek-v4-flash-vision-exp","name":"DeepSeek V4 Flash Vision Exp"},{"id":"tencent/hy-mt2-1.8b","name":"Hy-MT2-1.8B"},{"id":"tencent/hy-mt2-30b-a3b","name":"Hy-MT2-30B-A3B"},{"id":"~z-ai/glm-latest","name":"GLM Latest"},{"id":"tencent/hy-mt2-7b","name":"Hy-MT2-7B"},{"id":"z-ai/glm-5.3","name":"GLM 5.3"},{"id":"qwen/qwen3.8-27b","name":"Qwen3.8 27B"},{"id":"google/gemini-3.7-flash","name":"Gemini 3.7 Flash"},{"id":"bytedance-seed/seed-2-1-turbo","name":"Seed 2.1 Turbo"},{"id":"qwen/qwen3.8-2.4t-a95b","name":"Qwen3.8 2.4T A95B"},{"id":"deepseek/deepseek-v4-pro-0813","name":"DeepSeek V4 Pro 0813"},{"id":"x-ai/grok-4.6","name":"Grok 4.6"},{"id":"nvidia/nemotron-3.5-lightning","name":"Nemotron 3.5 Lightning"},{"id":"sakana/sakana-namazu","name":"Sakana Namazu"},{"id":"upstage/solar-pro4","name":"Solar Pro 4"},{"id":"meta/muse-glimmer-30b","name":"Muse Glimmer 30B"},{"id":"meta/muse-spark-1.2","name":"Muse Spark 1.2"},{"id":"~deepseek/deepseek-v4-flash-latest","name":"DeepSeek V4 Flash Latest"},{"id":"deepseek/deepseek-v4-flash-0731","name":"DeepSeek V4 Flash 0731"},{"id":"thinkingmachines/inkling-small","name":"Inkling Small"},{"id":"qwen/qwen3.7-flash","name":"Qwen3.7 Flash"},{"id":"anthropic/claude-opus-5","name":"Claude Opus 5"},{"id":"inclusionai/ling-3.0-flash","name":"Ling 3.0 Flash"},{"id":"google/gemini-3.6-flash","name":"Gemini 3.6 Flash"},{"id":"google/gemini-3.5-flash-lite","name":"Gemini 3.5 Flash Lite"},{"id":"thinkingmachines/inkling","name":"Inkling"},{"id":"moonshotai/kimi-k3","name":"Kimi K3"},{"id":"meta/muse-spark-1.1","name":"Muse Spark 1.1"},{"id":"openai/gpt-5.6-luna-pro","name":"GPT-5.6 Luna Pro"},{"id":"openai/gpt-5.6-luna","name":"GPT-5.6 Luna"},{"id":"openai/gpt-5.6-terra-pro","name":"GPT-5.6 Terra Pro"},{"id":"openai/gpt-5.6-terra","name":"GPT-5.6 Terra"},{"id":"openai/gpt-5.6-sol-pro","name":"GPT-5.6 Sol Pro"},{"id":"openai/gpt-5.6-sol","name":"GPT-5.6 Sol"},{"id":"x-ai/grok-4.5","name":"Grok 4.5"},{"id":"~x-ai/grok-latest","name":"Grok Latest"},{"id":"aion-labs/aion-3.0-mini","name":"Aion-3.0-Mini"},{"id":"aion-labs/aion-3.0","name":"Aion-3.0"},{"id":"tencent/hy3","name":"Hy3"},{"id":"anthropic/claude-sonnet-5","name":"Claude Sonnet 5"},{"id":"google/gemini-3.1-flash-lite-image","name":"Nano Banana 2 Lite"},{"id":"sakana/fugu-ultra","name":"Fugu Ultra"},{"id":"google/gemini-3.1-flash-image","name":"Nano Banana 2"},{"id":"google/gemini-3-pro-image","name":"Nano Banana Pro"},{"id":"z-ai/glm-5.2","name":"GLM 5.2"},{"id":"moonshotai/kimi-k2.7-code","name":"Kimi K2.7 Code"},{"id":"~anthropic/claude-fable-latest","name":"Claude Fable Latest"},{"id":"anthropic/claude-fable-5","name":"Claude Fable 5"},{"id":"nvidia/nemotron-3-ultra-550b-a55b","name":"Nemotron 3 Ultra"},{"id":"qwen/qwen3.7-plus","name":"Qwen3.7 Plus"},{"id":"minimax/minimax-m3","name":"MiniMax M3"},{"id":"stepfun/step-3.7-flash","name":"Step 3.7 Flash"},{"id":"anthropic/claude-opus-4.8","name":"Claude Opus 4.8"},{"id":"qwen/qwen3.7-max","name":"Qwen3.7 Max"},{"id":"google/gemini-3.5-flash","name":"Gemini 3.5 Flash"},{"id":"perceptron/perceptron-mk1","name":"Perceptron Mk1"},{"id":"google/gemini-3.1-flash-lite","name":"Gemini 3.1 Flash Lite"},{"id":"openai/gpt-chat-latest","name":"GPT Chat Latest"},{"id":"x-ai/grok-4.3","name":"Grok 4.3"},{"id":"mistralai/mistral-medium-3-5","name":"Mistral Medium 3.5"},{"id":"nvidia/nemotron-3-nano-omni-30b-a3b-reasoning","name":"Nemotron 3 Nano Omni"},{"id":"~anthropic/claude-haiku-latest","name":"Claude Haiku Latest"},{"id":"~openai/gpt-mini-latest","name":"GPT Mini Latest"},{"id":"~google/gemini-pro-latest","name":"Gemini Pro Latest"},{"id":"~moonshotai/kimi-latest","name":"Kimi Latest"},{"id":"~google/gemini-flash-latest","name":"Gemini Flash Latest"},{"id":"~anthropic/claude-sonnet-latest","name":"Claude Sonnet Latest"},{"id":"qwen/qwen3.5-plus-20260420","name":"Qwen3.5 Plus 2026-04-20"},{"id":"qwen/qwen3.6-flash","name":"Qwen3.6 Flash"},{"id":"qwen/qwen3.6-35b-a3b","name":"Qwen3.6 35B A3B"},{"id":"qwen/qwen3.6-27b","name":"Qwen3.6 27B"},{"id":"openai/gpt-5.5-pro","name":"GPT-5.5 Pro"},{"id":"openai/gpt-5.5","name":"GPT-5.5"},{"id":"deepseek/deepseek-v4-pro","name":"DeepSeek V4 Pro 0423"},{"id":"deepseek/deepseek-v4-flash","name":"DeepSeek V4 Flash 0423"},{"id":"openai/gpt-5.4-image-2","name":"GPT-5.4 Image 2"},{"id":"~anthropic/claude-opus-latest","name":"Claude Opus Latest"},{"id":"moonshotai/kimi-k2.6","name":"Kimi K2.6"},{"id":"anthropic/claude-opus-4.7","name":"Claude Opus 4.7"},{"id":"z-ai/glm-5.1","name":"GLM 5.1"},{"id":"google/gemma-4-26b-a4b-it","name":"Gemma 4 26B A4B "},{"id":"google/gemma-4-31b-it","name":"Gemma 4 31B"},{"id":"qwen/qwen3.6-plus","name":"Qwen3.6 Plus"},{"id":"z-ai/glm-5v-turbo","name":"GLM 5V Turbo"},{"id":"x-ai/grok-4.20-multi-agent","name":"Grok 4.20 Multi-Agent"},{"id":"x-ai/grok-4.20","name":"Grok 4.20"},{"id":"google/lyria-3-pro-preview","name":"Lyria 3 Pro Preview"},{"id":"google/lyria-3-clip-preview","name":"Lyria 3 Clip Preview"},{"id":"rekaai/reka-edge","name":"Reka Edge"},{"id":"minimax/minimax-m2.7","name":"MiniMax M2.7"},{"id":"openai/gpt-5.4-nano","name":"GPT-5.4 Nano"},{"id":"openai/gpt-5.4-mini","name":"GPT-5.4 Mini"},{"id":"mistralai/mistral-small-2603","name":"Mistral Small 4"},{"id":"z-ai/glm-5-turbo","name":"GLM 5 Turbo"},{"id":"nvidia/nemotron-3-super-120b-a12b","name":"Nemotron 3 Super"},{"id":"bytedance-seed/seed-2.0-lite","name":"Seed-2.0-Lite"},{"id":"qwen/qwen3.5-9b","name":"Qwen3.5-9B"},{"id":"openai/gpt-5.4-pro","name":"GPT-5.4 Pro"},{"id":"openai/gpt-5.4","name":"GPT-5.4"},{"id":"google/gemini-3.1-flash-lite-preview","name":"Gemini 3.1 Flash Lite Preview"},{"id":"bytedance-seed/seed-2.0-mini","name":"Seed-2.0-Mini"},{"id":"google/gemini-3.1-flash-image-preview","name":"Nano Banana 2"},{"id":"qwen/qwen3.5-35b-a3b","name":"Qwen3.5-35B-A3B"},{"id":"qwen/qwen3.5-27b","name":"Qwen3.5-27B"},{"id":"qwen/qwen3.5-122b-a10b","name":"Qwen3.5-122B-A10B"},{"id":"qwen/qwen3.5-flash-02-23","name":"Qwen3.5-Flash"},{"id":"google/gemini-3.1-pro-preview-customtools","name":"Gemini 3.1 Pro Preview Custom Tools"},{"id":"openai/gpt-5.3-codex","name":"GPT-5.3-Codex"},{"id":"aion-labs/aion-2.0","name":"Aion-2.0"},{"id":"google/gemini-3.1-pro-preview","name":"Gemini 3.1 Pro Preview"},{"id":"anthropic/claude-sonnet-4.6","name":"Claude Sonnet 4.6"},{"id":"qwen/qwen3.5-plus-02-15","name":"Qwen3.5 Plus 2026-02-15"},{"id":"qwen/qwen3.5-397b-a17b","name":"Qwen3.5 397B A17B"},{"id":"minimax/minimax-m2.5","name":"MiniMax M2.5"},{"id":"z-ai/glm-5","name":"GLM 5"},{"id":"anthropic/claude-opus-4.6","name":"Claude Opus 4.6"},{"id":"qwen/qwen3-coder-next","name":"Qwen3 Coder Next"},{"id":"moonshotai/kimi-k2.5","name":"Kimi K2.5"},{"id":"writer/palmyra-x5","name":"Palmyra X5"},{"id":"openai/gpt-audio","name":"GPT Audio"},{"id":"openai/gpt-audio-mini","name":"GPT Audio Mini"},{"id":"z-ai/glm-4.7-flash","name":"GLM 4.7 Flash"},{"id":"openai/gpt-5.2-codex","name":"GPT-5.2-Codex"},{"id":"z-ai/glm-4.7","name":"GLM 4.7"},{"id":"google/gemini-3-flash-preview","name":"Gemini 3 Flash Preview"},{"id":"nvidia/nemotron-3-nano-30b-a3b","name":"Nemotron 3 Nano 30B A3B"},{"id":"openai/gpt-5.2-chat","name":"GPT-5.2 Chat"},{"id":"openai/gpt-5.2-pro","name":"GPT-5.2 Pro"},{"id":"openai/gpt-5.2","name":"GPT-5.2"},{"id":"mistralai/devstral-2512","name":"Devstral 2 2512"},{"id":"relace/relace-search","name":"Relace Search"},{"id":"z-ai/glm-4.6v","name":"GLM 4.6V"},{"id":"openai/gpt-5.1-codex-max","name":"GPT-5.1-Codex-Max"},{"id":"amazon/nova-2-lite-v1","name":"Nova 2 Lite"},{"id":"mistralai/ministral-14b-2512","name":"Ministral 3 14B 2512"},{"id":"mistralai/ministral-8b-2512","name":"Ministral 3 8B 2512"},{"id":"mistralai/ministral-3b-2512","name":"Ministral 3 3B 2512"},{"id":"mistralai/mistral-large-2512","name":"Mistral Large 3 2512"},{"id":"deepseek/deepseek-v3.2","name":"DeepSeek V3.2"},{"id":"anthropic/claude-opus-4.5","name":"Claude Opus 4.5"},{"id":"google/gemini-3-pro-image-preview","name":"Nano Banana Pro"},{"id":"openai/gpt-5.1","name":"GPT-5.1"},{"id":"openai/gpt-5.1-codex","name":"GPT-5.1-Codex"},{"id":"openai/gpt-5.1-codex-mini","name":"GPT-5.1-Codex-Mini"},{"id":"amazon/nova-premier-v1","name":"Nova Premier 1.0"},{"id":"perplexity/sonar-pro-search","name":"Sonar Pro Search"},{"id":"mistralai/voxtral-small-24b-2507","name":"Voxtral Small 24B 2507"},{"id":"openai/gpt-oss-safeguard-20b","name":"gpt-oss-safeguard-20b"},{"id":"anthropic/claude-haiku-4.5","name":"Claude Haiku 4.5"},{"id":"qwen/qwen3-vl-8b-instruct","name":"Qwen3 VL 8B Instruct"},{"id":"openai/gpt-5-image","name":"GPT-5 Image"},{"id":"google/gemini-2.5-flash-image","name":"Nano Banana"},{"id":"qwen/qwen3-vl-30b-a3b-instruct","name":"Qwen3 VL 30B A3B Instruct"},{"id":"openai/gpt-5-pro","name":"GPT-5 Pro"},{"id":"z-ai/glm-4.6","name":"GLM 4.6"},{"id":"anthropic/claude-sonnet-4.5","name":"Claude Sonnet 4.5"},{"id":"deepseek/deepseek-v3.2-exp","name":"DeepSeek V3.2 Exp"},{"id":"thedrummer/cydonia-24b-v4.1","name":"Cydonia 24B V4.1"},{"id":"relace/relace-apply-3","name":"Relace Apply 3"},{"id":"qwen/qwen3-vl-235b-a22b-instruct","name":"Qwen3 VL 235B A22B Instruct"},{"id":"deepseek/deepseek-v3.1-terminus","name":"DeepSeek V3.1 Terminus"},{"id":"qwen/qwen3-coder-flash","name":"Qwen3 Coder Flash"},{"id":"qwen/qwen3-next-80b-a3b-instruct","name":"Qwen3 Next 80B A3B Instruct"},{"id":"nousresearch/hermes-4-405b","name":"Hermes 4 405B"},{"id":"deepseek/deepseek-chat-v3.1","name":"DeepSeek V3.1"},{"id":"z-ai/glm-4.5v","name":"GLM 4.5V"},{"id":"openai/gpt-5","name":"GPT-5"},{"id":"openai/gpt-5-mini","name":"GPT-5 Mini"},{"id":"openai/gpt-5-nano","name":"GPT-5 Nano"},{"id":"openai/gpt-oss-120b","name":"gpt-oss-120b"},{"id":"openai/gpt-oss-20b","name":"gpt-oss-20b"},{"id":"anthropic/claude-opus-4.1","name":"Claude Opus 4.1"},{"id":"mistralai/codestral-2508","name":"Codestral 2508"},{"id":"qwen/qwen3-coder-30b-a3b-instruct","name":"Qwen3 Coder 30B A3B Instruct"},{"id":"qwen/qwen3-30b-a3b-instruct-2507","name":"Qwen3 30B A3B Instruct 2507"},{"id":"z-ai/glm-4.5","name":"GLM 4.5"},{"id":"z-ai/glm-4.5-air","name":"GLM 4.5 Air"},{"id":"qwen/qwen3-coder","name":"Qwen3 Coder 480B A35B"},{"id":"bytedance/ui-tars-1.5-7b","name":"UI-TARS 7B "},{"id":"google/gemini-2.5-flash-lite","name":"Gemini 2.5 Flash Lite"},{"id":"qwen/qwen3-235b-a22b-2507","name":"Qwen3 235B A22B Instruct 2507"},{"id":"cognitivecomputations/dolphin-mistral-24b-venice-edition","name":"Uncensored"},{"id":"tngtech/deepseek-r1t2-chimera","name":"DeepSeek R1T2 Chimera"},{"id":"morph/morph-v3-large","name":"Morph V3 Large"},{"id":"morph/morph-v3-fast","name":"Morph V3 Fast"},{"id":"mistralai/mistral-small-3.2-24b-instruct","name":"Mistral Small 3.2 24B"},{"id":"openai/o3-pro","name":"o3 Pro"},{"id":"google/gemini-2.5-pro-preview","name":"Gemini 2.5 Pro Preview 06-05"},{"id":"deepseek/deepseek-r1-0528","name":"R1 0528"},{"id":"meta-llama/llama-guard-4-12b","name":"Llama Guard 4 12B"},{"id":"qwen/qwen3-30b-a3b","name":"Qwen3 30B A3B"},{"id":"qwen/qwen3-14b","name":"Qwen3 14B"},{"id":"qwen/qwen3-32b","name":"Qwen3 32B"},{"id":"openai/o3","name":"o3"},{"id":"openai/gpt-4.1","name":"GPT-4.1"},{"id":"openai/gpt-4.1-mini","name":"GPT-4.1 Mini"},{"id":"openai/gpt-4.1-nano","name":"GPT-4.1 Nano"},{"id":"meta-llama/llama-4-maverick","name":"Llama 4 Maverick"},{"id":"meta-llama/llama-4-scout","name":"Llama 4 Scout"},{"id":"deepseek/deepseek-chat-v3-0324","name":"DeepSeek V3 0324"},{"id":"mistralai/mistral-small-3.1-24b-instruct","name":"Mistral Small 3.1 24B"},{"id":"google/gemma-3-4b-it","name":"Gemma 3 4B"},{"id":"google/gemma-3-12b-it","name":"Gemma 3 12B"},{"id":"cohere/command-a","name":"Command A"},{"id":"rekaai/reka-flash-3","name":"Reka Flash 3"},{"id":"google/gemma-3-27b-it","name":"Gemma 3 27B"},{"id":"thedrummer/skyfall-36b-v2","name":"Skyfall 36B V2"},{"id":"perplexity/sonar-reasoning-pro","name":"Sonar Reasoning Pro"},{"id":"perplexity/sonar-pro","name":"Sonar Pro"},{"id":"perplexity/sonar-deep-research","name":"Sonar Deep Research"},{"id":"mistralai/mistral-saba","name":"Saba"},{"id":"aion-labs/aion-rp-llama-3.1-8b","name":"Aion-RP 1.0"},{"id":"qwen/qwen2.5-vl-72b-instruct","name":"Qwen2.5 VL 72B Instruct"},{"id":"qwen/qwen-plus","name":"Qwen-Plus"},{"id":"mistralai/mistral-small-24b-instruct-2501","name":"Mistral Small 3"},{"id":"perplexity/sonar","name":"Sonar"},{"id":"microsoft/phi-4","name":"Phi 4"},{"id":"deepseek/deepseek-chat","name":"DeepSeek V3"},{"id":"cohere/command-r7b-12-2024","name":"Command R7B"},{"id":"meta-llama/llama-3.3-70b-instruct","name":"Llama 3.3 70B Instruct"},{"id":"amazon/nova-lite-v1","name":"Nova Lite 1.0"},{"id":"amazon/nova-micro-v1","name":"Nova Micro 1.0"},{"id":"amazon/nova-pro-v1","name":"Nova Pro 1.0"},{"id":"openai/gpt-4o-2024-11-20","name":"GPT-4o"},{"id":"mistralai/mistral-large-2407","name":"Mistral Large 2407"},{"id":"qwen/qwen-2.5-coder-32b-instruct","name":"Qwen2.5 Coder 32B Instruct"},{"id":"thedrummer/unslopnemo-12b","name":"UnslopNemo 12B"},{"id":"meta-llama/llama-3.2-3b-instruct","name":"Llama 3.2 3B Instruct"},{"id":"qwen/qwen-2.5-72b-instruct","name":"Qwen2.5 72B Instruct"},{"id":"cohere/command-r-08-2024","name":"Command R"},{"id":"cohere/command-r-plus-08-2024","name":"Command R+"},{"id":"sao10k/l3-lunaris-8b","name":"Llama 3 8B Lunaris"},{"id":"openai/gpt-4o-2024-08-06","name":"GPT-4o"},{"id":"meta-llama/llama-3.1-70b-instruct","name":"Llama 3.1 70B Instruct"},{"id":"meta-llama/llama-3.1-8b-instruct","name":"Llama 3.1 8B Instruct"},{"id":"mistralai/mistral-nemo","name":"Mistral Nemo"},{"id":"openai/gpt-4o-mini","name":"GPT-4o-mini"},{"id":"openai/gpt-4o-mini-2024-07-18","name":"GPT-4o-mini"},{"id":"google/gemma-2-27b-it","name":"Gemma 2 27B"},{"id":"openai/gpt-4o","name":"GPT-4o"},{"id":"openai/gpt-4o-2024-05-13","name":"GPT-4o"},{"id":"mistralai/mixtral-8x22b-instruct","name":"Mixtral 8x22B Instruct"},{"id":"mistralai/mistral-large","name":"Mistral Large"},{"id":"openai/gpt-3.5-turbo-0613","name":"GPT-3.5 Turbo"},{"id":"openai/gpt-3.5-turbo-16k","name":"GPT-3.5 Turbo 16k"},{"id":"gryphe/mythomax-l2-13b","name":"MythoMax 13B"},{"id":"openai/gpt-4","name":"GPT-4"},{"id":"openrouter/auto","name":"Auto Router"},{"id":"openrouter/auto-code","name":"Auto Code"},{"id":"typesafe/jev-router","name":"Jev Router"},{"id":"nvidia/switchyard","name":"Switchyard"},{"id":"openrouter/auto-beta","name":"Auto Router"},{"id":"openrouter/fusion","name":"Fusion"},{"id":"openrouter/pareto-code","name":"Pareto Code Router"},{"id":"openrouter/free","name":"Free Models Router"},{"id":"openrouter/bodybuilder","name":"Body Builder"}];
function baseModelName(value){return String(value??'').replace(/(?:[-_\s]+)(?:20\d{2}[-_]?(?:0[1-9]|1[0-2])[-_]?(?:0[1-9]|[12]\d|3[01])|(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01]))$/,'').trim()}
function normalizeModelText(value){return String(value??'').toLowerCase().replace(/[^a-z0-9]+/g,'')}
function buildAliases(rows){const map=new Map();for(let row of rows){row={...row,id:baseModelName(row.id),name:baseModelName(row.name)};const names=[row.id.split('/').pop(),row.name];if(row.id.startsWith('deepseek/'))names.push(row.name.replace(/DeepSeek V(?=\d)/i,'DeepSeek '));for(const name of names){const key=normalizeModelText(name);if(key.length<3)continue;const existing=map.get(key);if(!existing)map.set(key,{key,id:row.id,name:row.name});else if(existing.id!==row.id)existing.ambiguous=true}}return [...map.values()].filter(x=>!x.ambiguous).sort((a,b)=>b.key.length-a.key.length)}
let modelAliases=buildAliases(OPENROUTER_MODELS);
const catalogListeners=new Set();let catalogRevision=0,catalogUpdated=0,catalogRequest=null;
const CATALOG_CACHE='dsh-omni-model:catalog:v1';
function applyCatalog(rows){const unique=new Map();for(const row of rows){if(typeof row?.id!=='string'||typeof row?.name!=='string')continue;const id=row.id.split(':')[0];if(!unique.has(id))unique.set(id,{id,name:row.name.replace(/^[^:]+:\s*/,'').replace(/\s*\([^)]*\)\s*$/,'')})}if(!unique.size)throw Error('Empty model catalog');modelAliases=buildAliases([...unique.values()]);catalogRevision++;for(const notify of catalogListeners)notify()}
try{const cached=JSON.parse(localStorage.getItem(CATALOG_CACHE));if(Array.isArray(cached?.rows)){applyCatalog(cached.rows);catalogUpdated=Number(cached.updated)||0}}catch{}
function refreshCatalog(){if(catalogRequest)return catalogRequest;if(Date.now()-catalogUpdated<6*60*60*1000)return Promise.resolve();catalogRequest=(async()=>{try{const response=await fetch('https://openrouter.ai/api/v1/models',{signal:AbortSignal.timeout(15000),credentials:'omit'});if(!response.ok)throw Error('HTTP '+response.status);const body=await response.json();applyCatalog(body.data);catalogUpdated=Date.now();try{localStorage.setItem(CATALOG_CACHE,JSON.stringify({updated:catalogUpdated,rows:body.data.map(({id,name})=>({id,name}))}))}catch{}}catch(error){console.warn('[dsh-omni-model] catalog update failed; retaining cached catalog',error)}finally{catalogRequest=null}})();return catalogRequest}
function companyOf(entry){const variant=entry.items[0]?.model;const found=variant&&resolveModel(variant);const vendor=found?.id.split('/')[0].replace(/^~/,'');const labels={'openai':'OpenAI','anthropic':'Anthropic · Claude','google':'Google · Gemini','deepseek':'DeepSeek','z-ai':'智谱 · GLM','qwen':'阿里 · Qwen','moonshotai':'月之暗面 · Kimi','minimax':'MiniMax','mistralai':'Mistral','meta-llama':'Meta','x-ai':'xAI · Grok'};if(vendor)return labels[vendor]||vendor;const name=entry.name.toLowerCase();if(/^auto(?:\b|[- ])/i.test(name))return '自动路由';for(const [pattern,label] of [[/^(gpt|o[134]\b|codex)/,'OpenAI'],[/^claude/,'Anthropic · Claude'],[/^gemini/,'Google · Gemini'],[/^deepseek/,'DeepSeek'],[/^glm/,'智谱 · GLM'],[/^minimax/,'MiniMax'],[/^qwen/,'阿里 · Qwen'],[/^kimi/,'月之暗面 · Kimi']])if(pattern.test(name))return label;return '其他'}
let resolvedModelCache=new WeakMap();let resolvedModelCatalog=null;
function resolveModel(model){if(resolvedModelCatalog!==modelAliases){resolvedModelCache=new WeakMap();resolvedModelCatalog=modelAliases}const signature=String(model.id)+'\n'+String(model.name);const cached=resolvedModelCache.get(model);if(cached?.signature===signature)return cached.value;const value=resolveModelUncached(model);resolvedModelCache.set(model,{signature,value});return value}
function resolveModelUncached(model){if(/^auto(?:\b|[- ])/i.test(cleanModelName(model.name||model.id)))return null;const rawId=String(model.id??'');const rawName=String(model.name??'');const candidates=[rawId.split('/').pop().split(':')[0],rawName.split(/[·•|]/)[0],rawName.split(/\s*[·•]\s*/)[0]];for(const text of candidates){const normalized=normalizeModelText(baseModelName(cleanModelName(text)));const exact=modelAliases.find(x=>x.key===normalized);if(exact)return exact}
// Provider labels often append attribution after a separator; never match a shorter model inside a longer one.
for(const text of candidates){const cleaned=text.replace(/\s*\([^)]*\)\s*$/,'').trim();const exact=modelAliases.find(x=>x.key===normalizeModelText(baseModelName(cleaned)));if(exact)return exact}
// Prefer the longest catalog model name, then ignore channel attribution suffixes.
const matches=[];
for(const text of candidates){const normalized=normalizeModelText(baseModelName(cleanModelName(text)));for(const alias of modelAliases){if(!normalized.startsWith(alias.key)||normalized===alias.key)continue;const suffix=normalized.slice(alias.key.length);if(/^(?:\d|flash|pro|prime|mini|nano|turbo|vision|thinking|reasoning|coder|instruct|preview|exp|lite|air|max|plus|fast|slow|sonnet|haiku|opus)/.test(suffix))continue;matches.push(alias)}}
matches.sort((a,b)=>b.key.length-a.key.length);
return matches[0]||null}
function modelKey(model){const found=resolveModel(model);return found?'openrouter:'+found.id:'local:'+normalizeModelText(baseModelName(cleanModelName(model.name||model.id)))}
function aggregate(groups){
  const byName=new Map();
  for(const g of groups){
    const providerName=g.id==='deepseek-account'?'DeepSeek 账号':g.name;
    for(const model of g.models){
      const key=modelKey(model);
      let entry=byName.get(key);
      if(entry===undefined){
        entry={key,name:resolveModel(model)?.name||baseModelName(cleanModelName(model.name||model.id)),badge:undefined,reasoning:undefined,items:[],reasoningSet:new Set()};
        byName.set(key,entry);
      }
      entry.items.push({providerId:g.id,providerName,model});
      if(model.badge!==undefined&&entry.badge===undefined)entry.badge=model.badge;
      if(model.reasoning!==undefined){
        entry.hasReasoning=true;
        if(model.reasoning.defaultEffort!==undefined)entry.reasoning=model.reasoning.defaultEffort;
        for(const e of model.reasoning.efforts??[])entry.reasoningSet.add(e.id);
      }
    }
  }
  // stable order: provider order of first occurrence
  const order=[];
  const seen=new Set();
  for(const g of orderGroups(groups))for(const model of g.models){const key=modelKey(model);if(!seen.has(key)){seen.add(key);order.push(byName.get(key))}}
  const companies=['OpenAI','Anthropic · Claude','Google · Gemini','DeepSeek','智谱 · GLM','阿里 · Qwen','月之暗面 · Kimi','MiniMax'];
  const priority=e=>{const c=companyOf(e);const i=companies.indexOf(c);return i>=0?i:c==='自动路由'?100:c==='其他'?99:50};
  return order.sort((a,b)=>priority(a)-priority(b)||companyOf(a).localeCompare(companyOf(b))||b.name.localeCompare(a.name,undefined,{numeric:true,sensitivity:'base'}));
}


const styleText = ".omni-groups:not([hidden]){flex:1 1 auto;min-height:0;overflow:hidden auto;overscroll-behavior:contain}\n.omni-option{box-sizing:border-box;border-radius:var(--dsw-radius-md);width:auto;min-width:100%;min-height:34px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:5px 7px;display:flex}\n.omni-option:focus-visible,.omni-optionActive:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}\n.omni-modelRow{max-width:100%}.omni-modelRow:hover:not(:disabled),.omni-native-channels .omni-option:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}\n.omni-subArrow{color:var(--dsw-alias-label-caption);flex:none;width:12px;height:12px}\n.omni-option:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}\n.omni-optionCopy{flex-direction:column;flex:1;min-width:0;display:flex}\n.omni-name{color:inherit;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:400;line-height:18px;overflow:hidden}\n.omni-check{color:var(--dsw-alias-label-primary);flex:0 0 14px;place-items:center;display:grid}\n.omni-check svg{width:14px;height:14px}\n.omni-prov{color:var(--dsw-alias-label-caption);font-size:11px;line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.omni-header{flex-shrink:0;padding:6px 8px 4px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}\n.omni-header b{color:var(--dsw-alias-label-primary);font-weight:600}\n[data-omni-native-list]{display:none!important}.omni-list-menu{width:min(260px,calc(100vw - 24px))!important;min-width:0!important}.omni-company-bar{display:flex;flex-wrap:wrap;gap:4px;margin:4px;max-height:48px;overflow:hidden;flex:none}.omni-company-bar[data-expanded]{max-height:144px;overflow:auto}.omni-company{border:0;border-radius:6px;padding:0 7px;height:22px;line-height:22px;font-size:11px;color:inherit;background:transparent;cursor:pointer}.omni-company[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover)}.omni-native-groups{min-height:0;overflow:auto;overscroll-behavior:contain}.omni-native-row{width:100%}.omni-native-controls{display:flex;align-items:center;gap:4px}.omni-native-controls>div{flex:1;min-width:0}.omni-company-toggle{height:32px;border:0;background:transparent;color:inherit;font-size:11px;cursor:pointer}.omni-native-channels:not([hidden]){position:fixed;z-index:1200;width:max-content;max-width:calc(100vw - 16px);max-height:min(360px,calc(100dvh - 16px));overflow:auto;padding:4px;border:1px solid var(--dsw-alias-border-l1,#454549);border-radius:10px;background:var(--dsw-alias-bg-module-platform,#28282c);color:var(--dsw-alias-label-primary,#eee);box-shadow:var(--dsw-elevation-prominent)}.omni-native-channels[hidden],.omni-company-toggle[hidden]{display:none}.omni-native-channels button{min-height:34px}.omni-native-channels .omni-prov{display:block}.omni-native-row .omni-prov{display:block}\n";

function readOptions(list) {
  const providers = new Map();
  const buttons = new Map();
  for (const button of list.querySelectorAll('button[role="menuitemradio"]')) {
    const label = button.querySelector('[data-provider-id][data-model-id]');
    if (!label) return null;
    const {providerId, modelId} = label.dataset;
    const group = button.closest('[data-menu-group]');
    const heading = group?.firstElementChild;
    const providerName = heading && !heading.contains(button) ? heading.textContent.trim() : providerId;
    if (!providers.has(providerId)) providers.set(providerId,{id:providerId,name:providerName||providerId,models:[]});
    const model = {id:modelId,name:button.title||label.textContent.trim()||modelId};
    providers.get(providerId).models.push(model);
    buttons.set(model, button);
  }
  return {entries:aggregate([...providers.values()]),buttons};
}

function row(label, indicator, disabled) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'omni-option omni-native-row';
  button.disabled = disabled;
  const name = document.createElement('span');
  name.className = 'omni-optionCopy omni-name';
  name.textContent = label;
  const marker = document.createElement('span');
  marker.setAttribute('aria-hidden','true');
  marker.textContent = indicator;
  button.append(name, marker);
  return button;
}

function enhanceList(menu, list) {
  const view = document.createElement('div');
  view.className = 'omni-groups omni-native-groups';
  menu.classList.add('omni-list-menu');
  const toolbar=document.createElement('div'); toolbar.className='omni-company-bar'; toolbar.setAttribute('aria-label','按公司筛选'); toolbar.setAttribute('role','group');
  const search=menu.querySelector('[role=searchbox]'); const searchRow=search?.parentElement?.parentElement;
  const toggle=document.createElement('button'); toggle.type='button'; toggle.className='omni-company-toggle'; toggle.textContent='展开全部'; toggle.hidden=true;
  if(searchRow && searchRow!==menu && !searchRow.contains(list)){searchRow.classList.add('omni-native-controls');searchRow.before(toolbar);searchRow.append(toggle)}else{list.before(toolbar,toggle)}
  let company='全部', companies=[];
  const labels={'Anthropic · Claude':'Claude','Google · Gemini':'Gemini','DeepSeek':'深度求索','智谱 · GLM':'智谱','阿里 · Qwen':'阿里','月之暗面 · Kimi':'月之暗面','MiniMax':'稀宇','bytedance-seed':'字节','stepfun':'阶跃星辰','tencent':'腾讯'};
  toggle.addEventListener('click',()=>{const expanded=toolbar.toggleAttribute('data-expanded');toggle.textContent=expanded?'收起':'展开全部';toggle.setAttribute('aria-expanded',String(expanded))});
  const measure=()=>{toggle.hidden=toolbar.scrollHeight<=48};const resize=new ResizeObserver(measure);resize.observe(toolbar);
  view.setAttribute('role','group');
  view.setAttribute('aria-label',list.getAttribute('aria-label')||'Models');
  list.after(view);
  let raf = 0;
  let expandedKey = null;
  let activate = null;
  let closeTimer;
  const cancelClose = () => clearTimeout(closeTimer);

  function render() {
    cancelClose();
    raf = 0;
    const options = readOptions(list);
    if (!options || options.entries.length === 0) {
      list.removeAttribute('data-omni-native-list');
      view.hidden = true;
      return;
    }
    const active = document.activeElement;
    const restoreKey = view.contains(active) ? active.dataset.omniKey : null;
    const shouldMoveFocus = list.contains(active);
    const allCompanies=['全部',...new Set(options.entries.map(companyOf))];
    if(!search?.value) companies=allCompanies; else companies=[...new Set([...companies,...allCompanies])];
    if(!companies.includes(company))company='全部';
    toolbar.replaceChildren(...companies.map(label=>{const chip=document.createElement('button');chip.type='button';chip.className='omni-company';chip.title=label;chip.textContent=labels[label]||label;chip.setAttribute('aria-pressed',String(label===company));chip.onclick=()=>{company=label;render()};return chip}));
    measure();
    const fragment = document.createDocumentFragment();
    let open = null;
    activate = key => {
      cancelClose();
      if (open?.key === key) return;
      if (open) {
        open.channels.hidden = true;
        open.model.classList.remove('omni-optionActive');
        open.model.setAttribute('aria-expanded','false');
      }
      expandedKey = key;
      open = key === null ? null : panels.get(key);
      if (open) {
        open.channels.hidden = false;
        open.model.classList.add('omni-optionActive');
        open.model.setAttribute('aria-expanded','true');
        const anchor = open.model.getBoundingClientRect();
        const box = open.channels.getBoundingClientRect();
        const left = anchor.right+box.width+12 <= window.innerWidth ? anchor.right+4 : anchor.left-box.width-4;
        const top = anchor.top+(anchor.height-box.height)/2;
        open.channels.style.left = Math.max(8,Math.min(left,window.innerWidth-box.width-8))+'px';
        open.channels.style.top = Math.max(8,Math.min(top,window.innerHeight-box.height-8))+'px';
      }
    };
    const panels = new Map();
    for (const entry of options.entries.filter(entry=>company==='全部'||companyOf(entry)===company)) {
      const variants = entry.items.map(item => ({item,button:options.buttons.get(item.model)}));
      const selected = variants.some(({button}) => button.getAttribute('aria-checked') === 'true');
      const model = row(entry.name, variants.length === 1 ? (selected ? '✓' : '') : (selected ? '✓  ›' : '›'), variants.every(({button}) => button.disabled));
      model.classList.add('omni-modelRow');
      const count=new Set(entry.items.map(item=>item.providerId)).size;
      if(count>1){const subtitle=document.createElement('span');subtitle.className='omni-prov';subtitle.textContent=count+' 个渠道'+(selected?' · 当前':'');model.firstElementChild.append(subtitle)}
      model.dataset.omniKey = entry.key;
      const group = document.createElement('div');
      group.append(model);
      if (variants.length === 1) {
        model.setAttribute('aria-pressed',String(selected));
        model.addEventListener('click', () => variants[0].button.click());
        model.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') activate(null); });
      } else {
        const channels = document.createElement('div');
        channels.className = 'omni-native-channels';
        channels.hidden = true;
        channels.setAttribute('role','group');
        channels.setAttribute('aria-label',entry.name);
        const heading=document.createElement('div');heading.className='omni-header';heading.textContent='渠道';channels.append(heading);
        group.addEventListener('pointerleave', event => {
          if (expandedKey !== entry.key || (event.relatedTarget instanceof Node && group.contains(event.relatedTarget))) return;
          cancelClose();
          closeTimer = setTimeout(() => {
            if (expandedKey === entry.key && !model.matches(':hover') && !channels.matches(':hover')) activate(null);
          }, 300);
        });
        channels.addEventListener('pointerenter', cancelClose);
        model.setAttribute('aria-expanded','false');
        panels.set(entry.key,{key:entry.key,model,channels});
        for (const {item,button} of variants) {
          const current = button.getAttribute('aria-checked') === 'true';
          const channel = row(item.model.name, current ? '✓' : '', button.disabled);
          const provider=document.createElement('span');provider.className='omni-prov';provider.textContent=item.providerName;channel.firstElementChild.append(provider);
          channel.dataset.omniKey = JSON.stringify([item.providerId,item.model.id]);
          channel.title = item.model.name;
          channel.setAttribute('aria-pressed',String(current));
          channel.addEventListener('click', () => button.click());
          channels.append(channel);
        }
        model.addEventListener('click', () => activate(expandedKey === entry.key && !model.matches(':hover') ? null : entry.key));
        group.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse' && !model.disabled) activate(entry.key); });
        group.append(channels);
      }
      fragment.append(group);
    }
    view.replaceChildren(fragment);
    activate(panels.has(expandedKey) ? expandedKey : null);
    view.hidden = false;
    if (restoreKey || shouldMoveFocus) {
      const rows = Array.from(view.querySelectorAll('button:not(:disabled)')).filter(button => !button.closest('[hidden]'));
      (rows.find(button => button.dataset.omniKey === restoreKey) || rows.find(button => button.getAttribute('aria-pressed') === 'true') || rows[0] || menu.querySelector('[role="searchbox"]'))?.focus();
    }
    list.setAttribute('data-omni-native-list','');
  }

  const update = () => { if (!raf) raf = requestAnimationFrame(render); };
  function onKeyDown(event) {
    if (view.hidden || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const fromSearch = event.target.matches?.('[role="searchbox"]');
    if (!fromSearch && !view.contains(event.target)) return;
    const rows = Array.from(view.querySelectorAll('button:not(:disabled)')).filter(button => !button.closest('[hidden]'));
    if (rows.length === 0) return;
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const index = rows.indexOf(event.target);
      const offset = event.key === 'ArrowDown' ? 1 : -1;
      next = index === -1 ? (offset === 1 ? rows[0] : rows.at(-1)) : rows[(index + offset + rows.length) % rows.length];
    } else if (fromSearch && event.key === 'Tab' && !event.shiftKey) {
      next = rows[0];
    } else if (fromSearch && event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      rows[0].click();
      if (view.isConnected && rows[0].hasAttribute('aria-expanded')) rows[0].focus();
      return;
    } else return;
    event.preventDefault();
    event.stopPropagation();
    next.focus();
  }

  const observer = new MutationObserver(update);
  observer.observe(list,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','disabled','aria-checked','title','data-model-id','data-provider-id']});
  catalogListeners.add(update);
  menu.addEventListener('keydown',onKeyDown,true);
  render();
  void refreshCatalog();
  return () => {
    cancelClose();
    observer.disconnect();
    resize.disconnect();toolbar.remove();toggle.remove();searchRow?.classList.remove('omni-native-controls');menu.classList.remove('omni-list-menu');
    cancelAnimationFrame(raf);
    catalogListeners.delete(update);
    menu.removeEventListener('keydown',onKeyDown,true);
    list.removeAttribute('data-omni-native-list');
    view.remove();
  };
}

function watchModelMenu() {
  const style = document.createElement('style');
  style.dataset.pluginCss = 'omni-model';
  style.textContent = styleText;
  document.head.append(style);
  let activeMenu = null;
  let activeList = null;
  let disposeList = null;
  let activeTrigger = null;
  let raf = 0;
  const paneObserver = new MutationObserver(() => schedule());
  const bodyObserver = new MutationObserver(() => { if (!activeMenu?.isConnected) schedule(); });

  function update() {
    raf = 0;
    const id = activeTrigger?.isConnected && activeTrigger.getAttribute('aria-controls');
    const menu = id?.endsWith?.('-menu') ? document.getElementById(id) : null;
    if (menu !== activeMenu) {
      paneObserver.disconnect();
      bodyObserver.disconnect();
      activeMenu = menu;
      if (menu) {
        paneObserver.observe(menu,{childList:true});
        bodyObserver.observe(document.body,{childList:true});
      }
    }
    const list = menu?.querySelector('[role="menu"][id$="-models"]') ?? null;
    if (list === activeList) return;
    disposeList?.();
    activeList = list;
    disposeList = list ? enhanceList(menu,list) : null;
  }

  function schedule() { if (!raf) raf = requestAnimationFrame(update); }
  function onClick(event) {
    const trigger = event.target.closest?.('button[aria-haspopup="menu"]');
    if (trigger) activeTrigger = trigger;
    if (trigger || activeMenu) schedule();
  }

  document.addEventListener('click',onClick,true);
  return () => {
    document.removeEventListener('click',onClick,true);
    cancelAnimationFrame(raf);
    paneObserver.disconnect();
    bodyObserver.disconnect();
    disposeList?.();
    style.remove();
  };
}

function OmniModelList() {
  useEffect(watchModelMenu,[]);
  return null;
}

function apply(ctx) {
  ctx.slots.inject('shell.overlay',() => ctx.slots.register({name:'shell.overlay',id:'omni-model-list'},OmniModelList));
}
exports.apply=apply;
exports.inject=['slots'];
return module.exports;
}});
