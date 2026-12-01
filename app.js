(() => {
  const $ = id => document.getElementById(id), data = window.QUESTIONS;
  const key = 'java-revision-progress-v1';
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) {}
  let filtered = [], index = 0, multiDirty = false;
  const save = () => { try { localStorage.setItem(key, JSON.stringify(progress)); } catch (_) {} };
  const choices = q => q.options || [];
  const isMultiple = q => q.kind === '多选题' || q.multiple;

  function addOptions(id, values) {
    const select = $(id);
    for (const value of [...new Set(values)].sort()) {
      const option = document.createElement('option');
      option.value = value; option.textContent = value; select.append(option);
    }
  }
  addOptions('source', data.map(q => q.source));
  addOptions('kind', data.map(q => q.kind));
  function matches(q) {
    const term = $('search').value.toLowerCase().replace(/\s+/g, '');
    return (!$('source').value || q.source === $('source').value)
      && (!$('kind').value || q.kind === $('kind').value)
      && (!term || (q.question + ' ' + q.explanation + ' ' + (q.searchText || '')).toLowerCase().replace(/\s+/g, '').includes(term))
      && (!$('mistakes').checked || progress[q.id]?.wrong || progress[q.id]?.flagged);
  }
  function applyFilters() { filtered = data.filter(matches); index = 0; render(); }

  function updatePalette() {
    const container = $('palette'); container.replaceChildren();
    $('nav-count').textContent = `${filtered.length} 条`;
    filtered.forEach((q, i) => {
      const button = document.createElement('button'), state = progress[q.id] || {};
      button.type = 'button'; button.tabIndex = i === index ? 0 : -1; button.textContent = String(i + 1); button.className = 'palette-item';
      if (state.answered) button.classList.add('done');
      if (state.wrong || state.flagged) button.classList.add('needs-review');
      if (i === index) { button.classList.add('current'); button.setAttribute('aria-current', 'true'); }
      button.setAttribute('aria-label', `第 ${i + 1} 条，${q.source}，题号 ${q.number}${state.wrong ? '，答错' : ''}${state.flagged ? '，已标记' : ''}`);
      button.onclick = () => { index = i; render(); };
      container.append(button);
    });
    const current = container.querySelector('.current');
    if (current) {
      const top = current.offsetTop - container.offsetTop;
      if (top < container.scrollTop || top + current.offsetHeight > container.scrollTop + container.clientHeight)
        container.scrollTop = Math.max(0, top - container.clientHeight / 2);
    }
  }

  function render() {
    const q = filtered[index]; $('card').hidden = !q; $('empty').hidden = !!q;
    $('count').textContent = q ? `第 ${index + 1} / ${filtered.length} 条` : '没有匹配的题目';
    $('prev').disabled = !q || index === 0;
    $('next').disabled = $('next-bottom').disabled = !q || (index === filtered.length - 1 && !($('mistakes').checked && !matches(q)));
    const values = Object.values(progress);
    $('attempts').textContent = values.filter(x => x.answered).length;
    $('wrong-count').textContent = values.filter(x => x.wrong || x.flagged).length;
    updatePalette();
    if (!q) return;
    const state = progress[q.id] || {}, answered = !!state.answered;
    $('source-tag').textContent = q.source; $('type-tag').textContent = q.kind; $('position-tag').textContent = `题号 ${q.number}`;
    $('question').textContent = q.stem || q.question; $('origin').textContent = q.origin; $('answer-text').textContent = q.displayAnswer;
    $('dispute').hidden = !q.dispute; $('dispute').textContent = q.dispute || '';
    $('reference').hidden = !q.reference;
    if (q.reference) { $('reference').href = q.reference; $('reference').textContent = q.referenceLabel; }
    else $('reference').removeAttribute('href');
    $('slide').hidden = !q.image || !!q.imageInitiallyHidden; $('show-source-image').hidden = !q.imageInitiallyHidden;
    $('show-source-image').textContent = '查看资料原页（可能包含答案）';
    if (q.image) $('slide').src = q.image; else $('slide').removeAttribute('src');
    $('solution').hidden = !answered; $('reveal').textContent = answered ? '收起答案' : '查看答案';
    $('status').className = 'status';
    $('status').textContent = !answered ? (!choices(q).length ? '请先自行作答，再查看参考答案。' : isMultiple(q) ? '多选题：选完所有选项后提交。' : '点击选项，即可查看结果。')
      : !q.answer ? '已记录选择。此题存在争议或需自行核对，不自动判分。'
      : state.wrong ? '回答有误，正确答案已显示。' : '回答正确！';
    if (answered && q.answer) $('status').classList.add(state.wrong ? 'incorrect' : 'correct');
    $('buttons').replaceChildren(); multiDirty = false;
    $('favorite').textContent = state.flagged ? '取消标记' : '标记待复习';
    for (const option of choices(q)) {
      const label = document.createElement('label'); label.className = 'option';
      const input = document.createElement('input'); input.type = isMultiple(q) ? 'checkbox' : 'radio';
      input.name = 'answer'; input.value = option.value;
      input.checked = answered && state.answered.includes(option.value);
      const badge = document.createElement('span'); badge.className = 'option-key'; badge.textContent = option.value;
      const content = document.createElement('span'); content.className = 'option-text'; content.textContent = option.text;
      if (answered && q.answer) {
        if (q.answer.includes(option.value)) label.classList.add('answer-correct');
        else if (input.checked) label.classList.add('answer-wrong');
      }
      input.addEventListener('change', () => { if (!isMultiple(q)) commit(input.value); else multiDirty = true; });
      label.append(input, badge, content); $('buttons').append(label);
    }
    $('submit').hidden = !choices(q).length || !isMultiple(q);
  }
  function commit(selected) {
    const q = filtered[index]; if (!q || !selected) return;
    const wrong = q.answer ? selected !== q.answer : false;
    progress[q.id] = { ...(progress[q.id] || {}), answered: selected, wrong };
    save(); render();
  }
  function move(delta) {
    if (!filtered.length) return;
    const q = filtered[index], oldIndex = index;
    if ($('mistakes').checked && !matches(q)) {
      filtered = data.filter(matches);
      index = Math.min(Math.max(0, oldIndex + (delta < 0 ? -1 : 0)), Math.max(0, filtered.length - 1));
      render(); return;
    }
    const next = Math.max(0, Math.min(filtered.length - 1, index + delta));
    if (next !== index) { index = next; render(); }
  }
  for (const id of ['source', 'kind', 'search', 'mistakes']) $(id).addEventListener(id === 'search' ? 'input' : 'change', applyFilters);
  $('prev').onclick = () => move(-1); $('next').onclick = $('next-bottom').onclick = () => move(1);
  $('submit').onclick = () => {
    const selected = [...$('buttons').querySelectorAll('input:checked')].map(x => x.value).sort().join('');
    if (!selected) { $('status').textContent = '请先选择答案，再提交。'; return; }
    commit(selected);
  };
  $('go').onclick = () => {
    const n = Number($('jump').value);
    if (Number.isInteger(n) && n >= 1 && n <= filtered.length) { index = n - 1; render(); }
    else { $('jump').setCustomValidity(`请输入 1 到 ${filtered.length} 的序号`); $('jump').reportValidity(); $('jump').setCustomValidity(''); }
  };
  $('jump').addEventListener('keydown', event => { if (event.key === 'Enter') { event.stopPropagation(); $('go').click(); } });
  $('reveal').onclick = () => { $('solution').hidden = !$('solution').hidden; $('reveal').textContent = $('solution').hidden ? '查看答案' : '收起答案'; };
  $('show-source-image').onclick = () => { $('slide').hidden = !$('slide').hidden; $('show-source-image').textContent = $('slide').hidden ? '查看资料原页（可能包含答案）' : '收起资料原页'; };
  $('favorite').onclick = () => {
    const q = filtered[index]; if (!q) return; const state = progress[q.id] || {};
    progress[q.id] = { ...state, flagged: !state.flagged }; save(); render();
  };
  $('export-progress').onclick = () => {
    const backup = { format: 'java-review-progress', version: 1, progress, current: filtered[index]?.id || null, filters: { source: $('source').value, kind: $('kind').value, search: $('search').value, mistakes: $('mistakes').checked } };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url; link.download = 'java-review-progress.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('import-progress').onclick = () => $('progress-file').click();
  $('progress-file').addEventListener('change', async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('进度文件过大');
      const backup = JSON.parse(await file.text());
      if (backup.format !== 'java-review-progress' || backup.version !== 1 || !backup.progress || typeof backup.progress !== 'object' || Array.isArray(backup.progress)) throw new Error('无效的进度文件');
      const questions = new Map(data.map(q => [q.id, q])), restored = {};
      for (const [id, state] of Object.entries(backup.progress)) {
        const q = questions.get(id);
        if (!q || !state || typeof state !== 'object' || Array.isArray(state)) continue;
        if (state.answered !== undefined && (typeof state.answered !== 'string' || (state.answered && !(isMultiple(q) ? [...state.answered].every(c => choices(q).some(o => o.value === c)) : choices(q).some(o => o.value === state.answered))))) throw new Error(`题目 ${id} 的答题记录无效`);
        restored[id] = { ...(state.answered ? { answered: state.answered } : {}), ...(typeof state.wrong === 'boolean' ? { wrong: state.wrong } : {}), ...(typeof state.flagged === 'boolean' ? { flagged: state.flagged } : {}) };
      }
      if (Object.keys(progress).length && !confirm('导入将替换当前设备上的练习记录。建议先导出备份，确定继续吗？')) return;
      localStorage.setItem(key, JSON.stringify(restored));
      progress = restored;
      const f = backup.filters || {};
      $('source').value = typeof f.source === 'string' ? f.source : '';
      $('kind').value = typeof f.kind === 'string' ? f.kind : '';
      $('search').value = typeof f.search === 'string' ? f.search : '';
      $('mistakes').checked = f.mistakes === true;
      applyFilters();
      const position = filtered.findIndex(q => q.id === backup.current);
      if (position >= 0) { index = position; render(); }
      alert(`已导入 ${Object.keys(restored).length} 条练习记录。`);
    } catch (error) { alert('导入失败：' + (error?.message || '请检查进度文件')); }
    finally { event.target.value = ''; }
  });
  $('reset').onclick = () => { if (confirm('确定清除本浏览器保存的全部练习记录吗？')) { progress = {}; save(); applyFilters(); } };
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
    const target = event.target, tag = target.tagName;
    if (target.isContentEditable || tag === 'TEXTAREA' || tag === 'SELECT' || (tag === 'INPUT' && !['radio', 'checkbox'].includes(target.type))) return;
    const q = filtered[index]; if (!q) return;
    const pressed = event.key.toLowerCase();
    const optionIndex = 'asdf'.indexOf(pressed) >= 0 ? 'asdf'.indexOf(pressed) : /^[1-4]$/.test(pressed) ? Number(pressed) - 1 : -1;
    if (optionIndex >= 0) {
      const inputs = $('buttons').querySelectorAll('input');
      if (inputs[optionIndex]) { event.preventDefault(); inputs[optionIndex].focus(); inputs[optionIndex].click(); }
    } else if (pressed === 'n' || (event.key === 'ArrowRight' && tag !== 'INPUT')) { event.preventDefault(); move(1); }
    else if (pressed === 'p' || (event.key === 'ArrowLeft' && tag !== 'INPUT')) { event.preventDefault(); move(-1); }
    else if (pressed === 'm') { event.preventDefault(); $('favorite').click(); }
    else if (event.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') {
      if (isMultiple(q) && (multiDirty || !progress[q.id]?.answered)) { event.preventDefault(); $('submit').click(); }
      else if (progress[q.id]?.answered || !choices(q).length) { event.preventDefault(); move(1); }
    }
  });
  applyFilters();
})();
