const { app, BrowserWindow, ipcMain, dialog, shell, clipboard, safeStorage } = require('electron');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const { execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);
const DATA_FILE = process.env.TRACEFOLIO_DATA_FILE || path.join(app.getPath('userData'), 'tracefolio-data.json');
let mainWindow;
let scanning = false;
let githubSyncing = false;

function profileName(data) {
  return data.settings.githubAccount?.login || data.settings.profileName || '开发者';
}

const EXT_LANGUAGE = {
  '.js': 'JavaScript', '.jsx': 'JavaScript', '.mjs': 'JavaScript', '.cjs': 'JavaScript',
  '.ts': 'TypeScript', '.tsx': 'TypeScript', '.vue': 'Vue', '.svelte': 'Svelte',
  '.py': 'Python', '.php': 'PHP', '.java': 'Java', '.kt': 'Kotlin', '.kts': 'Kotlin',
  '.go': 'Go', '.rs': 'Rust', '.c': 'C', '.h': 'C', '.cc': 'C++', '.cpp': 'C++',
  '.cxx': 'C++', '.hpp': 'C++', '.cs': 'C#', '.swift': 'Swift', '.m': 'Objective-C',
  '.mm': 'Objective-C++', '.dart': 'Dart', '.rb': 'Ruby', '.lua': 'Lua', '.sh': 'Shell',
  '.html': 'HTML', '.css': 'CSS', '.scss': 'SCSS', '.less': 'Less', '.sql': 'SQL',
  '.xml': 'XML', '.json': 'JSON', '.yaml': 'YAML', '.yml': 'YAML', '.md': 'Markdown'
};

const SKIP_DIRS = new Set([
  'node_modules', '.git', '.next', '.nuxt', 'dist', 'build', 'coverage', '.cache',
  '.venv', 'venv', '__pycache__', '.idea', '.vscode', 'target', 'vendor', '.gradle'
]);

const FRAMEWORK_RULES = [
  ['React', /^react$|^react-dom$/], ['Next.js', /^next$/], ['Vue', /^vue$/], ['Nuxt', /^nuxt$/],
  ['Electron', /^electron$/], ['Vite', /^vite$/], ['Webpack', /^webpack$/], ['Tailwind', /^tailwindcss$/],
  ['Express', /^express$/], ['NestJS', /^@nestjs\/core$/], ['Flask', /^flask$/i], ['Django', /^django$/i],
  ['FastAPI', /^fastapi$/i], ['Spring', /^spring-boot|springframework/i], ['Laravel', /^laravel\/framework$/],
  ['ThinkPHP', /^topthink\//], ['PyQt', /^pyqt[56]$/i], ['Tkinter', /^tkinter$/i], ['TensorFlow', /^tensorflow$/i],
  ['PyTorch', /^torch$/i], ['Pandas', /^pandas$/i], ['NumPy', /^numpy$/i], ['ROS', /^rospy$/i],
  ['Android', /^androidx\.|^com\.android\./], ['Jetpack Compose', /^androidx\.compose\./]
];

function emptyData() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    settings: { roots: [], autoScan: false, theme: 'light', githubAccount: null, githubToken: '', profileName: '', hiddenProjects: [] },
    projects: [],
    achievements: [],
    events: [],
    snapshots: {},
    lastScanAt: null
  };
}

async function loadData() {
  try {
    const raw = await fsp.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return { ...emptyData(), ...parsed, settings: { ...emptyData().settings, ...(parsed.settings || {}) } };
  } catch (err) {
    if (err.code !== 'ENOENT') console.error('读取数据失败:', err);
    return emptyData();
  }
}

async function saveData(data) {
  await fsp.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const temp = `${DATA_FILE}.tmp`;
  const content = JSON.stringify(data, null, 2);
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      await fsp.writeFile(temp, content, 'utf8');
      await fsp.rename(temp, DATA_FILE);
      return;
    } catch (err) {
      lastError = err;
      await new Promise(resolve => setTimeout(resolve, 80 * (attempt + 1)));
    }
  }
  throw lastError;
}

function hash(value) {
  return crypto.createHash('sha1').update(value.toLowerCase()).digest('hex').slice(0, 12);
}

function isHiddenProject(data, project) {
  const hidden = data.settings.hiddenProjects || [];
  return [project.id, project.path, project.remote, project.fullName]
    .filter(Boolean).some(value => hidden.includes(value));
}

function hideProjectKeys(project) {
  return [project.id, project.path, project.remote, project.fullName].filter(Boolean);
}

function git(args, cwd) {
  return execFileAsync('git', args, {
    cwd,
    timeout: 12000,
    maxBuffer: 12 * 1024 * 1024,
    windowsHide: true,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
  }).then(r => r.stdout.trim()).catch(() => '');
}

async function exists(p) {
  try { await fsp.access(p); return true; } catch { return false; }
}

async function readTextIfExists(p, max = 200000) {
  try {
    const stat = await fsp.stat(p);
    if (stat.size > max) return '';
    return await fsp.readFile(p, 'utf8');
  } catch { return ''; }
}

function daysSince(iso) {
  if (!iso) return 99999;
  const diff = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

function statusFromDays(days) {
  if (days <= 14) return 'active';
  if (days <= 60) return 'warm';
  return 'dormant';
}

function normalizeRemote(remote) {
  if (!remote) return '';
  return remote
    .replace(/^git@github\.com:/, 'https://github.com/')
    .replace(/^ssh:\/\/git@github\.com\//, 'https://github.com/')
    .replace(/\.git$/, '');
}

function extractDescription(readme, packageJson, name) {
  try {
    const pkg = packageJson ? JSON.parse(packageJson) : null;
    if (pkg?.description && typeof pkg.description === 'string') return pkg.description.trim();
  } catch {}
  if (!readme) return `${name} 的本地项目`;
  const lines = readme.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  for (const line of lines) {
    const clean = line.replace(/^#+\s*/, '').replace(/[*_`>\[\]]/g, '').trim();
    if (!clean || /^badge|^license|^copyright|^!\[|^<div|^---$/i.test(clean)) continue;
    if (clean.length >= 8 && clean.length <= 180 && clean !== name) return clean;
  }
  return `${name} 的本地项目`;
}

async function collectGitRepos(root) {
  const repos = [];
  const rootStat = await fsp.stat(root);
  const maxDepth = 5;
  async function walk(dir, depth) {
    if (depth > maxDepth) return;
    let entries;
    try { entries = await fsp.readdir(dir, { withFileTypes: true }); } catch { return; }
    if (entries.some(e => e.name === '.git')) {
      repos.push(dir);
      return;
    }
    const children = entries.filter(e => e.isDirectory() && !SKIP_DIRS.has(e.name) && !e.name.startsWith('.'));
    children.sort((a, b) => a.name.localeCompare(b.name));
    for (const child of children) await walk(path.join(dir, child.name), depth + 1);
  }
  if (rootStat.isDirectory()) await walk(root, 0);
  return repos;
}

function frameworksFromText(text) {
  const tokens = new Set(String(text || '').split(/[^A-Za-z0-9@._\-\/]+/).filter(Boolean));
  const names = new Set();
  for (const [label, re] of FRAMEWORK_RULES) {
    if ([...tokens].some(token => re.test(token))) names.add(label);
  }
  return [...names].slice(0, 8);
}

async function analyzeRepo(repoPath, previous) {
  const name = path.basename(repoPath);
  const [countRaw, latestRaw, firstRaw, branch, remoteRaw, logRaw, tagsRaw, filesRaw] = await Promise.all([
    git(['rev-list', '--count', 'HEAD'], repoPath),
    git(['log', '-1', '--format=%cI%x09%s%x09%h'], repoPath),
    git(['log', '--reverse', '--format=%cI', '-1'], repoPath),
    git(['branch', '--show-current'], repoPath),
    git(['remote', '-v'], repoPath),
    git(['log', '-n', '8', '--pretty=format:%s'], repoPath),
    git(['tag', '--list'], repoPath),
    git(['ls-files'], repoPath)
  ]);

  const [lastCommitAt, lastCommitMessage, shortHash] = latestRaw.split('\t');
  const files = filesRaw ? filesRaw.split(/\r?\n/) : [];
  const extCounts = {};
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (EXT_LANGUAGE[ext]) extCounts[ext] = (extCounts[ext] || 0) + 1;
  }
  const langCounts = {};
  for (const [ext, count] of Object.entries(extCounts)) {
    const lang = EXT_LANGUAGE[ext];
    langCounts[lang] = (langCounts[lang] || 0) + count;
  }
  const totalLangFiles = Object.values(langCounts).reduce((a, b) => a + b, 0);
  const languages = Object.entries(langCounts)
    .map(([name, count]) => ({ name, count, percent: totalLangFiles ? Math.round(count / totalLangFiles * 100) : 0 }))
    .sort((a, b) => b.count - a.count);

  const [packageText, requirementsText, pyprojectText, cargoText, goModText, readme] = await Promise.all([
    readTextIfExists(path.join(repoPath, 'package.json')),
    readTextIfExists(path.join(repoPath, 'requirements.txt')),
    readTextIfExists(path.join(repoPath, 'pyproject.toml')),
    readTextIfExists(path.join(repoPath, 'Cargo.toml')),
    readTextIfExists(path.join(repoPath, 'go.mod')),
    readTextIfExists(path.join(repoPath, 'README.md'), 300000)
  ]);

  const lowerFiles = files.map(f => f.toLowerCase());
  const hasReadme = files.some(f => /^readme(\.|$)/i.test(path.basename(f))) || !!readme;
  const hasTests = lowerFiles.some(f => /(^|\/)(tests?|__tests__|spec)(\/|$)|\.(test|spec)\.[^.]+$/.test(f));
  const hasCi = lowerFiles.some(f => /^\.github\/workflows\/.+\.ya?ml$/.test(f) || /^\.gitlab-ci\.yml$/.test(f) || /^jenkinsfile$/.test(f) || /^azure-pipelines\.yml$/.test(f));
  const hasLicense = lowerFiles.some(f => /^license(\.|$)|^copying(\.|$)/.test(f));
  const hasDocker = lowerFiles.some(f => /^dockerfile|^docker-compose|^compose\.ya?ml$/.test(f));
  const hasReleases = !!tagsRaw;
  const commitCount = Number(countRaw) || 0;
  const ageDays = daysSince(lastCommitAt);
  const status = statusFromDays(ageDays);

  const depsText = [packageText, requirementsText, pyprojectText, cargoText, goModText].join('\n');
  const frameworks = frameworksFromText(depsText);
  const maturityParts = [
    [hasReadme, 15, 'README'],
    [hasLicense, 10, 'LICENSE'],
    [hasTests, 15, '测试'],
    [hasCi, 15, 'CI'],
    [!!remoteRaw, 10, '远程仓库'],
    [ageDays <= 30, 10, '近期活跃'],
    [commitCount >= 10, 10, '持续提交'],
    [languages.length >= 3, 5, '技术广度'],
    [hasReleases, 10, '版本发布']
  ];
  const maturity = maturityParts.reduce((sum, [ok, weight]) => sum + (ok ? weight : 0), 0);
  const missing = maturityParts.filter(([ok]) => !ok).map(([, , label]) => label);
  const remoteLine = remoteRaw.split(/\r?\n/).find(l => /\bfetch\b/.test(l)) || '';
  const remote = normalizeRemote(remoteLine.split(/\s+/)[1] || '');

  const id = hash(repoPath);
  const project = {
    id,
    path: repoPath,
    name,
    description: extractDescription(readme, packageText, name),
    branch,
    remote,
    commitCount,
    firstCommitAt: firstRaw || null,
    lastCommitAt: lastCommitAt || null,
    lastCommitMessage: lastCommitMessage || '暂无提交',
    shortHash: shortHash || '',
    languages,
    frameworks,
    fileCount: files.length,
    status,
    ageDays,
    maturity,
    missing,
    hasReadme,
    hasTests,
    hasCi,
    hasLicense,
    hasDocker,
    hasReleases,
    highlights: logRaw ? logRaw.split(/\r?\n/).filter(Boolean).slice(0, 5) : [],
    updatedAt: new Date().toISOString(),
    createdAt: previous?.createdAt || new Date().toISOString()
  };

  if (previous) {
    project.history = [...(previous.history || [])];
    const last = project.history[project.history.length - 1];
    if (!last || last.date !== new Date().toISOString().slice(0, 10)) {
      project.history.push({
        date: new Date().toISOString().slice(0, 10),
        commits: commitCount,
        maturity,
        status,
        lastCommitAt
      });
    }
    project.history = project.history.slice(-120);
  } else {
    project.history = [{
      date: new Date().toISOString().slice(0, 10), commits: commitCount, maturity, status, lastCommitAt
    }];
  }
  return project;
}

async function githubRequest(endpoint, token) {
  const response = await fetch(`https://api.github.com${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'Tracefolio'
    },
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) {
    let message = `GitHub 请求失败 (${response.status})`;
    try {
      const body = await response.json();
      if (body.message) message += `：${body.message}`;
    } catch {}
    throw new Error(message);
  }
  return response;
}

async function readGithubToken(data) {
  if (!data.settings.githubToken) return '';
  try {
    return safeStorage.isEncryptionAvailable()
      ? safeStorage.decryptString(Buffer.from(data.settings.githubToken, 'base64'))
      : '';
  } catch (err) {
    console.error('解密 GitHub 凭证失败:', err);
    throw new Error('无法读取 GitHub 登录凭证，请重新连接');
  }
}

async function storeGithubToken(data, token) {
  data.settings.githubToken = safeStorage.isEncryptionAvailable()
    ? safeStorage.encryptString(token).toString('base64')
    : '';
  await saveData(data);
}

async function githubAccount(data, directToken) {
  const token = directToken || await readGithubToken(data);
  if (!token) return null;
  const response = await githubRequest('/user', token);
  const user = await response.json();
  const account = { login: user.login, name: user.name || user.login, avatarUrl: user.avatar_url };
  data.settings.githubAccount = account;
  await saveData(data);
  return account;
}

async function importGithub(data, token) {
  const user = await (await githubRequest('/user', token)).json();
  const localProjects = (data.projects || []).filter(p => p.source !== 'github');
  const localRemotes = new Set(localProjects.map(p => p.remote.replace(/\.git$/, '').replace(/\/$/, '').toLowerCase()));
  const repos = [];
  let page = 1;
  while (page <= 10) {
    const response = await githubRequest(`/user/repos?per_page=100&page=${page}&affiliation=owner,collaborator,organization_member&sort=updated`, token);
    const batch = await response.json();
    repos.push(...batch);
    if (batch.length < 100) break;
    page++;
  }
  if (!repos.length) return { projects: [], count: 0, skipped: 0 };
  const previous = new Map((data.projects || []).filter(p => p.source === 'github').map(p => [p.fullName, p]));
  const projects = [];
  let index = 0;
  for (const repo of repos) {
    index++;
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('scan:progress', { current: index, total: repos.length, name: repo.name });
    }
    if (localRemotes.has(repo.html_url.toLowerCase())) continue;
    if (isHiddenProject(data, { id: hash(`github:${repo.full_name}`), path: repo.html_url, remote: repo.html_url, fullName: repo.full_name })) continue;
    const old = previous.get(repo.full_name);
    let languages = old?.languages || [];
    if (!old || old.pushedAt !== repo.pushed_at) {
      try {
        const lang = await (await githubRequest(`/repos/${repo.full_name}/languages`, token)).json();
        const total = Object.values(lang).reduce((a, b) => a + b, 0);
        languages = Object.entries(lang).map(([name, bytes]) => ({ name, count: bytes, percent: total ? Math.round(bytes / total * 100) : 0 }))
          .sort((a, b) => b.count - a.count);
      } catch (err) { console.error('读取语言失败:', repo.full_name, err); }
    }
    let commitCount = old?.commitCount || 0;
    if (!old || old.pushedAt !== repo.pushed_at) {
      try {
        const response = await githubRequest(`/repos/${repo.full_name}/commits?per_page=1`, token);
        const link = response.headers.get('link') || '';
        const pages = [...link.matchAll(/[?&]page=(\d+)>/g)].map(m => Number(m[1]));
        const body = await response.json();
        commitCount = pages.length ? Math.max(...pages) : Math.max(1, body.length);
      } catch (err) { if (!/空仓库|\(409\)/.test(err.message)) console.error('读取提交数失败:', repo.full_name, err); }
    }
    let frameworks = old?.frameworks || [];
    if (!old || old.pushedAt !== repo.pushed_at) {
      try {
        const response = await githubRequest(`/repos/${repo.full_name}/contents`, token);
        if (response.status !== 404) {
          const files = await response.json();
          const manifest = files.find(f => /^(package\.json|requirements\.txt|pyproject\.toml|Cargo\.toml|go\.mod)$/.test(f.name));
          if (manifest) {
            const detail = await (await githubRequest(`/repos/${repo.full_name}/contents/${encodeURIComponent(manifest.name)}`, token)).json();
            frameworks = frameworksFromText(Buffer.from(detail.content || '', 'base64').toString('utf8'));
          }
        }
      } catch (err) { if (!/repository is empty/i.test(err.message)) console.error('读取依赖失败:', repo.full_name, err); }
    }
    const lastCommitAt = repo.pushed_at;
    const ageDays = daysSince(lastCommitAt);
    const status = statusFromDays(ageDays);
    const hasReadme = !!repo.description || !!repo.readme;
    const hasLicense = !!repo.license;
    const hasCi = old?.hasCi ?? false;
    const hasTests = old?.hasTests ?? false;
    const hasReleases = old?.hasReleases ?? false;
    const maturity = hasReadme * 15 + hasLicense * 10 + hasTests * 15 + hasCi * 15 + 10 + (ageDays <= 30 ? 10 : 0) + (commitCount >= 10 ? 10 : 0) + (languages.length >= 3 ? 5 : 0) + (hasReleases ? 10 : 0);
    const missing = [[!hasReadme, 'README'], [!hasLicense, 'LICENSE'], [!hasTests, '测试'], [!hasCi, 'CI'], [ageDays > 30, '近期活跃'], [commitCount < 10, '持续提交'], [languages.length < 3, '技术广度'], [!hasReleases, '版本发布']].filter(([ok]) => ok).map(([, label]) => label);
    const history = [...(old?.history || [])];
    if (history[history.length - 1]?.date !== new Date().toISOString().slice(0, 10)) {
      history.push({ date: new Date().toISOString().slice(0, 10), commits: commitCount, maturity, status, lastCommitAt });
    }
    projects.push({
      id: old?.id || hash(`github:${repo.full_name}`), source: 'github', path: repo.html_url,
      fullName: repo.full_name, name: repo.name, description: repo.description || '暂无项目描述',
      branch: repo.default_branch, remote: repo.html_url, homepage: repo.homepage || '',
      commitCount, lastCommitAt, firstCommitAt: repo.created_at, lastCommitMessage: `GitHub · ${repo.private ? '私有仓库' : '公开仓库'}`,
      shortHash: '', languages, frameworks, fileCount: old?.fileCount || 0, status, ageDays, maturity, missing,
      hasReadme, hasTests, hasCi, hasLicense, hasDocker: false, hasReleases,
      isPrivate: repo.private, isFork: repo.fork, isArchived: repo.archived, stars: repo.stargazers_count,
      pushedAt: repo.pushed_at, highlights: old?.highlights || [], history: history.slice(-120),
      updatedAt: new Date().toISOString(), createdAt: old?.createdAt || new Date().toISOString()
    });
  }
  return { projects, count: projects.length, skipped: repos.length - projects.length };
}

function buildEvents(oldProjects, newProjects) {
  const events = [];
  const oldMap = new Map(oldProjects.map(p => [p.id, p]));
  const newMap = new Map(newProjects.map(p => [p.id, p]));
  for (const project of newProjects) {
    const old = oldMap.get(project.id);
    if (!old) {
      events.push({
        id: hash(`new-${project.id}-${Date.now()}`), type: 'new', date: new Date().toISOString(),
        projectId: project.id, projectName: project.name,
        title: `发现新项目「${project.name}」`,
        detail: `${project.commitCount} 次提交 · ${project.languages.slice(0, 3).map(l => l.name).join(' / ') || '待识别技术栈'}`
      });
      continue;
    }
    const delta = project.commitCount - old.commitCount;
    if (delta > 0) events.push({
      id: hash(`commits-${project.id}-${project.commitCount}-${Date.now()}`), type: 'commits',
      date: new Date().toISOString(), projectId: project.id, projectName: project.name,
      title: `「${project.name}」新增 ${delta} 次提交`,
      detail: project.lastCommitMessage
    });
    if (project.maturity !== old.maturity) events.push({
      id: hash(`maturity-${project.id}-${project.maturity}-${Date.now()}`), type: 'maturity',
      date: new Date().toISOString(), projectId: project.id, projectName: project.name,
      title: `「${project.name}」成熟度 ${project.maturity > old.maturity ? '+' : ''}${project.maturity - old.maturity}`,
      detail: project.missing.length ? `仍可补齐：${project.missing.join('、')}` : '项目工程化信号已齐备'
    });
    if (project.status !== old.status) events.push({
      id: hash(`status-${project.id}-${project.status}-${Date.now()}`), type: 'status',
      date: new Date().toISOString(), projectId: project.id, projectName: project.name,
      title: `「${project.name}」变为${{ active: '活跃', warm: '冷却', dormant: '沉睡' }[project.status]}`,
      detail: project.lastCommitMessage
    });
  }
  for (const old of oldProjects) {
    if (old.source === 'github') continue;
    if (!newMap.has(old.id)) events.push({
      id: hash(`missing-${old.id}-${Date.now()}`), type: 'missing', date: new Date().toISOString(),
      projectId: old.id, projectName: old.name, title: `「${old.name}」不在本次扫描范围内`,
      detail: '项目没有被删除，只是当前文件夹未包含它'
    });
  }
  return events;
}

async function scanData(data) {
  if (scanning) throw new Error('已有扫描正在进行');
  if (!data.settings.roots.length) throw new Error('请先添加至少一个项目文件夹');
  scanning = true;
  try {
    const repoPaths = [];
    for (const root of data.settings.roots) {
      if (!(await exists(root))) continue;
      const repos = await collectGitRepos(root);
      for (const repo of repos) if (!repoPaths.includes(repo)) repoPaths.push(repo);
    }
    const oldProjects = data.projects || [];
    const projects = oldProjects.filter(p => p.source === 'github' && !isHiddenProject(data, p));
    for (let i = 0; i < repoPaths.length; i++) {
      const repoPath = repoPaths[i];
      if (isHiddenProject(data, { id: hash(repoPath), path: repoPath })) continue;
      const previous = oldProjects.find(p => p.path.toLowerCase() === repoPath.toLowerCase());
      try {
        projects.push(await analyzeRepo(repoPath, previous));
      } catch (err) {
        console.error('分析项目失败', repoPath, err);
      }
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('scan:progress', {
          current: i + 1, total: repoPaths.length, name: path.basename(repoPath)
        });
      }
    }
    const visibleOld = oldProjects.filter(p => !isHiddenProject(data, p));
    const events = buildEvents(visibleOld, projects);
    data.projects = projects.sort((a, b) => (b.lastCommitAt || '').localeCompare(a.lastCommitAt || ''));
    data.events = [...events, ...(data.events || [])].slice(0, 300);
    data.lastScanAt = new Date().toISOString();
    data.snapshots[new Date().toISOString().slice(0, 10)] = {
      date: new Date().toISOString(),
      projectCount: projects.length,
      commits: projects.reduce((sum, p) => sum + p.commitCount, 0),
      avgMaturity: projects.length ? Math.round(projects.reduce((sum, p) => sum + p.maturity, 0) / projects.length) : 0,
      languages: [...new Set(projects.flatMap(p => p.languages.map(l => l.name)))]
    };
    await saveData(data);
    return { projects, events, lastScanAt: data.lastScanAt, scanned: projects.length };
  } finally {
    scanning = false;
  }
}

function buildMarkdown(data) {
  const lines = [];
  const totalCommits = data.projects.reduce((sum, p) => sum + p.commitCount, 0);
  const langs = [...new Set(data.projects.flatMap(p => p.languages.map(l => l.name)))];
  const avg = data.projects.length ? Math.round(data.projects.reduce((s, p) => s + p.maturity, 0) / data.projects.length) : 0;
  lines.push(`# ${profileName(data)} · 项目与作品履历`, '');
  lines.push(`> 由迹线 Tracefolio 于 ${new Date().toLocaleString('zh-CN')} 从本地 Git 仓库与 GitHub 自动整理`, '');
  lines.push('## 能力概览', '');
  lines.push(`- 项目数量：${data.projects.length}`);
  lines.push(`- 累计提交：${totalCommits.toLocaleString()}`);
  lines.push(`- 技术栈：${langs.join('、') || '暂无'}`);
  lines.push(`- 平均工程成熟度：${avg}/100`, '');
  lines.push('## 项目作品', '');
  const sorted = [...data.projects].sort((a, b) => b.maturity - a.maturity || b.commitCount - a.commitCount);
  for (const p of sorted) {
    const status = { active: '活跃', warm: '冷却', dormant: '沉睡' }[p.status];
    lines.push(`### ${p.name}`, '');
    lines.push(p.description, '');
    lines.push(`- 状态：${status} · 最近提交：${p.lastCommitAt ? new Date(p.lastCommitAt).toLocaleDateString('zh-CN') : '暂无'}`);
    lines.push(`- 技术栈：${[...p.frameworks, ...p.languages.map(l => l.name)].filter((v, i, a) => a.indexOf(v) === i).join(' / ') || '暂无'}`);
    lines.push(`- 工程信号：${p.commitCount} 次提交 · ${p.fileCount} 个文件 · 成熟度 ${p.maturity}/100`);
    if (p.remote) lines.push(`- 仓库：${p.remote}`);
    if (p.missing.length) lines.push(`- 可提升：${p.missing.join('、')}`);
    if (p.highlights.length) {
      lines.push('- 近期进展：');
      for (const h of p.highlights.slice(0, 3)) lines.push(`  - ${h}`);
    }
    lines.push('');
  }
  if (data.achievements.length) {
    lines.push('## 竞赛与成果证据', '');
    for (const a of [...data.achievements].sort((x, y) => (y.date || '').localeCompare(x.date || ''))) {
      lines.push(`- **${a.title}**${a.date ? `（${a.date}）` : ''}${a.description ? `：${a.description}` : ''}${a.evidenceUrl || a.evidencePath ? ` — ${a.evidenceUrl || a.evidencePath}` : ''}`);
    }
    lines.push('');
  }
  lines.push('---', '本地项目从本机仓库读取；GitHub 项目通过 GitHub API 读取。迹线不会上传你的代码或提交记录。');
  return lines.join('\n');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 1080,
    minHeight: 720,
    title: '迹线 Tracefolio',
    backgroundColor: '#f5f6f8',
    icon: path.join(__dirname, '..', 'assets', 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });
  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(async () => {
  if (process.argv.includes('--delete-smoke-test')) {
    try {
      const root = process.env.TRACEFOLIO_SMOKE_ROOT;
      if (!root) throw new Error('缺少 TRACEFOLIO_SMOKE_ROOT');
      const data = emptyData();
      data.settings.roots = [root];
      const first = await scanData(data);
      if (first.scanned !== 1) throw new Error(`预期 1 个项目，实际 ${first.scanned}`);
      const project = first.projects[0];
      data.settings.hiddenProjects = hideProjectKeys(project);
      const second = await scanData(data);
      if (second.scanned !== 0) throw new Error('移除后重新扫描仍重新导入了项目');
      data.settings.hiddenProjects = [];
      const third = await scanData(data);
      if (third.scanned !== 1) throw new Error('恢复排除项后未重新导入项目');
      console.log('DELETE_SMOKE_OK hide=0 restore=1');
      app.quit();
    } catch (err) {
      console.error('DELETE_SMOKE_FAILED', err);
      app.exit(1);
    }
    return;
  }
  if (process.argv.includes('--github-smoke-test')) {
    try {
      const data = emptyData();
      let token = '';
      try { token = (await execFileAsync('gh', ['auth', 'token'], { windowsHide: true, timeout: 10000 })).stdout.trim(); } catch {}
      if (!token) throw new Error('GitHub CLI 未登录');
      const account = await githubAccount(data, token);
      await storeGithubToken(data, token);
      const result = await importGithub(data, token);
      await fsp.writeFile(process.env.TRACEFOLIO_SMOKE_OUTPUT || 'tracefolio-github-smoke.json', JSON.stringify({ account, ...result }, null, 2), 'utf8');
      console.log(`GITHUB_SMOKE_OK account=${account.login} repos=${result.count}`);
      app.quit();
    } catch (err) {
      console.error('GITHUB_SMOKE_FAILED', err);
      app.exit(1);
    }
    return;
  }
  if (process.argv.includes('--smoke-test')) {
    try {
      const root = process.env.TRACEFOLIO_SMOKE_ROOT;
      if (!root) throw new Error('缺少 TRACEFOLIO_SMOKE_ROOT');
      const data = emptyData();
      data.settings.roots = [root];
      const result = await scanData(data);
      await fsp.writeFile(process.env.TRACEFOLIO_SMOKE_OUTPUT || 'tracefolio-smoke.json', JSON.stringify(result, null, 2), 'utf8');
      console.log(`SMOKE_OK projects=${result.scanned}`);
      app.quit();
    } catch (err) {
      console.error('SMOKE_FAILED', err);
      app.exit(1);
    }
    return;
  }
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('github:status', async () => {
  const data = await loadData();
  if (!data.settings.githubToken) return { connected: false, account: null };
  try {
    return { connected: true, account: await githubAccount(data), cliAvailable: true };
  } catch {
    return { connected: false, account: data.settings.githubAccount || null, error: '登录已失效，请重新连接' };
  }
});
ipcMain.handle('github:connect-cli', async () => {
  const data = await loadData();
  let token = '';
  try { token = (await execFileAsync('gh', ['auth', 'token'], { windowsHide: true, timeout: 10000 })).stdout.trim(); } catch {}
  if (!token) return { needsToken: true };
  const account = await githubAccount(data, token);
  await storeGithubToken(data, token);
  return { account, needsToken: false };
});
ipcMain.handle('github:connect-token', async (_, token) => {
  const value = String(token || '').trim();
  if (!value) throw new Error('请输入 GitHub Personal Access Token');
  const data = await loadData();
  const account = await githubAccount(data, value);
  await storeGithubToken(data, value);
  return { account };
});
ipcMain.handle('github:disconnect', async () => {
  const data = await loadData();
  data.settings.githubToken = '';
  data.settings.githubAccount = null;
  data.projects = data.projects.filter(p => p.source !== 'github');
  await saveData(data);
  return true;
});
ipcMain.handle('github:sync', async () => {
  if (githubSyncing) throw new Error('GitHub 同步正在进行');
  githubSyncing = true;
  try {
    const data = await loadData();
    const token = await readGithubToken(data);
    if (!token) throw new Error('请先连接 GitHub');
    const account = await githubAccount(data);
    const result = await importGithub(data, token);
    const oldProjects = data.projects || [];
    const githubProjects = result.projects;
    data.projects = [...oldProjects.filter(p => p.source !== 'github'), ...githubProjects]
      .sort((a, b) => (b.lastCommitAt || '').localeCompare(a.lastCommitAt || ''));
    const events = buildEvents(oldProjects.filter(p => p.source === 'github' && !isHiddenProject(data, p)), data.projects.filter(p => p.source === 'github'));
    data.events = [...events, ...(data.events || [])].slice(0, 300);
    data.lastGithubSyncAt = new Date().toISOString();
    data.lastScanAt = data.lastScanAt || data.lastGithubSyncAt;
    await saveData(data);
    return { ...result, account, projects: githubProjects, events };
  } finally { githubSyncing = false; }
});
ipcMain.handle('projects:delete', async (_, id) => {
  const data = await loadData();
  const project = data.projects.find(p => p.id === id);
  if (!project) return { deleted: false };
  data.projects = data.projects.filter(p => p.id !== id);
  data.settings.hiddenProjects = [...new Set([...(data.settings.hiddenProjects || []), ...hideProjectKeys(project)])];
  await saveData(data);
  return { deleted: true, name: project.name };
});
ipcMain.handle('projects:restore-hidden', async () => {
  const data = await loadData();
  const count = (data.settings.hiddenProjects || []).length;
  data.settings.hiddenProjects = [];
  await saveData(data);
  return count;
});
ipcMain.handle('data:get', async () => loadData());
ipcMain.handle('data:save', async (_, data) => { await saveData(data); return true; });
ipcMain.handle('roots:add', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: '添加项目文件夹', properties: ['openDirectory', 'multiSelections'],
    buttonLabel: '添加并扫描'
  });
  if (result.canceled) return { canceled: true };
  const data = await loadData();
  for (const root of result.filePaths) {
    if (!data.settings.roots.some(r => r.toLowerCase() === root.toLowerCase())) data.settings.roots.push(root);
  }
  await saveData(data);
  return { canceled: false, roots: data.settings.roots };
});
ipcMain.handle('roots:remove', async (_, root) => {
  const data = await loadData();
  data.settings.roots = data.settings.roots.filter(r => r !== root);
  await saveData(data);
  return data.settings.roots;
});
ipcMain.handle('roots:open', async (_, root) => { await shell.openPath(root); return true; });
ipcMain.handle('scan:run', async () => scanData(await loadData()));
ipcMain.handle('export:markdown', async () => {
  const data = await loadData();
  const markdown = buildMarkdown(data);
  const result = await dialog.showSaveDialog(mainWindow, {
    title: '导出项目履历', defaultPath: `代鱼-项目履历-${new Date().toISOString().slice(0, 10)}.md`,
    filters: [{ name: 'Markdown', extensions: ['md'] }]
  });
  if (result.canceled) return { canceled: true };
  await fsp.writeFile(result.filePath, markdown, 'utf8');
  return { canceled: false, filePath: result.filePath };
});
ipcMain.handle('export:backup', async () => {
  const data = await loadData();
  const result = await dialog.showSaveDialog(mainWindow, {
    title: '备份迹线数据', defaultPath: `tracefolio-backup-${new Date().toISOString().slice(0, 10)}.json`,
    filters: [{ name: 'JSON', extensions: ['json'] }]
  });
  if (result.canceled) return { canceled: true };
  await fsp.writeFile(result.filePath, JSON.stringify(data, null, 2), 'utf8');
  return { canceled: false, filePath: result.filePath };
});
ipcMain.handle('export:copy', async () => {
  const data = await loadData();
  clipboard.writeText(buildMarkdown(data));
  return true;
});
ipcMain.handle('app:info', () => ({
  version: app.getVersion(),
  dataPath: DATA_FILE,
  platform: process.platform
}));
ipcMain.handle('shell:open-external', async (_, url) => {
  if (/^https?:\/\//i.test(url)) await shell.openExternal(url);
  return true;
});
