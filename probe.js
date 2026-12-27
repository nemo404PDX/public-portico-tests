const base = new URL('.', import.meta.url);
const cases = [
  ['GET present', 'present.json?query_marker=PORTICO_QUERY_SHOULD_NOT_APPEAR', {method:'GET'}],
  ['HEAD present', 'present.json?query_marker=PORTICO_QUERY_SHOULD_NOT_APPEAR', {method:'HEAD'}],
  ['Missing', 'absent.json?query_marker=PORTICO_QUERY_SHOULD_NOT_APPEAR', {method:'GET'}],
  ['Denied', 'present.json?query_marker=PORTICO_QUERY_SHOULD_NOT_APPEAR', {method:'GET', credentials:'omit'}],
  ['Unsupported', 'present.json?query_marker=PORTICO_QUERY_SHOULD_NOT_APPEAR', {method:'POST', body:'SYNTHETIC_POST_BODY_NOT_LOGGED'}],
  ['Invalid path', '.hidden-probe?query_marker=PORTICO_QUERY_SHOULD_NOT_APPEAR', {method:'GET'}]
];
async function run() {
  const rows = [];
  for (const [label, path, options] of cases) {
    try {
      const result = await fetch(new URL(path, base), {cache:'no-store', ...options});
      const body = await result.text();
      rows.push(label + ': HTTP ' + result.status + ', body ' + new TextEncoder().encode(body).length + ' B');
    } catch (error) { rows.push(label + ': ' + String(error)); }
  }
  const target = document.getElementById('request-probe-results');
  if (target) target.textContent = rows.join('\n');
  console.info('Local request probe complete');
}
document.getElementById('run-probe')?.addEventListener('click', run);
run();
