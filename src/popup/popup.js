const PRESETS = {
  google_free: {
    baseUrl: 'https://translate.googleapis.com',
    apiKey: '',
    model: 'google-gtx-free'
  },
  ollama: {
    baseUrl: 'http://localhost:11434/v1',
    apiKey: 'ollama',
    model: 'qwen2.5:7b'
  },
  lmstudio: {
    baseUrl: 'http://127.0.0.1:1234/v1',
    apiKey: 'lm-studio',
    model: 'local-model'
  },
  deepseek: {
    baseUrl: 'https://api.deepseek.com/v1',
    apiKey: '',
    model: 'deepseek-chat'
  },
  zhipu: {
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    apiKey: '',
    model: 'glm-4.7-flash'
  },
  openai: {
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-4o-mini'
  }
};

const els = {
  enabled: document.getElementById('enabled'),
  provider: document.getElementById('provider'),
  baseUrl: document.getElementById('baseUrl'),
  apiKey: document.getElementById('apiKey'),
  model: document.getElementById('model'),
  targetLang: document.getElementById('targetLang'),
  domainPreset: document.getElementById('domainPreset'),
  customPrompt: document.getElementById('customPrompt'),
  glossary: document.getElementById('glossary'),
  glossaryCount: document.getElementById('glossaryCount'),
  presetTrackGlossaryBtn: document.getElementById('presetTrackGlossaryBtn'),
  importGlossaryBtn: document.getElementById('importGlossaryBtn'),
  exportGlossaryBtn: document.getElementById('exportGlossaryBtn'),
  glossaryFileInput: document.getElementById('glossaryFileInput'),
  displayMode: document.getElementById('displayMode'),
  batchSize: document.getElementById('batchSize'),
  concurrency: document.getElementById('concurrency'),
  fontSize: document.getElementById('fontSize'),
  fontSizeVal: document.getElementById('fontSizeVal'),
  bottomOffset: document.getElementById('bottomOffset'),
  bottomOffsetVal: document.getElementById('bottomOffsetVal'),
  testBtn: document.getElementById('testBtn'),
  saveBtn: document.getElementById('saveBtn'),
  testResult: document.getElementById('testResult'),
  importSrtBtn: document.getElementById('importSrtBtn'),
  exportSrtBtn: document.getElementById('exportSrtBtn'),
  autoDownloadSrt: document.getElementById('autoDownloadSrt'),
  popupFileInput: document.getElementById('popupFileInput'),
  pageStatusText: document.getElementById('pageStatusText'),
  pageSubSource: document.getElementById('pageSubSource'),
  clearCacheBtn: document.getElementById('clearCacheBtn'),
  retranslateBtn: document.getElementById('retranslateBtn'),
  cacheMsg: document.getElementById('cacheMsg'),
  addModelBtn: document.getElementById('addModelBtn'),
  delModelBtn: document.getElementById('delModelBtn'),
  customModelGroup: document.getElementById('customModelGroup'),
  newModelBox: document.getElementById('newModelBox'),
  newModelName: document.getElementById('newModelName'),
  newModelBaseUrl: document.getElementById('newModelBaseUrl'),
  newModelCode: document.getElementById('newModelCode'),
  newModelApiKey: document.getElementById('newModelApiKey'),
  testNewModelBtn: document.getElementById('testNewModelBtn'),
  saveAndUseModelBtn: document.getElementById('saveAndUseModelBtn'),
  saveOnlyModelBtn: document.getElementById('saveOnlyModelBtn'),
  cancelAddModelBtn: document.getElementById('cancelAddModelBtn'),
  newModelTestResult: document.getElementById('newModelTestResult'),
  openStandaloneBtn: document.getElementById('openStandaloneBtn')
};

let providerProfiles = {};
let customModels = [];

const TRACK_GLOSSARY_SAMPLE = [
  // A/B/C Drills (业内通用，直接保留英文)
  'A-march=A-march',
  'A-skip=A-skip',
  'A-switch=A-switch',
  'B-skip=B-skip',
  'C-skip=C-skip',
  // 英 → 中（短跑与田径训练）
  'starting blocks=起跑器',
  'block start=起跑器起跑',
  'on your marks=各就位',
  'set (position)=预备（姿势）',
  'reaction time=反应时',
  'block clearance=蹬离起跑器',
  'first step=第一步',
  'drive phase=起跑加速阶段',
  'acceleration phase=加速阶段（0–30m）',
  'triple extension=三关节伸展',
  'shin angle=小腿角度',
  'projection angle=出发角度',
  'drive leg=蹬伸腿',
  'max velocity=最大速度',
  'top-end speed=极速段速度',
  'top speed=最高速度',
  'fly run=行进间跑',
  'fly 10m=行进间 10 米',
  'speed maintenance=速度保持',
  'deceleration phase=减速阶段',
  'speed endurance=速度耐力',
  'upright running=直立跑',
  'stride length=步长',
  'stride frequency=步频',
  'strides=大步加速跑',
  'ground contact time (GCT)=触地时间',
  'flight time=腾空时间',
  'vertical force=垂直作用力',
  'horizontal force=水平作用力',
  'force-velocity profile=力量–速度曲线',
  'front-side mechanics=前侧技术',
  'back-side mechanics=后侧技术',
  'knee lift=抬膝',
  'hip extension=髋伸展',
  'hip flexion=髋屈曲',
  'hip drive=髋驱动',
  'hip collapse=塌髋',
  'rear-leg drag=后腿拖曳',
  'foot strike=着地方式',
  'forefoot strike=前脚掌着地',
  'midfoot strike=全脚掌着地',
  'heel strike=脚跟着地',
  'dorsiflexion=踝背屈',
  'plantarflexion=跖屈',
  'arm swing=摆臂',
  'arm drive=摆臂驱动',
  'elbow angle=肘角',
  'posture=跑姿',
  'lean=前倾',
  'toe-off=蹬离地面',
  'recovery leg=摆动腿',
  'scissoring=剪刀式摆腿',
  'sprint drills=短跑专项练习',
  'wicket drill=标志物步幅跑',
  'high knees=高抬腿',
  'butt kicks=后踢腿',
  'bounding=跨步跳',
  'skipping=跳跃练习',
  'hurdle hops=跨栏跳',
  'mini hurdles=小栏架',
  'pogo jumps=直腿弹跳',
  'plyometrics=增强式训练',
  'depth jump=跳深',
  'box jump=跳箱',
  'single-leg hop=单腿跳',
  'double-leg hop=双腿跳',
  'sled pull=拉雪橇',
  'resisted sprint=抗阻冲刺',
  'assisted sprint=助力冲刺',
  'overspeed training=超速训练',
  'tempo run=节奏跑',
  'rhythm run=节奏跑（90% 强度）',
  'interval training=间歇训练',
  'speed endurance training=速度耐力训练',
  'acceleration training=加速训练',
  'max velocity training=极速训练',
  'warm-up=热身',
  'cool-down=放松',
  'Achilles tendon=跟腱',
  'calf (muscles)=小腿（肌群）',
  'gastrocnemius=腓肠肌',
  'soleus=比目鱼肌',
  'quadriceps=股四头肌',
  'hamstrings=腘绳肌',
  'glutes=臀大肌',
  'hip flexors=髋屈肌',
  'core=核心',
  'thoracolumbar fascia=胸腰筋膜',
  'thoracolumbar junction (T12/L1)=胸腰交界（T12/L1）',
  'latissimus dorsi=背阔肌',
  'erector spinae=竖脊肌',
  'foot intrinsics=足内在肌',
  'ankle stiffness=踝刚度',
  'foot stiffness=足刚度',
  'tendon stiffness=肌腱刚度',
  'elastic energy=弹性势能',
  'stretch-shortening cycle (SSC)=拉伸–缩短周期',
  'stiffness=刚度',
  'power=爆发力',
  'strength=力量',
  'speed=速度',
  'agility=灵敏',
  'coordination=协调性',
  'balance=平衡',
  'flexibility=柔韧性',
  'mobility=活动度',
  'explosiveness=爆发力',
  'rate of force development (RFD)=发力速率',
  'timing gates=计时门',
  '10m split=10 米分段',
  '30m sprint=30 米冲刺',
  '60m dash=60 米',
  '100m dash=100 米',
  'personal best (PB)=个人最好成绩',
  'season best (SB)=赛季最好成绩',
  'photo finish=终点摄影',
  'false start=抢跑',
  'wind reading=风速',
  'tailwind=顺风',
  'headwind=逆风',
  'spikes=钉鞋',
  'resistance bands=弹力带',
  'weight vest=负重背心',
  'timing system=计时系统',
  // 口语高频与防翻车补充
  "athlete's foot=运动员的脚",
  'athlete foot=运动员的脚',
  'ground contact=触地',
  'foot contact=脚部触地',
  'calves=小腿肌群',
  'quads=股四头肌',
  'hammy=腘绳肌',
  'hammies=腘绳肌',
  'achilles=跟腱',
  'PR=个人最好成绩',
  // 日 → 中（静冈短跑学院、sedes100m）
  'スプリント=短跑',
  'スタート=起跑',
  'スタートダッシュ=起跑加速',
  '加速=加速',
  '最高速度=最高速度',
  '接地時間=触地时间',
  '滞空時間=腾空时间',
  'ピッチ=步频',
  'ストライド=步幅',
  'ハードルホップ=跨栏跳',
  'バウンディング=跨步跳',
  'ドリル=专项练习',
  'アキレス腱=跟腱',
  '股関節=髋关节',
  '体幹=躯干',
  '腕振り=摆臂',
  '膝上げ=抬膝',
  'フォーム=跑姿',
  'マーカー走=标志物跑'
].join('\n');

function parseGlossaryLines(rawText) {
  if (!rawText || typeof rawText !== 'string') return [];
  const trimmed = rawText.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const data = JSON.parse(trimmed);
      const out = [];
      if (Array.isArray(data)) {
        for (const item of data) {
          if (item && typeof item === 'object') {
            const src = String(item.src || item.source || item.term || item.en || '').trim();
            const dst = String(item.dst || item.target || item.translation || item.zh || '').trim();
            if (src && dst) out.push({ src, dst });
          }
        }
      } else if (data && typeof data === 'object') {
        for (const [k, v] of Object.entries(data)) {
          if (String(k).trim() && typeof v === 'string' && v.trim()) {
            out.push({ src: String(k).trim(), dst: v.trim() });
          }
        }
      }
      if (out.length > 0) return out;
    } catch (_) {}
  }

  const seps = ['=>', '->', '=', '\t', ','];
  const translateToRe = /\s+translates\s+to\s+/i;
  const out = [];
  for (const rawLine of rawText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (
      !line ||
      line.startsWith('#') ||
      line.startsWith('//') ||
      line.startsWith('---') ||
      line.startsWith('```') ||
      line.startsWith('>') ||
      line.startsWith('**') ||
      /^Reference the following/i.test(line) ||
      /^Translate the following/i.test(line) ||
      /^\{source_text\}$/i.test(line)
    ) {
      continue;
    }

    let src = '';
    let dst = '';
    const tMatch = line.match(translateToRe);
    if (tMatch && tMatch.index > 0) {
      src = line.slice(0, tMatch.index);
      dst = line.slice(tMatch.index + tMatch[0].length);
    } else {
      let sepIdx = -1;
      let sepLen = 0;
      for (const sep of seps) {
        const idx = line.indexOf(sep);
        if (idx > 0) {
          sepIdx = idx;
          sepLen = sep.length;
          break;
        }
      }
      if (sepIdx === -1) continue;
      src = line.slice(0, sepIdx);
      dst = line.slice(sepIdx + sepLen);
    }

    src = src.trim().replace(/^["']|["']$/g, '');
    dst = dst.trim().replace(/^["']|["']$/g, '');
    if (src && dst && !src.includes('{text}') && !dst.includes('{text}')) {
      out.push({ src, dst });
    }
  }
  return out;
}

function mergeGlossaryText(baseText, incomingText, preferIncoming = true) {
  const map = new Map();
  for (const item of parseGlossaryLines(baseText)) {
    map.set(item.src.toLowerCase(), item);
  }
  for (const item of parseGlossaryLines(incomingText)) {
    const k = item.src.toLowerCase();
    if (preferIncoming || !map.has(k)) map.set(k, item);
  }
  return Array.from(map.values())
    .map((item) => `${item.src}=${item.dst}`)
    .join('\n');
}

function updateGlossaryCount() {
  if (!els.glossaryCount || !els.glossary) return;
  const count = parseGlossaryLines(els.glossary.value).length;
  els.glossaryCount.textContent = count > 0 ? `(${count}条)` : '';
}

function renderCustomModelOptions() {
  if (!els.customModelGroup) return;
  els.customModelGroup.innerHTML = '';
  if (customModels.length === 0) {
    els.customModelGroup.classList.add('hidden');
    return;
  }
  els.customModelGroup.classList.remove('hidden');
  customModels.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = `${m.name} (自定义)`;
    els.customModelGroup.appendChild(opt);
  });
}

function updateDeleteBtnVisibility() {
  if (!els.delModelBtn) return;
  const val = els.provider.value;
  const isCustom = customModels.some((m) => m.id === val);
  els.delModelBtn.classList.toggle('hidden', !isCustom);
}

function saveCurrentProviderProfile() {
  const p = els.provider.value;
  if (!p || p === 'google_free') return;
  const profile = {
    baseUrl: els.baseUrl.value.trim(),
    apiKey: els.apiKey.value.trim(),
    model: els.model.value.trim()
  };
  providerProfiles[p] = profile;

  // Also sync to customModels array if it is a user-created model
  const customIdx = customModels.findIndex((m) => m.id === p);
  if (customIdx !== -1) {
    customModels[customIdx] = {
      ...customModels[customIdx],
      ...profile
    };
  }
}

function collectSettingsFromUI() {
  saveCurrentProviderProfile();
  return {
    enabled: els.enabled.checked,
    provider: els.provider.value,
    baseUrl: els.baseUrl.value.trim(),
    apiKey: els.apiKey.value.trim(),
    model: els.model.value.trim(),
    targetLang: els.targetLang.value,
    domainPreset: els.domainPreset.value,
    customPrompt: els.customPrompt.value.trim(),
    glossary: els.glossary ? els.glossary.value.trim() : '',
    displayMode: els.displayMode.value,
    batchSize: Math.max(5, Math.min(30, Number(els.batchSize.value) || 15)),
    concurrency: Math.max(1, Math.min(8, Math.floor(Number(els.concurrency.value) || 1))),
    fontSize: Number(els.fontSize.value) || 22,
    bottomOffset: Number(els.bottomOffset.value) || 48,
    autoDownloadSrt: !!els.autoDownloadSrt.checked,
    providerProfiles,
    customModels
  };
}

function applySettingsToUI(s) {
  providerProfiles = { ...(s.providerProfiles || {}) };
  customModels = Array.isArray(s.customModels) ? [...s.customModels] : [];
  renderCustomModelOptions();

  els.enabled.checked = !!s.enabled;
  els.provider.value = s.provider || 'ollama';
  // Fallback if saved provider no longer exists
  if (!els.provider.value && els.provider.options.length > 0) {
    els.provider.selectedIndex = 0;
  }
  updateDeleteBtnVisibility();

  els.baseUrl.value = s.baseUrl || '';
  els.apiKey.value = s.apiKey || '';
  els.model.value = s.model || '';
  // Seed current provider profile if not yet stored
  if (s.provider && s.provider !== 'google_free' && !providerProfiles[s.provider]) {
    providerProfiles[s.provider] = {
      baseUrl: s.baseUrl || '',
      apiKey: s.apiKey || '',
      model: s.model || ''
    };
  }
  els.targetLang.value = s.targetLang || '简体中文';
  els.domainPreset.value = s.domainPreset || 'general';
  els.customPrompt.value = s.customPrompt || '';
  if (els.glossary) {
    els.glossary.value = s.glossary || '';
    updateGlossaryCount();
  }
  els.displayMode.value = s.displayMode || 'bilingual';
  els.batchSize.value = s.batchSize || 15;
  if (els.concurrency) els.concurrency.value = Math.max(1, Math.min(8, Number(s.concurrency) || 1));
  els.fontSize.value = s.fontSize || 22;
  els.fontSizeVal.textContent = els.fontSize.value;
  els.bottomOffset.value = s.bottomOffset || 48;
  els.bottomOffsetVal.textContent = els.bottomOffset.value;
  els.autoDownloadSrt.checked = !!s.autoDownloadSrt;
}

async function getActiveTab() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0];
}

async function notifyActiveTab(message) {
  const tab = await getActiveTab();
  if (!tab || !tab.id) return null;
  try {
    return await chrome.tabs.sendMessage(tab.id, message);
  } catch (_) {
    return null;
  }
}

/** Query every frame and return the status of the frame that owns the video (or the top frame). */
async function getPageStatus(withDiag = false) {
  const tab = await getActiveTab();
  if (!tab || !tab.id) return { best: null, all: [] };
  let frames = [{ frameId: 0 }];
  try {
    frames = (await chrome.webNavigation.getAllFrames({ tabId: tab.id })) || frames;
  } catch (_) {}
  const all = await Promise.all(
    frames.map((f) =>
      chrome.tabs
        .sendMessage(tab.id, { type: 'GET_PAGE_STATUS', withDiag }, { frameId: f.frameId })
        .then((res) => (res ? { frameId: f.frameId, ...res } : null))
        .catch(() => null)
    )
  );
  const valid = all.filter(Boolean);
  const best =
    valid.find((r) => r.cueCount > 0) || valid.find((r) => r.hasVideo) || valid.find((r) => r.frameId === 0) || null;
  return { best, all: valid, tabId: tab.id };
}

async function saveAndSyncSettings(showMsg = true) {
  const settings = collectSettingsFromUI();
  const res = await chrome.runtime.sendMessage({ type: 'SAVE_SETTINGS', settings });
  if (res && res.ok) {
    await notifyActiveTab({ type: 'SETTINGS_UPDATED', settings: res.settings });
    if (showMsg) {
      els.testResult.className = 'msg ok';
      els.testResult.textContent = '设置已保存并同步到当前视频';
    }
  }
}

async function refreshPageStatus() {
  const { best: res } = await getPageStatus(false);
  if (!res) {
    els.pageStatusText.textContent = '当前页面未检测到视频播放器';
    els.pageSubSource.textContent = '请打开飞牛OS视频播放页';
    return;
  }
  if (!res.hasVideo) {
    els.pageStatusText.textContent = '未检测到 <video> 元素';
    els.pageSubSource.textContent = '请先开始播放视频';
  } else if (res.cueCount === 0) {
    els.pageStatusText.textContent = '已检测到视频，等待加载字幕';
    els.pageSubSource.textContent = '可直接拖入 .srt 文件或点击右侧导入';
  } else {
    els.pageStatusText.textContent = `已加载 ${res.cueCount} 条字幕（已译 ${res.translatedCount}）`;
    els.pageSubSource.textContent = res.lastError ? `错误: ${res.lastError}` : res.subtitleSource || '';
  }
}

// Event Listeners
let autoSaveTimer = null;
function scheduleAutoSave() {
  saveCurrentProviderProfile();
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => saveAndSyncSettings(false), 250);
}

els.provider.addEventListener('change', () => {
  const nextProv = els.provider.value;
  const saved = providerProfiles[nextProv];
  const preset = PRESETS[nextProv];
  const custom = customModels.find((m) => m.id === nextProv);

  if (saved) {
    els.baseUrl.value = saved.baseUrl || (custom && custom.baseUrl) || (preset && preset.baseUrl) || '';
    els.model.value = saved.model || (custom && custom.model) || (preset && preset.model) || '';
    els.apiKey.value = saved.apiKey !== undefined ? saved.apiKey : (custom && custom.apiKey) || (preset && preset.apiKey) || '';
  } else if (custom) {
    els.baseUrl.value = custom.baseUrl || '';
    els.model.value = custom.model || '';
    els.apiKey.value = custom.apiKey || '';
  } else if (preset) {
    els.baseUrl.value = preset.baseUrl;
    els.model.value = preset.model;
    if (preset.apiKey !== undefined) els.apiKey.value = preset.apiKey;
  }
  updateDeleteBtnVisibility();
  saveAndSyncSettings(false);
});

// Custom Model CRUD handlers
els.addModelBtn?.addEventListener('click', () => {
  const isHidden = els.newModelBox.classList.contains('hidden');
  if (isHidden) {
    els.newModelBox.classList.remove('hidden');
    els.newModelName.value = '';
    els.newModelBaseUrl.value = 'https://';
    els.newModelCode.value = '';
    els.newModelApiKey.value = '';
    els.newModelTestResult.className = 'msg';
    els.newModelTestResult.textContent = '';
    els.newModelName.focus();
  } else {
    els.newModelBox.classList.add('hidden');
  }
});

els.cancelAddModelBtn?.addEventListener('click', () => {
  els.newModelBox.classList.add('hidden');
});

function showNewTestResult(text, isOk) {
  if (!els.newModelTestResult) return;
  if (isOk === null) {
    els.newModelTestResult.className = 'msg';
  } else {
    els.newModelTestResult.className = isOk ? 'msg ok' : 'msg err';
  }
  els.newModelTestResult.textContent = text;
}

els.testNewModelBtn?.addEventListener('click', async () => {
  const baseUrl = els.newModelBaseUrl.value.trim();
  const model = els.newModelCode.value.trim();
  const apiKey = els.newModelApiKey.value.trim();
  const targetLang = els.targetLang.value || '简体中文';

  if (!baseUrl) {
    showNewTestResult('请先填写 API Base URL', false);
    els.newModelBaseUrl.focus();
    return;
  }
  if (!model) {
    showNewTestResult('请先填写模型名称', false);
    els.newModelCode.focus();
    return;
  }

  showNewTestResult('正在测试连接此新配置...', null);
  const res = await chrome.runtime.sendMessage({
    type: 'TEST_CONNECTION',
    settings: {
      provider: 'custom',
      baseUrl,
      model,
      apiKey,
      targetLang
    }
  });

  if (res && res.ok) {
    showNewTestResult(`连接成功 (${res.latencyMs}ms): ${res.reply}`, true);
  } else {
    showNewTestResult(`连接失败: ${(res && res.error) || '未知错误'}`, false);
  }
});

function collectNewModelData() {
  const name = els.newModelName.value.trim();
  const baseUrl = els.newModelBaseUrl.value.trim();
  const model = els.newModelCode.value.trim();
  const apiKey = els.newModelApiKey.value.trim();

  if (!name) {
    alert('请输入模型备注别名（例如：通义千问Plus、中转API）');
    els.newModelName.focus();
    return null;
  }
  const id = `custom_${Date.now()}`;
  return { id, name, baseUrl, model, apiKey };
}

// 选项 A：保存并立即使用（切换当前视频调用的模型）
els.saveAndUseModelBtn?.addEventListener('click', () => {
  const newMod = collectNewModelData();
  if (!newMod) return;

  customModels.push(newMod);
  providerProfiles[newMod.id] = {
    baseUrl: newMod.baseUrl,
    model: newMod.model,
    apiKey: newMod.apiKey
  };
  renderCustomModelOptions();

  // 此时用户明确要求切换：切换并同步给播放器
  els.provider.value = newMod.id;
  els.baseUrl.value = newMod.baseUrl;
  els.model.value = newMod.model;
  els.apiKey.value = newMod.apiKey;
  updateDeleteBtnVisibility();
  els.newModelBox.classList.add('hidden');

  saveAndSyncSettings(true);
});

// 选项 B：仅保存备用（绝对不修改当前正在跑的翻译引擎！）
els.saveOnlyModelBtn?.addEventListener('click', () => {
  const newMod = collectNewModelData();
  if (!newMod) return;

  customModels.push(newMod);
  providerProfiles[newMod.id] = {
    baseUrl: newMod.baseUrl,
    model: newMod.model,
    apiKey: newMod.apiKey
  };
  renderCustomModelOptions();

  // 注意：保持 els.provider.value 原封不动！视频播放器继续使用当前旧模型翻译！
  els.newModelBox.classList.add('hidden');
  saveAndSyncSettings(false);

  els.testResult.className = 'msg ok';
  els.testResult.textContent = `已添加模型「${newMod.name}」到列表备用，当前调用模型不受影响`;
});

els.delModelBtn?.addEventListener('click', () => {
  const currentId = els.provider.value;
  const mod = customModels.find((m) => m.id === currentId);
  if (!mod) return;
  if (!confirm(`确定要删除自定义模型配置「${mod.name}」吗？`)) return;

  customModels = customModels.filter((m) => m.id !== currentId);
  delete providerProfiles[currentId];
  renderCustomModelOptions();

  // Switch back to zhipu or google_free
  els.provider.value = 'zhipu';
  els.provider.dispatchEvent(new Event('change'));
  saveAndSyncSettings(false);
});

[els.baseUrl, els.model, els.apiKey, els.customPrompt, els.glossary, els.batchSize, els.concurrency].forEach((el) => {
  el?.addEventListener('input', () => {
    if (el === els.glossary) updateGlossaryCount();
    scheduleAutoSave();
  });
});

els.presetTrackGlossaryBtn?.addEventListener('click', () => {
  if (!els.glossary) return;
  // Keep user's custom translations if already defined for the same term
  els.glossary.value = mergeGlossaryText(els.glossary.value, TRACK_GLOSSARY_SAMPLE, false);
  updateGlossaryCount();
  saveAndSyncSettings(false);
  els.testResult.className = 'msg ok';
  els.testResult.textContent = `已合并田径常用术语模板（共 ${parseGlossaryLines(els.glossary.value).length} 条），已自动触发重译`;
});

els.importGlossaryBtn?.addEventListener('click', () => {
  els.glossaryFileInput?.click();
});

els.glossaryFileInput?.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file || !els.glossary) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      const imported = parseGlossaryLines(reader.result);
      if (imported.length === 0) {
        els.testResult.className = 'msg err';
        els.testResult.textContent = '未能从文件中识别出术语（请使用每行 原文=译文 或 CSV/JSON 格式）';
        return;
      }
      els.glossary.value = mergeGlossaryText(els.glossary.value, reader.result, true);
      updateGlossaryCount();
      saveAndSyncSettings(false);
      els.testResult.className = 'msg ok';
      els.testResult.textContent = `成功导入 ${imported.length} 条术语（当前共 ${parseGlossaryLines(els.glossary.value).length} 条）`;
    }
  };
  reader.readAsText(file, 'utf-8');
  els.glossaryFileInput.value = '';
});

els.exportGlossaryBtn?.addEventListener('click', () => {
  if (!els.glossary) return;
  const content = els.glossary.value.trim();
  if (!content) {
    els.testResult.className = 'msg err';
    els.testResult.textContent = '当前术语表为空，无需导出';
    return;
  }
  const blob = new Blob([content + '\n'], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'srt-ai-glossary.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
});

els.fontSize.addEventListener('input', () => {
  els.fontSizeVal.textContent = els.fontSize.value;
});

els.bottomOffset.addEventListener('input', () => {
  els.bottomOffsetVal.textContent = els.bottomOffset.value;
});

[els.enabled, els.targetLang, els.domainPreset, els.displayMode, els.fontSize, els.bottomOffset, els.autoDownloadSrt].forEach((el) => {
  el.addEventListener('change', () => saveAndSyncSettings(false));
});

els.saveBtn.addEventListener('click', () => saveAndSyncSettings(true));

els.testBtn.addEventListener('click', async () => {
  await saveAndSyncSettings(false);
  els.testResult.className = 'msg';
  els.testResult.textContent = '正在测试连接...';
  const settings = collectSettingsFromUI();
  const res = await chrome.runtime.sendMessage({ type: 'TEST_CONNECTION', settings });
  if (res && res.ok) {
    els.testResult.className = 'msg ok';
    els.testResult.textContent = `连接成功 (${res.latencyMs}ms): ${res.reply}`;
  } else {
    els.testResult.className = 'msg err';
    els.testResult.textContent = `连接失败: ${(res && res.error) || '未知错误'}`;
  }
});

els.importSrtBtn.addEventListener('click', () => {
  els.popupFileInput.click();
});

els.exportSrtBtn.addEventListener('click', async () => {
  const res = await notifyActiveTab({ type: 'EXPORT_SRT' });
  if (res && res.ok) {
    els.cacheMsg.textContent = `已下载: ${res.fileName}`;
  } else {
    els.cacheMsg.textContent = (res && res.error) || '当前页面还没有可导出的字幕';
  }
});

els.popupFileInput.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    if (typeof reader.result === 'string') {
      await notifyActiveTab({
        type: 'LOAD_SRT_TEXT',
        content: reader.result,
        fileName: file.name
      });
      await refreshPageStatus();
    }
  };
  reader.readAsText(file, 'utf-8');
  els.popupFileInput.value = '';
});

els.retranslateBtn?.addEventListener('click', async () => {
  const { best, tabId } = await getPageStatus(false);
  if (!tabId || !best) {
    els.cacheMsg.textContent = '当前页面未检测到视频字幕';
    return;
  }
  let res = null;
  try {
    res = await chrome.tabs.sendMessage(tabId, { type: 'RETRANSLATE_CURRENT' }, { frameId: best.frameId });
  } catch (_) {}
  if (res && res.ok) {
    els.cacheMsg.textContent = res.started
      ? '已清除当前视频缓存，正在用当前模型重新翻译...'
      : '已清除当前视频缓存';
    await refreshPageStatus();
  } else {
    els.cacheMsg.textContent = (res && res.error) || '当前页面还没有可重译的字幕';
  }
});

els.clearCacheBtn.addEventListener('click', async () => {
  const res = await chrome.runtime.sendMessage({ type: 'CLEAR_CACHE' });
  if (res && res.ok) {
    els.cacheMsg.textContent = `已清除 ${res.removed} 部视频缓存`;
  }
});

// Diagnostics
document.getElementById('diagBtn').addEventListener('click', async () => {
  const out = document.getElementById('diagOutput');
  out.value = '正在收集...';
  const { all, tabId } = await getPageStatus(true);
  let net = null;
  try {
    net = await chrome.runtime.sendMessage({ type: 'GET_TAB_REQUESTS', tabId });
  } catch (_) {}
  const report = {
    version: chrome.runtime.getManifest().version,
    ua: navigator.userAgent,
    frames: all,
    mediaRequestCount: net && net.mediaCount,
    requests: ((net && net.requests) || []).map((r) => {
      let clean = (r.url || '').split('#')[0].split('?')[0];
      clean = clean.replace(/\/dvt2=[^/]+\//gi, '/dvt2=[REDACTED]/');
      const hasQuery = (r.url || '').includes('?') ? '?[REDACTED]' : '';
      const u = `${clean}${hasQuery}`;
      const displayUrl = u.length > 150 ? `${u.slice(0, 70)}...${u.slice(-60)}` : u;
      return `${r.status} ${r.type} [${r.ct.split(';')[0]}] ${displayUrl}`;
    })
  };
  out.value = JSON.stringify(report, null, 2);
});

document.getElementById('copyDiagBtn').addEventListener('click', async () => {
  const out = document.getElementById('diagOutput');
  out.select();
  try {
    await navigator.clipboard.writeText(out.value);
  } catch (_) {
    document.execCommand('copy');
  }
});

// Standalone window support
const isStandalone = window.location.search.includes('standalone') || window.innerWidth > 450;
if (isStandalone && els.openStandaloneBtn) {
  els.openStandaloneBtn.style.display = 'none';
}

els.openStandaloneBtn?.addEventListener('click', () => {
  const url = chrome.runtime.getURL('src/popup/popup.html?standalone=1');
  if (chrome.windows && chrome.windows.create) {
    chrome.windows.create({
      url,
      type: 'popup',
      width: 440,
      height: 680,
      focused: true
    });
    window.close();
  } else {
    window.open(url, '_blank');
  }
});

// Immediate save on blur / close so half-typed keys or URLs are never lost
function flushImmediateSave() {
  saveCurrentProviderProfile();
  const settings = collectSettingsFromUI();
  chrome.storage.local.set({ srtAiSettings: settings }).catch(() => {});
}

window.addEventListener('beforeunload', flushImmediateSave);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushImmediateSave();
});

// Init
(async function init() {
  const res = await chrome.runtime.sendMessage({ type: 'GET_SETTINGS' });
  if (res && res.ok && res.settings) {
    applySettingsToUI(res.settings);
  }
  await refreshPageStatus();
})();
