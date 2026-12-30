const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/>',
  activity: '<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M4 12h16"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"/>',
  git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7v10M18 9c0 5-12 2-12 8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trend: '<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
  edit: '<path d="m15 5 4 4M4 20l4.5-1L20 7.5a2.1 2.1 0 0 0-3-3L5.5 16z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  rocket: '<path d="M14 5c3-2 6-2 6-2s0 3-2 6l-6 6-5-5z"/><path d="m8 9-4 1-2 4 6 1M13 15l-1 6 4-2 1-4"/><circle cx="15" cy="7" r="1"/>'
};

const LANG_COLORS = ['#5b5bd6', '#8b8bea', '#b4b4f2', '#d9f28b', '#75b99a', '#e3b86b', '#d9879a', '#73a8cf', '#a48ac9', '#94a0b5'];
const STATUS_TEXT = { active: '活跃', warm: '冷却', dormant: '沉睡' };
const VIEW_META = {
  overview: ['工作台', '总览'], projects: ['作品管理', '项目作品'],
  achievements: ['能力证明', '成果证据'], activity: ['成长轨迹', '变更记录'],
  settings: ['偏好', '设置与数据']
};

const state = {
  data: null,
  view: 'overview',
  search: '',
  status: 'all',
  sort: 'recent',
  drawerProjectId: null,
  editingAchievementId: null
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const totalCommits = (projects) => projects.reduce((sum, p) => sum + (p.commitCount || 0), 0);
const avgMaturity = (projects) => projects.length ? Math.round(projects.reduce((s, p) => s + p.maturity, 0) / projects.length) : 0;
const statusPill = (status) => `<span class="status-pill ${esc(status)}"><i></i>${STATUS_TEXT[status] || '未知'}</span>`;
const formatDate = (value, withTime = false) => {
  if (!value) return '暂无';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '暂无';
  return d.toLocaleString('zh-CN', withTime
    ? { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
    : { year: 'numeric', month: '2-digit', day: '2-digit' });
};
const relativeDate = (value) => {
  if (!value) return '暂无提交';
  const days = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86400000));
  if (days === 0) return '今天更新';
  if (days === 1) return '昨天更新';
  if (days < 30) return `${days} 天前更新`;
  if (days < 365) return `${Math.floor(days / 30)} 个月前更新`;
  return `${Math.floor(days / 365)} 年前更新`;
};
const greeting = () => {
  const hour = new Date().getHours();
  const name = state.data?.settings.githubAccount?.login || state.data?.settings.profileName || '开发者';
  if (hour < 6) return `夜深了，${name}`;
  if (hour < 11) return `早上好，${name}`;
  if (hour < 14) return `中午好，${name}`;
  if (hour < 18) return `下午好，${name}`;
  return `晚上好，${name}`;
};
const avatarColor = (name) => {
  const palettes = [
    ['#eeeeff', '#5b5bd6'], ['#e8f6ef', '#218a62'], ['#fff5df', '#a66a13'],
    ['#fdecef', '#ba4552'], ['#eaf3fb', '#3979aa'], ['#f3edfb', '#8156ad']
  ];
  let n = 0;
  for (const c of String(name)) n += c.charCodeAt(0);
  return palettes[n % palettes.length];
};
const avatar = (name, cls = '') => {
  const [bg, fg] = avatarColor(name);
  return `<div class="project-avatar ${cls}" style="background:${bg};color:${fg}">${esc(String(name || '?').slice(0, 1).toUpperCase())}</div>`;
};

function hydrateIcons(root = document) {
  $$('[data-icon]', root).forEach(el => { el.innerHTML = icon(el.dataset.icon); });
}

function toast(message, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast ${type === 'error' ? 'error' : ''}`;
  el.innerHTML = `<span>${icon(type === 'error' ? 'info' : 'check')}</span><div>${esc(message)}</div>`;
  $('#toastStack').appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el.style.transition = '.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3400);
}

function setView(view) {
  state.view = view;
  state.search = '';
  state.status = 'all';
  $$('.nav-item[data-view]').forEach(btn => btn.classList.toggle('active', btn.dataset.view === view));
  const [eyebrow, title] = VIEW_META[view];
  $('#viewEyebrow').textContent = eyebrow;
  $('#viewTitle').textContent = title;
  closeDrawer();
  render();
}

function render() {
  if (!state.data) return;
  $('#navProjectCount').textContent = state.data.projects.length;
  $('#navAchievementCount').textContent = state.data.achievements.length;
  const content = $('#content');
  if (state.view === 'overview') content.innerHTML = renderOverview();
  if (state.view === 'projects') content.innerHTML = renderProjects();
  if (state.view === 'achievements') content.innerHTML = renderAchievements();
  if (state.view === 'activity') content.innerHTML = renderActivity();
  if (state.view === 'settings') content.innerHTML = renderSettings();
  hydrateIcons(content);
  bindViewEvents();
}

function renderOverview() {
  const { projects, achievements, events, lastScanAt } = state.data;
  const commits = totalCommits(projects);
  const active = projects.filter(p => p.status === 'active').length;
  const maturity = avgMaturity(projects);
  const topProjects = [...projects].sort((a, b) => b.maturity - a.maturity || b.commitCount - a.commitCount).slice(0, 5);
  const heroProject = [...projects].sort((a, b) => b.maturity - a.maturity)[0];
  const languageMap = new Map();
  for (const p of projects) {
    for (const l of p.languages) languageMap.set(l.name, (languageMap.get(l.name) || 0) + (l.count || 1));
  }
  const languages = [...languageMap.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  const langTotal = languages.reduce((s, l) => s + l.count, 0);
  let cursor = 0;
  const stops = languages.slice(0, 8).map((l, i) => {
    const start = cursor;
    cursor += l.count / langTotal * 100;
    return `${LANG_COLORS[i % LANG_COLORS.length]} ${start}% ${cursor}%`;
  });
  if (cursor < 100) stops.push(`#e9eaf0 ${cursor}% 100%`);
  const missingMap = new Map();
  for (const p of projects) for (const m of p.missing || []) missingMap.set(m, (missingMap.get(m) || 0) + 1);
  const topMissing = [...missingMap.entries()].sort((a, b) => b[1] - a[1])[0];

  return `
    <section class="page-heading">
      <div><h1>${greeting()}</h1><p>你写过的每一行代码，都值得被看见。迹线正在把它们整理成证据。</p></div>
      <div class="heading-actions"><button class="button secondary" data-action="copy-resume">${icon('copy')}复制履历</button><button class="button secondary" data-action="export-resume">${icon('download')}导出作品履历</button></div>
    </section>

    <section class="hero">
      <div class="hero-copy">
        <div class="hero-kicker"><i></i>${projects.length ? '你的作品证据正在生长' : '从第一个项目开始'}</div>
        <h2>${projects.length ? `不只是「做过」，<br>而是能证明「做成过」。` : `代码很多，<br>但能力不该只躺在文件夹里。`}</h2>
        <p>${projects.length
          ? `已识别 ${projects.length} 个项目、${commits.toLocaleString()} 次真实提交。${heroProject ? `「${esc(heroProject.name)}」是目前最完整的作品样本。` : ''}`
          : '添加项目文件夹，迹线会自动读取 Git 记录、技术栈与工程完整度，生成一份持续更新的作品履历。'}</p>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-line"></div>
        <div class="hero-node">${icon('folder')}</div>
        <div class="hero-node">${icon('code')}</div>
        <div class="hero-node">${icon('git')}</div>
        <div class="hero-node">${icon('rocket')}</div>
        <div class="hero-float">LOCAL-FIRST · AUTO-INDEXED</div>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card"><div class="stat-top"><span>已发现项目</span><div class="stat-icon">${icon('folder')}</div></div><div class="stat-value">${projects.length}<small>个</small></div><div class="stat-note">${projects.filter(p => p.source === 'github').length} 个 GitHub 仓库 · ${projects.filter(p => p.source !== 'github').length} 个本地仓库</div></div>
      <div class="stat-card"><div class="stat-top"><span>累计真实提交</span><div class="stat-icon">${icon('git')}</div></div><div class="stat-value">${commits.toLocaleString()}<small>次</small></div><div class="stat-note positive">不是自述，是 Git 记录</div></div>
      <div class="stat-card"><div class="stat-top"><span>近两周活跃</span><div class="stat-icon">${icon('activity')}</div></div><div class="stat-value">${active}<small>个</small></div><div class="stat-note">${projects.length ? `占全部项目的 ${Math.round(active / projects.length * 100)}%` : '等待扫描项目'}</div></div>
      <div class="stat-card"><div class="stat-top"><span>平均工程成熟度</span><div class="stat-icon">${icon('layers')}</div></div><div class="stat-value">${maturity}<small>/ 100</small></div><div class="stat-note">${projects.length ? 'README、测试、CI、版本等 9 项信号' : '扫描后自动评估'}</div></div>
    </section>

    <section class="dashboard-grid">
      <div class="panel">
        <div class="panel-head"><div><h3>最拿得出手的作品</h3><p>按工程完整度与提交量排序</p></div><button class="text-link" data-action="go-projects">查看全部 ${icon('arrow')}</button></div>
        ${topProjects.length ? `<div class="project-list">${topProjects.map(p => `
          <button class="project-row" data-project="${esc(p.id)}">
            ${avatar(p.name)}
            <div class="project-row-main"><div class="project-row-title"><strong>${esc(p.name)}</strong>${statusPill(p.status)}</div><div class="project-row-sub">${esc([...p.frameworks, ...p.languages.map(l => l.name)].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).join(' · ') || '技术栈待识别')}</div></div>
            <div class="project-row-meta"><b>${p.maturity}<span style="display:inline;color:var(--muted-2);font-size:9px"> / 100</span></b><span>${p.commitCount} 次提交</span></div>
          </button>`).join('')}</div>` : renderInlineEmpty('还没有项目证据', '添加一个你经常写代码的文件夹，剩下的交给迹线。', 'add-project', '添加项目文件夹')}
      </div>

      <div class="panel">
        <div class="panel-head"><div><h3>技术版图</h3><p>按项目文件分布统计</p></div><div class="stat-icon">${icon('code')}</div></div>
        <div class="language-body">
          ${languages.length ? `<div class="donut-wrap"><div class="donut" style="background:conic-gradient(${stops.join(',')})"><div class="donut-center"><b>${languages.length}</b><span>种语言</span></div></div><div class="language-legend">${languages.slice(0, 5).map((l, i) => `<div class="legend-row"><i class="legend-dot" style="background:${LANG_COLORS[i % LANG_COLORS.length]}"></i><span>${esc(l.name)}</span><b>${Math.round(l.count / langTotal * 100)}%</b></div>`).join('')}</div></div>` : `<div class="empty-state" style="padding:35px 15px;border:0"><p style="margin:0">扫描项目后，这里会画出你的技术版图。</p></div>`}
          <div class="insight-box"><span>${icon('spark')}</span><p>${topMissing ? `<strong>一个低成本提升点：</strong>你有 ${topMissing[1]} 个项目缺少「${esc(topMissing[0])}」。先补最成熟的那个，比开新坑更有说服力。` : projects.length ? '<strong>工程信号很完整。</strong>把最成熟的项目整理成案例，说明解决了什么问题、你具体负责了什么。' : '<strong>迹线不会编造经历。</strong>所有结论都来自真实仓库信号，最终表达由你决定。'}</p></div>
        </div>
      </div>
    </section>

    <section class="dashboard-grid" style="margin-top:20px">
      <div class="panel"><div class="panel-head"><div><h3>最近变化</h3><p>${lastScanAt ? `上次扫描 ${formatDate(lastScanAt, true)}` : '尚未扫描'}</p></div><button class="text-link" data-action="go-activity">全部记录 ${icon('arrow')}</button></div>${events.length ? `<div class="activity-mini">${events.slice(0, 4).map(e => activityMiniRow(e)).join('')}</div>` : `<div class="empty-state" style="padding:35px 15px;border:0"><p style="margin:0">完成第一次扫描后，项目增长会记录在这里。</p></div>`}</div>
      <div class="panel"><div class="panel-head"><div><h3>成果证据</h3><p>比赛、奖项、上线与真实反馈</p></div><button class="text-link" data-action="add-achievement">记录一项 ${icon('plus')}</button></div><div class="activity-mini">${achievements.length ? achievements.slice(0, 4).map(a => `<div class="activity-mini-row"><div class="activity-dot">${icon('award')}</div><div class="activity-mini-copy"><strong>${esc(a.title)}</strong><span>${esc(a.date || '日期待补')} · ${esc(a.description || '成果证据')}</span></div></div>`).join('') : `<div class="empty-state" style="padding:30px 15px;border:0"><div class="empty-icon" style="width:42px;height:42px;border-radius:12px;margin-bottom:12px">${icon('award')}</div><p style="margin:0 0 13px">奖项和作品一样，都是能力的硬证据。</p><button class="button secondary small" data-action="add-achievement">${icon('plus')}记录第一项成果</button></div>`}</div></div>
    </section>`;
}

function renderInlineEmpty(title, text, action, label) {
  return `<div class="empty-state" style="padding:42px 20px;border:0"><div class="empty-icon">${icon('folder')}</div><h3>${esc(title)}</h3><p>${esc(text)}</p><button class="button primary" data-action="${action}">${icon('plus')}${esc(label)}</button></div>`;
}

function activityMiniRow(e) {
  const typeIcon = { new: 'folder', commits: 'git', maturity: 'trend', status: 'activity', missing: 'info' }[e.type] || 'activity';
  return `<div class="activity-mini-row"><div class="activity-dot">${icon(typeIcon)}</div><div class="activity-mini-copy"><strong>${esc(e.title)}</strong><span>${esc(e.detail || '')}</span></div></div>`;
}

function getFilteredProjects() {
  let projects = [...state.data.projects];
  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    projects = projects.filter(p => [p.name, p.description, p.path, ...p.frameworks, ...p.languages.map(l => l.name)].join(' ').toLowerCase().includes(q));
  }
  if (state.status !== 'all') projects = projects.filter(p => p.status === state.status);
  if (state.sort === 'maturity') projects.sort((a, b) => b.maturity - a.maturity || b.commitCount - a.commitCount);
  else if (state.sort === 'commits') projects.sort((a, b) => b.commitCount - a.commitCount);
  else if (state.sort === 'name') projects.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
  else projects.sort((a, b) => (b.lastCommitAt || '').localeCompare(a.lastCommitAt || ''));
  return projects;
}

function renderProjects() {
  const projects = getFilteredProjects();
  return `
    <section class="page-heading"><div><h1>项目作品</h1><p>不是项目清单，是你已经做成过什么的证据库。</p></div><div class="heading-actions"><button class="button secondary" data-action="github">${icon('git')}${state.data.settings.githubAccount ? '同步 GitHub' : '连接 GitHub'}</button><button class="button secondary" data-action="export-resume">${icon('download')}导出履历</button><button class="button primary" data-action="add-project">${icon('plus')}添加项目</button></div></section>
    <div class="toolbar">
      <div class="search-box"><span>${icon('search')}</span><input id="projectSearch" placeholder="搜索项目、技术栈或路径…" value="${esc(state.search)}" /></div>
      <div class="filter-tabs">${[['all', '全部'], ['active', '活跃'], ['warm', '冷却'], ['dormant', '沉睡']].map(([key, label]) => `<button class="filter-tab ${state.status === key ? 'active' : ''}" data-filter="${key}">${label}</button>`).join('')}</div>
      <div class="toolbar-spacer"></div>
      <select class="sort-select" id="projectSort"><option value="recent" ${state.sort === 'recent' ? 'selected' : ''}>最近更新</option><option value="maturity" ${state.sort === 'maturity' ? 'selected' : ''}>工程成熟度</option><option value="commits" ${state.sort === 'commits' ? 'selected' : ''}>提交数量</option><option value="name" ${state.sort === 'name' ? 'selected' : ''}>项目名称</option></select>
    </div>
    <div class="project-grid">${projects.length ? projects.map(projectCard).join('') : state.data.projects.length ? `<div class="empty-state"><div class="empty-icon">${icon('search')}</div><h3>没有匹配的项目</h3><p>换个关键词，或者切回「全部」看看。</p><button class="button secondary" data-action="clear-filters">清除筛选</button></div>` : renderInlineEmpty('你的第一个作品证据，从这里开始', '选择一个放项目代码的文件夹。迹线只会读取 Git 与技术栈信息，不会修改你的代码。', 'add-project', '添加项目文件夹')}</div>`;
}

function sourceBadge(p) {
  return p.source === 'github' ? `<span class="chip">GitHub${p.isPrivate ? ' · 私有' : ''}${p.stars ? ` · ★ ${p.stars}` : ''}</span>` : '';
}

function projectCard(p) {
  const stack = [...p.frameworks, ...p.languages.map(l => l.name)].filter((v, i, a) => a.indexOf(v) === i);
  return `<button class="project-card" data-project="${esc(p.id)}">
    <div class="project-card-head">${avatar(p.name)}${statusPill(p.status)}</div>
    <h3>${esc(p.name)}</h3>${sourceBadge(p)}<div class="project-card-desc">${esc(p.description)}</div>
    <div class="stack-chips">${stack.slice(0, 3).map(s => `<span class="chip">${esc(s)}</span>`).join('')}${stack.length > 3 ? `<span class="chip more">+${stack.length - 3}</span>` : ''}${!stack.length ? '<span class="chip">技术栈待识别</span>' : ''}</div>
    <div class="project-card-stats"><span>${icon('git')}${p.commitCount} 次提交</span><span>${icon('clock')}${esc(relativeDate(p.lastCommitAt))}</span></div>
    <div class="maturity-line"><div class="maturity-label"><span>工程成熟度</span><b>${p.maturity} / 100</b></div><div class="maturity-track"><i style="width:${p.maturity}%"></i></div></div>
  </button>`;
}

function renderAchievements() {
  const items = [...state.data.achievements].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return `
    <section class="page-heading"><div><h1>成果证据</h1><p>代码证明你会做，成果证明你做成过。把奖项、上线和反馈留下来。</p></div><div class="heading-actions"><button class="button primary" data-action="add-achievement">${icon('plus')}记录成果</button></div></section>
    <div class="achievement-layout">
      <div class="achievement-list">${items.length ? items.map(a => `
        <article class="achievement-card"><div class="achievement-icon">${icon('award')}</div><div class="achievement-main"><h3>${esc(a.title)}</h3><p>${esc(a.description || '暂无补充说明')}</p><div class="achievement-meta"><span>${esc(a.date || '日期待补')}</span>${a.projectName ? `<span>${esc(a.projectName)}</span>` : ''}${a.evidenceUrl ? `<span>已附链接</span>` : a.evidencePath ? `<span>已附文件路径</span>` : ''}</div></div><div class="achievement-actions">${a.evidenceUrl ? `<button class="icon-btn" data-open-evidence="${esc(a.evidenceUrl)}" title="打开证据链接">${icon('external')}</button>` : ''}<button class="icon-btn" data-edit-achievement="${esc(a.id)}" title="编辑">${icon('edit')}</button><button class="icon-btn" data-delete-achievement="${esc(a.id)}" title="删除">${icon('trash')}</button></div></article>`).join('') : `<div class="empty-state"><div class="empty-icon">${icon('award')}</div><h3>给能力留一个证据</h3><p>比如一次黑客松获奖、一个上线产品、一次真实用户反馈。以后写简历、做升学材料，不必再翻聊天记录。</p><button class="button primary" data-action="add-achievement">${icon('plus')}记录第一项成果</button></div>`}</div>
      <aside class="panel evidence-tip"><h3>什么才算「硬证据」</h3><p>不是写「熟练某某技术」，而是留下能核验的结果。</p><div class="tip-step"><b>1</b><div><strong>比赛与评选</strong><span>名称、奖项等级、获奖时间、证书或公告链接</span></div></div><div class="tip-step"><b>2</b><div><strong>真实上线</strong><span>产品链接、上线时间、用户规模或使用反馈</span></div></div><div class="tip-step"><b>3</b><div><strong>可复现成果</strong><span>仓库、演示视频、文章、专利或软著</span></div></div><div class="tip-step"><b>4</b><div><strong>你的具体贡献</strong><span>负责模块、关键决策、解决的最难问题</span></div></div></aside>
    </div>`;
}

function renderActivity() {
  const events = state.data.events || [];
  const groups = new Map();
  for (const e of events) {
    const day = new Date(e.date).toLocaleDateString('zh-CN');
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day).push(e);
  }
  return `
    <section class="page-heading"><div><h1>变更记录</h1><p>每次扫描，都会记住项目往前走了多少。成长终于不是凭感觉。</p></div><div class="heading-actions"><button class="button primary" data-action="scan">${icon('scan')}立即扫描</button></div></section>
    <div class="activity-list">${events.length ? [...groups.entries()].map(([day, list]) => `<div class="activity-day">${esc(day)}</div>${list.map(e => {
      const typeIcon = { new: 'folder', commits: 'git', maturity: 'trend', status: 'activity', missing: 'info' }[e.type] || 'activity';
      return `<div class="activity-item"><div class="activity-dot">${icon(typeIcon)}</div><div class="activity-item-main"><strong>${esc(e.title)}</strong><p>${esc(e.detail || '')}</p></div><div class="activity-time">${formatDate(e.date, true)}</div></div>`;
    }).join('')}`).join('') : `<div class="empty-state" style="border:0"><div class="empty-icon">${icon('activity')}</div><h3>还没有变化记录</h3><p>先添加项目并完成一次扫描。之后每次新增提交、成熟度变化和项目状态改变，都会自动留痕。</p><button class="button primary" data-action="scan">${icon('scan')}开始第一次扫描</button></div>`}</div>`;
}

function renderSettings() {
  const { settings } = state.data;
  return `
    <section class="page-heading"><div><h1>设置与数据</h1><p>你的作品库由你掌控。所有数据都保存在本机。</p></div></section>
    <div class="settings-grid">
      <div class="panel">
        <div class="settings-section"><h3>GitHub 项目</h3><p>连接后自动导入你有权访问的仓库，无需克隆到本地。与本地已有同名远程仓库自动去重。</p>${settings.githubAccount ? `<div class="root-item"><span>${icon('git')}</span><div class="root-path"><strong>${esc(settings.githubAccount.login)}</strong><span>已连接 · 上次同步 ${esc(state.data.lastGithubSyncAt ? formatDate(state.data.lastGithubSyncAt, true) : '尚未同步')}</span></div><button class="icon-btn" data-action="github" title="同步仓库">${icon('scan')}</button><button class="icon-btn" data-action="disconnect-github" title="断开连接">${icon('trash')}</button></div>` : '<div class="settings-note">尚未连接 GitHub。支持复用 GitHub CLI 登录，或使用只读 Personal Access Token。</div>'}<div class="settings-actions" style="margin-top:15px"><button class="button primary" data-action="github">${icon('git')}${settings.githubAccount ? '同步 GitHub 仓库' : '连接 GitHub'}</button></div></div>
        <div class="settings-section"><h3>个人资料</h3><p>未连接 GitHub 时可填写展示名称，用于问候与导出的作品履历。</p><div class="settings-actions"><input id="profileNameInput" class="profile-input" maxlength="60" placeholder="开发者" value="${esc(settings.profileName || '')}" /><button class="button secondary" data-action="save-profile">保存名称</button></div></div>
        <div class="settings-section"><h3>项目根目录</h3><p>迹线会在这些文件夹中递归寻找 Git 仓库，最多向下扫描 5 层，并自动跳过依赖与构建目录。</p><div class="root-list">${settings.roots.length ? settings.roots.map(root => `<div class="root-item"><span>${icon('folder')}</span><div class="root-path"><strong>${esc(root.split(/[\\/]/).filter(Boolean).pop() || root)}</strong><span>${esc(root)}</span></div><button class="icon-btn" data-open-root="${esc(root)}" title="打开文件夹">${icon('external')}</button><button class="icon-btn" data-remove-root="${esc(root)}" title="移除目录">${icon('trash')}</button></div>`).join('') : '<div class="settings-note">尚未添加项目目录。添加后即可开始扫描。</div>'}</div><div class="settings-actions" style="margin-top:15px"><button class="button primary" data-action="add-project">${icon('plus')}添加项目目录</button><button class="button secondary" data-action="scan">${icon('scan')}重新扫描</button></div></div>
        <div class="settings-section"><h3>已移除项目</h3><p>移除的项目不会出现在作品库和履历中，重新扫描或同步时也会继续跳过。</p>${(settings.hiddenProjects || []).length ? `<div class="settings-note">已排除 ${settings.hiddenProjects.length} 条项目标识</div>` : '<div class="settings-note">当前没有已移除的项目。</div>'}<div class="settings-actions" style="margin-top:13px"><button class="button secondary small" data-action="restore-hidden" ${(settings.hiddenProjects || []).length ? '' : 'disabled'}>${icon('check')}恢复全部已移除项目</button></div></div>
        <div class="settings-section"><h3>导出与备份</h3><p>作品履历适合直接放进简历、作品集或升学材料；备份文件用于完整迁移迹线数据。</p><div class="settings-actions"><button class="button secondary" data-action="export-resume">${icon('download')}导出 Markdown 履历</button><button class="button secondary" data-action="export-backup">${icon('shield')}备份全部数据</button><button class="button secondary" data-action="copy-resume">${icon('copy')}复制履历文本</button></div></div>
        <div class="settings-section"><h3>本地数据位置</h3><p>数据使用原子写入保存，避免进程中断导致文件损坏。</p><div class="data-path" id="dataPath">${esc(state.appInfo?.dataPath || '读取中…')}</div><button class="button ghost small" data-action="open-data-path">${icon('external')}打开数据文件夹</button></div>
      </div>
      <aside class="panel"><div class="settings-section"><h3>隐私承诺</h3><p>迹线是一款本地优先的桌面软件。</p><div class="settings-note">${icon('shield')}<div>本地扫描只读取 Git 元数据、文件名、依赖清单与 README。连接 GitHub 后仅通过官方 API 读取你有权访问的仓库信息，不会上传本地代码。Token 使用系统加密存储。</div></div></div><div class="settings-section"><h3>成熟度怎么算</h3><p>满分 100，来自 9 个可核验的工程信号。</p><div class="signal-list"><span class="signal">README 15</span><span class="signal">LICENSE 10</span><span class="signal">测试 15</span><span class="signal">CI 15</span><span class="signal">远程仓库 10</span><span class="signal">近期活跃 10</span><span class="signal">持续提交 10</span><span class="signal">技术广度 5</span><span class="signal">版本发布 10</span></div></div><div class="settings-section"><h3>关于迹线</h3><p>Version 1.1.1<br>为持续创造的人而做。</p></div></aside>
    </div>`;
}

function openProject(id) {
  const p = state.data.projects.find(x => x.id === id);
  if (!p) return;
  state.drawerProjectId = id;
  const stack = [...p.frameworks, ...p.languages.map(l => l.name)].filter((v, i, a) => a.indexOf(v) === i);
  const signals = [
    ['README', p.hasReadme], ['LICENSE', p.hasLicense], ['自动化测试', p.hasTests], ['CI 流水线', p.hasCi],
    ['远程仓库', !!p.remote], ['近期活跃', p.ageDays <= 30], ['持续提交', p.commitCount >= 10],
    ['技术广度', p.languages.length >= 3], ['版本发布', p.hasReleases]
  ];
  const backdrop = document.createElement('div');
  backdrop.className = 'drawer-backdrop';
  backdrop.id = 'drawerBackdrop';
  backdrop.addEventListener('click', closeDrawer);
  const drawer = document.createElement('aside');
  drawer.className = 'drawer';
  drawer.id = 'projectDrawer';
  drawer.innerHTML = `
    <div class="drawer-head"><div class="drawer-title">${avatar(p.name)}<div><h2>${esc(p.name)}</h2><p>${esc(p.source === 'github' ? p.fullName : p.path)}</p></div></div><button class="icon-btn" data-action="close-drawer" title="关闭">${icon('close')}</button></div>
    <div class="drawer-body">
      <div class="drawer-section"><div class="drawer-actions">${statusPill(p.status)}${sourceBadge(p)}<span class="chip">${esc(relativeDate(p.lastCommitAt))}</span><span class="chip">${p.branch ? esc(p.branch) : '无分支'}</span></div><p style="margin-top:14px">${esc(p.description)}</p></div>
      <div class="drawer-section"><h3>项目数据</h3><div class="detail-grid"><div class="detail-cell"><span>真实提交</span><b>${p.commitCount} 次</b></div><div class="detail-cell"><span>工程成熟度</span><b>${p.maturity} / 100</b></div><div class="detail-cell"><span>跟踪文件</span><b>${p.fileCount} 个</b></div><div class="detail-cell"><span>最近提交</span><b>${formatDate(p.lastCommitAt)}</b></div></div></div>
      <div class="drawer-section"><h3>技术栈</h3><div class="stack-chips">${stack.length ? stack.map(s => `<span class="chip">${esc(s)}</span>`).join('') : '<span class="chip">暂未识别</span>'}</div>${p.languages.length ? `<div class="language-legend">${p.languages.slice(0, 6).map((l, i) => `<div class="legend-row"><i class="legend-dot" style="background:${LANG_COLORS[i]}"></i><span>${esc(l.name)}</span><b>${l.percent}%</b></div>`).join('')}</div>` : ''}</div>
      <div class="drawer-section"><h3>工程信号</h3><div class="signal-list">${signals.map(([label, ok]) => `<span class="signal ${ok ? '' : 'missing'}">${ok ? '✓' : '○'} ${esc(label)}</span>`).join('')}</div>${p.missing.length ? `<p>最值得先补：${esc(p.missing.slice(0, 3).join('、'))}。</p>` : '<p>所有工程信号都已具备，可以重点打磨项目案例表达了。</p>'}</div>
      <div class="drawer-section"><h3>近期提交</h3><div class="commit-list">${p.highlights.length ? p.highlights.map(h => `<div class="commit-item"><i></i><span>${esc(h)}</span></div>`).join('') : '<p>这个仓库还没有提交记录。</p>'}</div></div>
      <div class="drawer-section"><h3>作品链接</h3>${p.remote ? `<div class="settings-actions"><button class="button secondary small" data-open-external="${esc(p.remote)}">${icon('external')}打开远程仓库</button></div>` : '<p>尚未配置远程仓库。项目仍然可以凭本地提交记录被统计。</p>'}${p.source !== 'github' ? `<div class="settings-actions" style="margin-top:10px"><button class="button secondary small" data-open-root="${esc(p.path)}">${icon('folder')}打开项目目录</button></div>` : p.homepage ? `<div class="settings-actions" style="margin-top:10px"><button class="button secondary small" data-open-external="${esc(p.homepage)}">${icon('external')}打开项目主页</button></div>` : ''}</div>
      <div class="drawer-section"><h3>管理项目</h3><p>从作品库移除后，重新扫描或同步 GitHub 也不会再次导入；可在设置中恢复。</p><div class="settings-actions" style="margin-top:10px"><button class="button danger small" data-action="delete-project" data-id="${esc(p.id)}">${icon('trash')}从作品库移除</button></div></div>
    </div>`;
  document.body.append(backdrop, drawer);
  hydrateIcons(drawer);
}

function openGithubModal() {
  const backdrop = $('#modalBackdrop');
  backdrop.hidden = false;
  backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><div><h2>连接 GitHub</h2><p>导入仓库，让没有克隆到本机的作品也被看见。</p></div><button class="icon-btn" data-action="close-modal" title="关闭">${icon('close')}</button></div><form id="githubForm"><div class="modal-body"><div class="settings-note" style="margin-bottom:18px">${icon('shield')}<div>Token 只保存在本机系统加密存储中。建议创建仅需读取仓库权限的 fine-grained token，不要授予任何写权限。</div></div><div class="form-field"><label for="githubToken">Personal Access Token</label><input id="githubToken" name="token" type="password" required autocomplete="off" placeholder="github_pat_…" /></div><p style="font-size:10px;color:var(--muted);line-height:1.7">需要 Metadata: Read、Contents: Read 和 Issues: Read 权限。也可以先在电脑上运行 <code>gh auth login</code>，再回到这里自动复用登录。</p><button type="button" class="button secondary" data-action="open-token-settings">${icon('external')}创建只读 Token</button></div><div class="modal-foot"><button type="button" class="button secondary" data-action="close-modal">取消</button><button type="submit" class="button primary">${icon('git')}连接并导入</button></div></form></div>`;
  hydrateIcons(backdrop);
  backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
  $('#githubForm').onsubmit = connectGithubToken;
  setTimeout(() => $('#githubToken')?.focus(), 30);
}

async function connectGithubToken(e) {
  e.preventDefault();
  const input = $('#githubToken');
  const button = e.currentTarget.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    const result = await window.tracefolio.connectGithubToken(input.value);
    closeModal();
    toast(`已连接 ${result.account.login}，开始导入仓库`);
    await syncGithub();
  } catch (err) { toast(err.message || '连接失败', 'error'); }
  finally { button.disabled = false; }
}

async function openGithub() {
  try {
    if (!state.data.settings.githubAccount) {
      const result = await window.tracefolio.connectGithubCli();
      if (result.needsToken) return openGithubModal();
      toast(`已复用 GitHub CLI 账号 ${result.account.login}`);
    }
    await syncGithub();
  } catch (err) { toast(err.message || 'GitHub 连接失败', 'error'); }
}

async function syncGithub() {
  const overlay = $('#scanOverlay');
  const progress = $('#scanProgress');
  const message = $('#scanMessage');
  overlay.hidden = false;
  $('#scanBtn').disabled = true;
  $('#scanState').classList.add('scanning');
  $('#scanState span').textContent = '正在同步 GitHub 仓库';
  progress.style.width = '4%';
  message.textContent = '读取 GitHub 账号与仓库列表…';
  const unsubscribe = window.tracefolio.onScanProgress(p => {
    progress.style.width = `${Math.round(p.current / Math.max(1, p.total) * 100)}%`;
    message.textContent = `正在导入 ${p.name} · ${p.current}/${p.total}`;
  });
  try {
    const result = await window.tracefolio.syncGithub();
    state.data = await window.tracefolio.getData();
    progress.style.width = '100%';
    message.textContent = `完成，导入 ${result.count} 个仓库`;
    await new Promise(resolve => setTimeout(resolve, 350));
    render();
    toast(`GitHub 同步完成：${result.count} 个仓库${result.skipped ? `，${result.skipped} 个本地已有项目已跳过` : ''}`);
  } catch (err) { toast(err.message || '同步失败', 'error'); }
  finally {
    unsubscribe();
    overlay.hidden = true;
    $('#scanBtn').disabled = false;
    $('#scanState').classList.remove('scanning');
    $('#scanState span').textContent = state.data.lastScanAt ? `上次扫描 ${formatDate(state.data.lastScanAt, true)}` : '本地数据已就绪';
  }
}

function closeDrawer() {
  state.drawerProjectId = null;
  $('#projectDrawer')?.remove();
  $('#drawerBackdrop')?.remove();
}

function openAchievementModal(id = null) {
  const existing = id ? state.data.achievements.find(a => a.id === id) : null;
  state.editingAchievementId = existing?.id || null;
  const backdrop = $('#modalBackdrop');
  backdrop.hidden = false;
  backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><div><h2>${existing ? '编辑成果证据' : '记录一项成果'}</h2><p>留下能核验的结果，以后不必翻聊天记录。</p></div><button class="icon-btn" data-action="close-modal" title="关闭">${icon('close')}</button></div><form id="achievementForm"><div class="modal-body"><div class="form-field"><label for="achievementTitle">成果名称</label><input id="achievementTitle" name="title" required maxlength="120" placeholder="例如：全国青少年科技创新大赛 · 省级二等奖" value="${esc(existing?.title || '')}" /></div><div class="form-row"><div class="form-field"><label for="achievementDate">日期</label><input id="achievementDate" name="date" type="date" value="${esc(existing?.date || '')}" /></div><div class="form-field"><label for="achievementProject">关联项目</label><select id="achievementProject" name="projectId"><option value="">不关联项目</option>${state.data.projects.map(p => `<option value="${esc(p.id)}" ${existing?.projectId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div></div><div class="form-field"><label for="achievementDescription">你具体做成了什么</label><textarea id="achievementDescription" name="description" maxlength="1000" placeholder="负责模块、关键决策、解决的问题、真实结果…">${esc(existing?.description || '')}</textarea></div><div class="form-field"><label for="achievementUrl">证据链接（可选）</label><input id="achievementUrl" name="evidenceUrl" type="url" placeholder="https://…" value="${esc(existing?.evidenceUrl || '')}" /></div><div class="form-field"><label for="achievementPath">本地证据路径（可选）</label><input id="achievementPath" name="evidencePath" placeholder="证书、截图或演示文件的位置" value="${esc(existing?.evidencePath || '')}" /></div></div><div class="modal-foot"><button type="button" class="button secondary" data-action="close-modal">取消</button><button type="submit" class="button primary">${icon('check')}保存证据</button></div></form></div>`;
  hydrateIcons(backdrop);
  backdrop.onclick = (e) => { if (e.target === backdrop) closeModal(); };
  $('#achievementForm').onsubmit = saveAchievement;
  setTimeout(() => $('#achievementTitle')?.focus(), 30);
}

function closeModal() {
  $('#modalBackdrop').hidden = true;
  $('#modalBackdrop').innerHTML = '';
  state.editingAchievementId = null;
}

async function saveAchievement(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const fd = new FormData(form);
  const project = state.data.projects.find(p => p.id === fd.get('projectId'));
  const item = {
    id: state.editingAchievementId || uid(),
    title: String(fd.get('title') || '').trim(),
    date: String(fd.get('date') || ''),
    projectId: String(fd.get('projectId') || ''),
    projectName: project?.name || '',
    description: String(fd.get('description') || '').trim(),
    evidenceUrl: String(fd.get('evidenceUrl') || '').trim(),
    evidencePath: String(fd.get('evidencePath') || '').trim(),
    createdAt: state.data.achievements.find(a => a.id === state.editingAchievementId)?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (!item.title) return;
  if (state.editingAchievementId) {
    state.data.achievements = state.data.achievements.map(a => a.id === state.editingAchievementId ? item : a);
  } else {
    state.data.achievements.unshift(item);
  }
  await window.tracefolio.saveData(state.data);
  closeModal();
  render();
  toast('成果证据已保存');
}

async function addRoots() {
  try {
    const result = await window.tracefolio.addRoots();
    if (result.canceled) return;
    await window.tracefolio.getData().then(data => { state.data = data; });
    render();
    toast(`已添加 ${result.roots.length} 个项目目录，开始扫描`);
    await runScan();
  } catch (err) {
    toast(err.message || '添加目录失败', 'error');
  }
}

async function runScan() {
  if (!state.data.settings.roots.length) return addRoots();
  const overlay = $('#scanOverlay');
  const progress = $('#scanProgress');
  const message = $('#scanMessage');
  overlay.hidden = false;
  $('#scanBtn').disabled = true;
  $('#scanState').classList.add('scanning');
  $('#scanState span').textContent = '正在扫描本地项目';
  progress.style.width = '4%';
  message.textContent = '寻找 Git 仓库…';
  const unsubscribe = window.tracefolio.onScanProgress(p => {
    progress.style.width = `${Math.round(p.current / Math.max(1, p.total) * 100)}%`;
    message.textContent = `正在分析 ${p.name} · ${p.current}/${p.total}`;
  });
  try {
    const result = await window.tracefolio.scan();
    state.data = await window.tracefolio.getData();
    progress.style.width = '100%';
    message.textContent = `完成，发现 ${result.scanned} 个项目`;
    await new Promise(resolve => setTimeout(resolve, 350));
    render();
    toast(`扫描完成：${result.scanned} 个项目，${result.events.length} 条新变化`);
  } catch (err) {
    toast(err.message || '扫描失败', 'error');
  } finally {
    unsubscribe();
    overlay.hidden = true;
    $('#scanBtn').disabled = false;
    $('#scanState').classList.remove('scanning');
    $('#scanState span').textContent = state.data.lastScanAt ? `上次扫描 ${formatDate(state.data.lastScanAt, true)}` : '本地数据已就绪';
  }
}

async function exportResume() {
  try {
    const result = await window.tracefolio.exportMarkdown();
    if (!result.canceled) toast(`履历已导出：${result.filePath}`);
  } catch (err) { toast(err.message || '导出失败', 'error'); }
}

async function exportBackup() {
  try {
    const result = await window.tracefolio.exportBackup();
    if (!result.canceled) toast(`备份已保存：${result.filePath}`);
  } catch (err) { toast(err.message || '备份失败', 'error'); }
}

async function copyResume() {
  try { await window.tracefolio.copyMarkdown(); toast('项目履历已复制到剪贴板'); }
  catch (err) { toast(err.message || '复制失败', 'error'); }
}

function bindViewEvents() {
  const search = $('#projectSearch');
  if (search) {
    search.addEventListener('input', e => {
      state.search = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = $('#projectSearch');
      next.focus(); next.setSelectionRange(pos, pos);
    });
  }
  const sort = $('#projectSort');
  if (sort) sort.addEventListener('change', e => { state.sort = e.target.value; render(); });
}

async function handleAction(action, el) {
  if (action === 'add-project') return addRoots();
  if (action === 'scan') return runScan();
  if (action === 'github') return openGithub();
  if (action === 'open-token-settings') return window.tracefolio.openExternal('https://github.com/settings/personal-access-tokens/new');
  if (action === 'disconnect-github') {
    if (!confirm('断开 GitHub 并移除已导入的 GitHub 项目？本地项目与成果证据会保留。')) return;
    await window.tracefolio.disconnectGithub();
    state.data = await window.tracefolio.getData();
    render();
    toast('已断开 GitHub，本地项目已保留');
    return;
  }
  if (action === 'delete-project') {
    const id = el.dataset.id;
    const project = state.data.projects.find(p => p.id === id);
    if (!project || !confirm(`确定从作品库移除「${project.name}」？\n之后扫描或同步不会再次导入，可在设置中恢复。`)) return;
    await window.tracefolio.deleteProject(id);
    state.data = await window.tracefolio.getData();
    closeDrawer();
    render();
    toast(`已移除「${project.name}」，可在设置中恢复`);
    return;
  }
  if (action === 'restore-hidden') {
    const count = await window.tracefolio.restoreHiddenProjects();
    state.data = await window.tracefolio.getData();
    render();
    toast(`已恢复 ${count} 条排除项，下次扫描或同步将重新导入`);
    return;
  }
  if (action === 'save-profile') {
    const input = $('#profileNameInput');
    state.data.settings.profileName = input.value.trim();
    await window.tracefolio.saveData(state.data);
    render();
    toast('展示名称已保存');
    return;
  }
  if (action === 'export-resume') return exportResume();
  if (action === 'export-backup') return exportBackup();
  if (action === 'copy-resume') return copyResume();
  if (action === 'go-projects') return setView('projects');
  if (action === 'go-activity') return setView('activity');
  if (action === 'add-achievement') return openAchievementModal();
  if (action === 'close-modal') return closeModal();
  if (action === 'close-drawer') return closeDrawer();
  if (action === 'clear-filters') { state.search = ''; state.status = 'all'; return render(); }
  if (action === 'open-data-path') {
    const info = await window.tracefolio.getAppInfo();
    return window.tracefolio.openRoot(info.dataPath.replace(/[\\/][^\\/]+$/, ''));
  }
}

async function init() {
  hydrateIcons();
  state.data = await window.tracefolio.getData();
  state.appInfo = await window.tracefolio.getAppInfo();
  $$('.nav-item[data-view]').forEach(btn => btn.addEventListener('click', () => setView(btn.dataset.view)));
  $('#addFolderBtn').addEventListener('click', addRoots);
  $('#scanBtn').addEventListener('click', runScan);
  $('#githubBtn span:last-child').textContent = state.data.settings.githubAccount ? '同步 GitHub' : '连接 GitHub';

  document.addEventListener('click', async e => {
    const project = e.target.closest('[data-project]');
    if (project) return openProject(project.dataset.project);
    const filter = e.target.closest('[data-filter]');
    if (filter) { state.status = filter.dataset.filter; return render(); }
    const openRoot = e.target.closest('[data-open-root]');
    if (openRoot) return window.tracefolio.openRoot(openRoot.dataset.openRoot);
    const removeRoot = e.target.closest('[data-remove-root]');
    if (removeRoot) {
      const root = removeRoot.dataset.removeRoot;
      const roots = await window.tracefolio.removeRoot(root);
      state.data.settings.roots = roots;
      render();
      toast('目录已移除，已有项目数据仍保留');
      return;
    }
    const openExternal = e.target.closest('[data-open-external]');
    if (openExternal) return window.tracefolio.openExternal(openExternal.dataset.openExternal);
    const evidence = e.target.closest('[data-open-evidence]');
    if (evidence) return window.tracefolio.openExternal(evidence.dataset.openEvidence);
    const editAchievement = e.target.closest('[data-edit-achievement]');
    if (editAchievement) return openAchievementModal(editAchievement.dataset.editAchievement);
    const deleteAchievement = e.target.closest('[data-delete-achievement]');
    if (deleteAchievement) {
      const id = deleteAchievement.dataset.deleteAchievement;
      state.data.achievements = state.data.achievements.filter(a => a.id !== id);
      await window.tracefolio.saveData(state.data);
      render();
      toast('成果证据已删除');
      return;
    }
    const action = e.target.closest('[data-action]');
    if (action) return handleAction(action.dataset.action, action);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeDrawer(); }
  });

  render();
  const info = await window.tracefolio.getAppInfo();
  const dataPath = $('#dataPath');
  if (dataPath) dataPath.textContent = info.dataPath;
  $('#scanState span').textContent = state.data.lastScanAt ? `上次扫描 ${formatDate(state.data.lastScanAt, true)}` : '本地数据已就绪';
}

init().catch(err => {
  console.error(err);
  document.body.innerHTML = `<div style="padding:60px;font-family:system-ui"><h1>迹线启动失败</h1><p>${esc(err.message)}</p></div>`;
});
