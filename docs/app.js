const form = document.querySelector('#ballot');
const voter = document.querySelector('#voter');
const options = document.querySelector('#options');
const save = document.querySelector('#save');
const retry = document.querySelector('#retry');
const results = document.querySelector('#results');
const resultsStatus = document.querySelector('#results-status');
const voteStatus = document.querySelector('#vote-status');
const steps = ['results', 'name', 'ballot'].map(id => ({
  section: document.querySelector(`#${id}-step`),
  heading: document.querySelector(`#${id}-heading`),
}));
const vote = document.querySelector('#vote');
const choices = new Map();
const ballots = new Map();
const configured = Boolean(config.supabaseUrl && config.supabasePublishableKey);
const localPreview = location.protocol === 'file:' ||
  (!configured && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname));
const previewKey = `fewokratie:preview:${config.pollId}`;
const previewNotice = document.querySelector('#preview-notice');
const euros = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', trailingZeroDisplay: 'stripIfInteger' });
let previewStorage;
let ready = false;
let busy = false;

for (const name of config.voters) {
  voter.add(new Option(name, name));
}

for (const option of config.options) {
  const card = document.createElement('article');
  card.className = 'card';

  const title = document.createElement('h3');
  title.textContent = option.title;
  card.append(title);

  if (option.description) {
    const description = document.createElement('p');
    description.textContent = option.description;
    card.append(description);
  }

  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  for (const [src, alt] of option.photos) {
    const photo = document.createElement('img');
    photo.src = src;
    photo.alt = alt;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    gallery.append(photo);
  }
  card.prepend(gallery);

  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = `${euros.format(option.price)} (${euros.format(option.price / config.voters.length)} pro Person)`;
  card.append(price);

  const details = document.createElement('ul');
  details.className = 'details';
  for (const detail of option.details) {
    const item = document.createElement('li');
    if (typeof detail === 'string') {
      item.textContent = detail;
    } else {
      item.textContent = detail.text;
      const route = document.createElement('a');
      route.href = detail.routeUrl;
      route.target = '_blank';
      route.rel = 'noopener noreferrer';
      route.textContent = '(Route)';
      route.setAttribute('aria-label', `Google-Maps-Route für ${option.title} · ${detail.text} (neuer Tab)`);
      item.append(' ', route);
    }
    details.append(item);
  }
  card.append(details);

  const link = document.createElement('a');
  link.href = option.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Unterkunft ansehen';
  link.setAttribute('aria-label', `${option.title} ansehen (neuer Tab)`);
  card.append(link);

  const label = document.createElement('label');
  label.className = 'choice';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('aria-label', `Stimme für ${option.title}`);
  label.append(checkbox, 'Find ich super');

  card.append(label);
  options.append(card);
  choices.set(option.id, checkbox);
}

function showStep(index) {
  for (const [stepIndex, { section }] of steps.entries()) {
    section.hidden = stepIndex !== index;
  }
  steps[index].heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function getSelection() {
  return [...choices].filter(([, checkbox]) => checkbox.checked).map(([id]) => id);
}

function updateControls() {
  const count = getSelection().length;
  save.textContent = count === 1 ? '1 Stimme abgeben' : `${count} Stimmen abgeben`;
  options.disabled = busy;
  save.disabled = busy || !ready || (!count && !ballots.get(voter.value)?.length);
  document.querySelector('#back-to-name').disabled = busy;
}

function showSelection() {
  const selected = ballots.get(voter.value) ?? [];
  for (const [id, checkbox] of choices) {
    checkbox.checked = selected.includes(id);
  }
  updateControls();
}

function showResults() {
  const totals = config.options.map(({ id, title }) => ({
    title,
    count: [...ballots.values()].filter(selected => selected.includes(id)).length,
  }));
  totals.sort((first, second) => second.count - first.count);
  results.replaceChildren();
  for (const { title, count } of totals) {
    const row = document.createElement('li');
    const summary = document.createElement('div');
    summary.className = 'result-summary';
    const name = document.createElement('span');
    name.textContent = title;
    const total = document.createElement('strong');
    total.textContent = count === 1 ? '1 Stimme' : `${count} Stimmen`;
    const bar = document.createElement('progress');
    bar.max = config.voters.length;
    bar.value = count;
    bar.setAttribute('aria-hidden', 'true');
    summary.append(name, total);
    row.append(summary, bar);
    results.append(row);
  }
}

function loadPreview() {
  previewNotice.hidden = false;
  previewNotice.textContent = 'Lokaler Testmodus · Stimmen bleiben in diesem Browser.';
  try {
    const stored = JSON.parse(localStorage.getItem(previewKey) ?? '{}');
    for (const name of config.voters) {
      if (Array.isArray(stored?.[name])) {
        ballots.set(name, stored[name].filter(id => choices.has(id)));
      }
    }
    previewStorage = localStorage;
  } catch {
    previewNotice.textContent = 'Lokaler Testmodus · Stimmen bleiben bis zum Neuladen erhalten.';
  }
  ready = true;
}

async function request(query, { method = 'GET', body } = {}) {
  const endpoint = config.supabaseUrl.replace(/\/$/, '') + '/rest/v1/fewo_ballots';
  const headers = { apikey: config.supabasePublishableKey };
  if (body) {
    headers['Content-Type'] = 'application/json';
    headers.Prefer = 'resolution=merge-duplicates,return=minimal';
  }
  const response = await fetch(`${endpoint}?${query}`, {
    method,
    headers,
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Stimmenspeicher: HTTP ${response.status}`);
  return method === 'GET' ? response.json() : undefined;
}

async function loadBallots() {
  ready = false;
  vote.disabled = true;
  retry.hidden = true;
  resultsStatus.textContent = 'Stimmen werden geladen …';
  updateControls();

  try {
    const query = new URLSearchParams({
      select: 'voter,option_ids',
      poll_id: `eq.${config.pollId}`,
    });
    const rows = await request(query);
    ballots.clear();
    for (const row of rows) {
      ballots.set(row.voter, row.option_ids);
    }
    ready = true;
    resultsStatus.textContent = '';
  } catch {
    retry.hidden = false;
    resultsStatus.textContent = 'Die Stimmen konnten nicht geladen werden.';
  } finally {
    vote.disabled = false;
    showResults();
    showSelection();
  }
}

vote.addEventListener('click', () => showStep(1));
document.querySelector('#back-to-results').addEventListener('click', () => showStep(0));
document.querySelector('#back-to-name').addEventListener('click', () => showStep(1));
document.querySelector('#choose-voter').addEventListener('submit', event => {
  event.preventDefault();
  if (!voter.value) return;
  steps[2].heading.textContent = `${voter.value}, deine Auswahl`;
  showSelection();
  voteStatus.textContent = ready ? '' : resultsStatus.textContent;
  showStep(2);
});
retry.addEventListener('click', loadBallots);
options.addEventListener('change', updateControls);

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (save.disabled) return;

  const name = voter.value;
  const selected = getSelection();

  busy = true;
  voteStatus.textContent = 'Stimmen werden gespeichert …';
  updateControls();

  try {
    if (localPreview) {
      try {
        const stored = JSON.parse(previewStorage?.getItem(previewKey) ?? '{}');
        previewStorage?.setItem(previewKey, JSON.stringify({ ...stored, [name]: selected }));
      } catch {
        previewStorage = undefined;
        previewNotice.textContent = 'Lokaler Testmodus · Stimmen bleiben bis zum Neuladen erhalten.';
      }
    } else {
      await request('on_conflict=poll_id,voter', {
        method: 'POST',
        body: { poll_id: config.pollId, voter: name, option_ids: selected },
      });
    }
    ballots.set(name, selected);
    showResults();
    resultsStatus.textContent = 'Deine Auswahl wurde gespeichert.';
    showStep(0);
  } catch {
    voteStatus.textContent = 'Speichern fehlgeschlagen. Bitte versuche es erneut.';
  } finally {
    busy = false;
    updateControls();
  }
});

if (!choices.size) {
  vote.disabled = true;
  resultsStatus.textContent = 'Die Unterkünfte werden noch hinzugefügt.';
} else if (localPreview) {
  loadPreview();
} else if (configured) {
  loadBallots();
} else {
  resultsStatus.textContent = 'Die Abstimmung ist noch nicht freigeschaltet.';
}
showResults();
