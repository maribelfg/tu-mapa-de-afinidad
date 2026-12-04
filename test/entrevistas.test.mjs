// Tu mapa de afinidad: cada número del informe de ejemplo es su lista de entrevistas, cada cita está tal cual en su
// entrevista, y las instrucciones llevan las reglas que lo garantizan.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const seccion = (md, desde, hasta) => md.slice(md.indexOf(`## ${desde}`), hasta ? md.indexOf(`## ${hasta}`) : undefined);
const tabla = (md) => md.split('\n').filter((l) => l.startsWith('| ') && !/^\| (Lo que pasa|---)/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
const ARRANQUE = 'Haz el mapa de afinidad de mis entrevistas siguiendo github.com/CardanSchool/tu-mapa-de-afinidad';
const MEJORA = 'Quiero proponer una mejora a Tu mapa de afinidad';
const PREGUNTA = 'Tu mapa de afinidad es de código abierto. Si al usarlo has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

const entrevistas = rd('ejemplo/entrevistas.md');
const informe = rd('ejemplo/informe.md');
const ids = [...entrevistas.matchAll(/^## (E\d+) · .+$/gm)].map((m) => m[1]);
const n = ids.length;
const dice = (e, cita) => entrevistas.slice(entrevistas.indexOf(`## ${e} ·`)).split(/\n## /)[0].includes(`«${cita}»`);
const temas = tabla(seccion(informe, 'Los temas', 'Cada tema, con sus citas'))
  .map(([frase, lista, tipo]) => ({ frase, lista: lista.split(', '), tipo }));
const bloques = seccion(informe, 'Cada tema, con sus citas', 'Casos aislados').split('\n### ').slice(1)
  .map((b) => ({ frase: b.split('\n')[0], citas: [...b.matchAll(/^- «(.+)» \((E\d+)\)$/gm)].map((m) => ({ cita: m[1], e: m[2] })) }));

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Una pregunta cada vez.', 'Solo lo que se dijo.', 'Cada cita va tal cual',
    'El número sale de la lista.', 'una cita por cada entrevista de la lista',
    'Cada tema, en una frase que empieza por su «x de n»', 'Un tema necesita al menos dos entrevistas.', 'Se cuentan entrevistas, no menciones.', 'Tampoco propongas soluciones',
    'mire si su empresa lo permite', 'nunca escribes un nombre', 'Antes del informe, enséñale los temas',
    'los mismos apartados, en el mismo orden', 'Repásalo antes de dárselo', 'Si ya existe, no la pises',
    'Si necesitas clonarlo, hazlo en una carpeta temporal nueva', 'no la deduzcas de la sesión de `gh`',
    'Nunca pidas ni guardes claves', 'Lo suyo no viaja.'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

test('el aviso de los datos va en el primer mensaje, antes de pedir las entrevistas', () => {
  const paso1 = a.slice(a.indexOf('1. **Primer mensaje:**'), a.indexOf('2. **El perfil'));
  assert.ok(paso1.indexOf('el aviso sobre los datos de las entrevistas') < paso1.indexOf('que te pase las entrevistas'));
});

test('la pregunta de mejora va una vez, después de entregar y antes de las dos líneas', () => {
  assert.equal(a.split(PREGUNTA).length - 1, 1);
  const p = a.indexOf(PREGUNTA);
  assert.ok(a.indexOf('Último mensaje') < p && p < a.indexOf('Y al final de ese mensaje, dos líneas'));
});

test('las líneas del temario y del día 12, con su UTM', () => {
  assert.ok(a.includes('Tu mapa de afinidad es el día 12 del calendario de adviento de Cardan School'));
  const urls = [rd('AGENTS.md'), rd('README.md')].join('\n').match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 5);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'tu-mapa-de-afinidad', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.ok(['asistente', 'readme'].includes(u.searchParams.get('utm_medium')), url);
  }
});

test('el ejemplo tiene los apartados de la plantilla, en el mismo orden, y dice que es ficticio', () => {
  const ap = (md) => md.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));
  assert.deepEqual(ap(informe), ap(rd('plantilla/informe.md')));
  for (const f of ['ejemplo/informe.md', 'ejemplo/entrevistas.md']) assert.ok(rd(f).includes('**Ejemplo ficticio.**'), f);
});

test('cada tema empieza por su «x de n», y x es su lista de entrevistas, sin repetir y con dos o más', () => {
  assert.ok(temas.length >= 2);
  for (const { frase, lista, tipo } of temas) {
    assert.ok(lista.every((e) => ids.includes(e)), `${frase}: entrevista desconocida`);
    assert.equal(new Set(lista).size, lista.length, `${frase}: lista con repetidas`);
    assert.ok(lista.length >= 2, `${frase}: un tema necesita dos entrevistas`);
    assert.ok(frase.startsWith(`${lista.length} de ${n} `), `${frase}: no empieza por ${lista.length} de ${n}`);
    assert.ok(['Dolor', 'Necesidad', 'Petición', 'Elogio'].includes(tipo), tipo);
  }
  for (let i = 1; i < temas.length; i++) assert.ok(temas[i - 1].lista.length >= temas[i].lista.length, 'de más entrevistas a menos');
});

test('cada tema tiene su bloque, en el mismo orden, con una cita de cada entrevista de su lista, tal cual', () => {
  assert.deepEqual(bloques.map((b) => b.frase), temas.map((t) => t.frase));
  for (const [i, { frase, citas }] of bloques.entries()) {
    assert.deepEqual(citas.map((c) => c.e), temas[i].lista, `${frase}: una cita por entrevista de la lista, en su orden`);
    for (const { cita, e } of citas) assert.ok(dice(e, cita), `${e}: no está «${cita}»`);
  }
});

test('los casos aislados: una cita tal cual, de una sola entrevista, y ninguna cita en dos sitios', () => {
  const aislados = [...seccion(informe, 'Casos aislados', 'Hasta dónde').matchAll(/- \*\*(.+):\*\* «(.+)» \((E\d+)\)/g)];
  assert.ok(aislados.length >= 1);
  for (const [, , cita, e] of aislados) assert.ok(dice(e, cita), `${e}: no está «${cita}»`);
  const todas = [...bloques.flatMap((b) => b.citas.map((c) => c.cita)), ...aislados.map((m) => m[2])];
  assert.equal(new Set(todas).size, todas.length, 'una cita va en un solo tema');
});

test('en el informe no hay porcentajes, y el «en tres líneas» usa las frases de la tabla', () => {
  assert.ok(!/\d+ ?%/.test(informe), 'sin porcentajes');
  const tres = plano(seccion(informe, 'En tres líneas', 'Los temas'));
  for (const [, x, total] of tres.matchAll(/(\d+) de (\d+)/g)) {
    assert.equal(Number(total), n);
    assert.ok(temas.some((t) => t.lista.length === Number(x)), `${x} de ${total}`);
  }
});

test('el informe no lleva nombres: solo E1, E2…', () => {
  assert.ok(!/E\d+ · /.test(seccion(informe, 'Cada tema, con sus citas')), 'sin perfiles ni nombres pegados a la entrevista');
});
