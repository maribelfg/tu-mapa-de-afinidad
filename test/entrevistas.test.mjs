// Tus entrevistas: cada número del informe de ejemplo se cuenta en su CSV, cada cita está tal cual en las entrevistas,
// y las instrucciones llevan las reglas que lo garantizan.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const csv = (t) => t.trim().split('\n').map((l) => [...l.matchAll(/("([^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, '').replace(/""/g, '"')).slice(0, -1));
const seccion = (md, desde, hasta) => md.slice(md.indexOf(`## ${desde}`), hasta ? md.indexOf(`## ${hasta}`) : undefined);
const tabla = (md) => md.split('\n').filter((l) => l.startsWith('| ') && !/^\| (Tema|---)/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
const ARRANQUE = 'Saca los datos de mis entrevistas siguiendo github.com/CardanSchool/tus-entrevistas';
const MEJORA = 'Quiero proponer una mejora a Tus entrevistas';
const PREGUNTA = 'Tus entrevistas es de código abierto. Si al usarlo has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

const entrevistas = rd('ejemplo/entrevistas.md');
const informe = rd('ejemplo/informe.md');
const [cab, ...filas] = csv(rd('ejemplo/citas.csv'));
const citas = filas.map((f) => Object.fromEntries(cab.map((k, i) => [k, f[i]])));
const ids = [...entrevistas.matchAll(/^## (E\d+) · (.+)$/gm)].map((m) => ({ id: m[1], perfil: m[2] }));
const n = ids.length;
const porTema = {};
for (const c of citas) (porTema[c.Tema] ??= []).push(c);
const distintas = (cs) => new Set(cs.map((c) => c.Entrevista)).size;

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Una pregunta cada vez.', 'Solo lo que se dijo.', 'Cada cita va tal cual', 'Los números se cuentan, no se estiman.',
    'Si puedes ejecutar código, cuenta con código a partir del CSV', '«x de n» siempre.', 'Con menos de 10 entrevistas',
    'Un tema necesita al menos dos entrevistas.', 'Entrevistas no es lo mismo que menciones.', 'Tampoco propongas soluciones',
    'mire si su empresa lo permite', 'nunca escribes un nombre', 'Antes de contar, enséñale los temas',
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
  assert.ok(a.includes('Tus entrevistas es el día 12 del calendario de adviento de Cardan School'));
  const urls = [rd('AGENTS.md'), rd('README.md')].join('\n').match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 5);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'tus-entrevistas', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.ok(['asistente', 'readme'].includes(u.searchParams.get('utm_medium')), url);
  }
});

test('el ejemplo tiene los apartados de la plantilla, en el mismo orden, y dice que es ficticio', () => {
  const ap = (md) => md.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));
  assert.deepEqual(ap(informe), ap(rd('plantilla/informe.md')));
  for (const f of ['ejemplo/informe.md', 'ejemplo/entrevistas.md']) assert.ok(rd(f).includes('**Ejemplo ficticio.**'), f);
});

test('el CSV tiene las columnas de la plantilla, y cada cita está tal cual en su entrevista y con su perfil', () => {
  assert.deepEqual(cab, csv(rd('plantilla/citas.csv'))[0]);
  assert.deepEqual(cab, ['Entrevista', 'Perfil', 'Cita', 'Tema', 'Tipo']);
  for (const c of citas) {
    const e = ids.find((x) => x.id === c.Entrevista);
    assert.ok(e, `entrevista desconocida: ${c.Entrevista}`);
    assert.equal(c.Perfil, e.perfil);
    const bloque = entrevistas.slice(entrevistas.indexOf(`## ${c.Entrevista} ·`)).split(/\n## /)[0];
    assert.ok(bloque.includes(`«${c.Cita}»`), `${c.Entrevista}: no está «${c.Cita}»`);
    assert.ok(['Dolor', 'Necesidad', 'Petición', 'Elogio'].includes(c.Tipo), c.Tipo);
  }
});

test('la tabla de temas cuadra con el CSV: entrevistas distintas, porcentaje, menciones, tipo y orden', () => {
  const t = tabla(seccion(informe, 'Los temas', 'Por perfil'));
  const temas = Object.keys(porTema).filter((k) => distintas(porTema[k]) >= 2);
  assert.deepEqual(t.map((f) => f[0]).sort(), temas.sort(), 'en la tabla, los temas con dos entrevistas o más, y solo esos');
  for (const [tema, ent, pct, men, tipo] of t) {
    const cs = porTema[tema], x = distintas(cs);
    assert.equal(ent, `${x} de ${n}`, tema);
    assert.equal(pct, `${Math.round((x / n) * 100)} %`, tema);
    assert.equal(Number(men), cs.length, tema);
    const tipos = {}; for (const c of cs) tipos[c.Tipo] = (tipos[c.Tipo] || 0) + 1;
    assert.equal(tipo, Object.entries(tipos).sort((p, q) => q[1] - p[1])[0][0], `${tema}: tipo predominante`);
  }
  for (let i = 1; i < t.length; i++) {
    const [pa, pb] = [t[i - 1], t[i]].map((f) => [distintas(porTema[f[0]]), porTema[f[0]].length]);
    assert.ok(pa[0] > pb[0] || (pa[0] === pb[0] && pa[1] >= pb[1]), `orden: ${t[i - 1][0]} antes que ${t[i][0]}`);
  }
});

test('el reparto por perfil cuadra con el CSV', () => {
  const md = seccion(informe, 'Por perfil', 'Cada tema, con sus citas');
  const perfiles = md.split('\n').find((l) => l.startsWith('| Tema')).split('|').slice(2, -1).map((c) => c.trim());
  for (const [tema, ...celdas] of tabla(md)) perfiles.forEach((p, i) => {
    const total = ids.filter((e) => e.perfil === p).length;
    const x = new Set(porTema[tema].filter((c) => c.Perfil === p).map((c) => c.Entrevista)).size;
    assert.equal(celdas[i], `${x} de ${total}`, `${tema} · ${p}`);
  });
});

test('cada tema lleva su «x de n» y citas que están en el CSV con ese tema y esa entrevista; los aislados, con una sola entrevista', () => {
  const md = seccion(informe, 'Cada tema, con sus citas', 'Casos aislados');
  for (const bloque of md.split('\n### ').slice(1)) {
    const [, tema, xn] = /^(.+) · (\d+ de \d+)/.exec(bloque);
    assert.equal(xn, `${distintas(porTema[tema])} de ${n}`, tema);
    const cs = [...bloque.matchAll(/- «(.+)» \((E\d+)\)/g)];
    assert.ok(cs.length >= 1 && cs.length <= 3, `${tema}: de una a tres citas`);
    for (const [, cita, e] of cs) assert.ok(porTema[tema].some((c) => c.Cita === cita && c.Entrevista === e), `${tema}: «${cita}»`);
  }
  for (const [, tema, cita, e] of seccion(informe, 'Casos aislados', 'Hasta dónde').matchAll(/- \*\*(.+):\*\* «(.+)» \((E\d+)\)/g)) {
    assert.equal(distintas(porTema[tema]), 1, `${tema} no es aislado`);
    assert.ok(porTema[tema].some((c) => c.Cita === cita && c.Entrevista === e));
  }
});

test('en el informe no hay más números que los del CSV: el «en tres líneas» usa los mismos «x de n»', () => {
  const tres = seccion(informe, 'En tres líneas', 'Los temas');
  for (const [, x, total] of tres.matchAll(/(\d+) de (\d+)/g)) {
    assert.equal(Number(total), n);
    assert.ok(Object.values(porTema).some((cs) => distintas(cs) === Number(x)), `${x} de ${total}`);
  }
});
