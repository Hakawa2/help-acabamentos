import assert from 'node:assert/strict';
import { readFileSync, accessSync } from 'node:fs';
const read = name => readFileSync(name, 'utf8');
const {whatsapp} = JSON.parse(read('src/contato.json'));
assert.match(whatsapp, /^55[1-9]\d9\d{8}$/, 'Use 55, DDD e celular com nove dígitos');
const html = read('src/components/help.html');
assert.equal(html.split('{{telefone}}').length,2);
for (const id of ['budget','whats','last','phone','especialidades','works','samples']) {
  assert.ok(new RegExp('\\bid=["\']?'+id+'(?=["\' >])').test(html), id);
}
const js=read('public/help/site.js');
assert.ok(js.includes('document.body.dataset.whatsapp'));
assert.doesNotMatch(js+html,/wa\.me\/\d/);
const assets=JSON.parse(js.split('const assets=')[1].split(';window.atlasURI')[0]);
for(const path of Object.values(assets)) accessSync('public'+path);
for(const file of ['index','marmoraria']) accessSync('src/pages/'+file+'.astro');
