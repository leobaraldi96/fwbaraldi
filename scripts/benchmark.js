#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runUiCheck } from './ui-check.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

const c = {
    bold: (s) => `\x1b[1m${s}\x1b[0m`,
    cyan: (s) => `\x1b[36m${s}\x1b[0m`,
    green: (s) => `\x1b[32m${s}\x1b[0m`,
    yellow: (s) => `\x1b[33m${s}\x1b[0m`,
    red: (s) => `\x1b[31m${s}\x1b[0m`,
    dim: (s) => `\x1b[2m${s}\x1b[0m`
};

// Baseline medido directamente sobre v2.34.0
const V234_BASELINE = {
    bootChars: 102863,
    bootTokens: 25716,
    corpusRecallInV234: 3 // En v2.34.0 solo detectaba tracking-*, bg-amber-* y font-mono UI de los 10 casos del corpus
};

const BOOT_FILES = [
    '00_boot/context.md',
    'SKILL.md',
    'skills/core/00_core_guardrails/SKILL.md',
    'skills/core/00_system_awareness/SKILL.md'
];

function measureBootFootprint() {
    let totalChars = 0;
    const breakdown = [];
    for (const rel of BOOT_FILES) {
        const full = path.join(rootDir, rel);
        const chars = fs.existsSync(full) ? fs.readFileSync(full, 'utf8').length : 0;
        totalChars += chars;
        breakdown.push({ rel, chars, tokens: Math.round(chars / 4) });
    }
    const totalTokens = Math.round(totalChars / 4);
    const savedChars = V234_BASELINE.bootChars - totalChars;
    const savedTokens = V234_BASELINE.bootTokens - totalTokens;
    const reductionPct = Number(((savedChars / V234_BASELINE.bootChars) * 100).toFixed(1));
    return { breakdown, totalChars, totalTokens, savedChars, savedTokens, reductionPct };
}

function createTempScenario(files) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fwb-bench-'));
    for (const [rel, content] of Object.entries(files)) {
        const full = path.join(dir, rel);
        fs.mkdirSync(path.dirname(full), { recursive: true });
        fs.writeFileSync(full, content, 'utf8');
    }
    return dir;
}

async function runDeterministicCorpus() {
    const css = `
@theme { --container-page: 72rem; }
.container-main { max-width: 72rem; margin: 0 auto; }
.btn-primary { display: inline-flex; padding: 0.5rem 1rem; }
.badge-pill { display: inline-flex; border-radius: 9999px; }
`;
    const designMd = `
# Contrato visual
\`\`\`yaml
forbidden_classes:
  - bg-purple-500
\`\`\`
`;

    const badCases = [
        { name: 'TW3 bg-opacity-50 sin package.json (default v4+)', files: { 'src/A.tsx': '<div className="bg-black bg-opacity-50" />\n' }, target: 'src/A.tsx' },
        { name: 'TW3 flex-shrink-0 + bg-gradient-to-r sin package.json', files: { 'src/A.tsx': '<div className="flex-shrink-0 bg-gradient-to-r from-slate-900 to-slate-700" />\n' }, target: 'src/A.tsx' },
        { name: 'Botón hardcoded ignorando .btn-primary de globals.css', files: { 'src/app/globals.css': css, 'src/A.tsx': '<button className="inline-flex items-center px-4 py-2 rounded-lg bg-slate-900 text-white">Ok</button>\n' }, target: 'src/A.tsx' },
        { name: 'Badge hardcoded ignorando .badge-pill de globals.css', files: { 'src/app/globals.css': css, 'src/A.tsx': '<span className="rounded-full px-2 py-0.5 text-xs bg-slate-100">Estado</span>\n' }, target: 'src/A.tsx' },
        { name: 'Contenedor max-w-7xl mx-auto en page.tsx ignorando .container-main', files: { 'src/app/globals.css': css, 'src/app/nueva/page.tsx': '<div className="max-w-7xl mx-auto px-4">Contenido</div>\n' }, target: 'src/app/nueva/page.tsx' },
        { name: 'Utilidades redundantes (flex flex-row)', files: { 'src/A.tsx': '<div className="flex flex-row gap-2">Hola</div>\n' }, target: 'src/A.tsx' },
        { name: 'Clase prohibida por YAML de DESIGN.md (bg-purple-500)', files: { 'docs-fwbaraldi/DESIGN.md': designMd, 'src/A.tsx': '<div className="bg-purple-500 p-4" />\n' }, target: 'src/A.tsx' },
        { name: 'Manipulación tracking-wider en título', files: { 'src/A.tsx': '<h1 className="tracking-wider">Título</h1>\n' }, target: 'src/A.tsx' },
        { name: 'Color fuera de contrato bg-amber-100', files: { 'src/A.tsx': '<span className="bg-amber-100">Alerta</span>\n' }, target: 'src/A.tsx' },
        { name: 'Uso de font-mono en botón de interfaz', files: { 'src/A.tsx': '<button className="font-mono">Libre</button>\n' }, target: 'src/A.tsx' }
    ];

    const cleanCases = [
        {
            name: 'Vista canónica con container-main, btn-primary, badge-pill y TW4',
            files: {
                'src/app/globals.css': css,
                'src/app/nueva/page.tsx': '<div className="container-main h-(--header-h)"><button className="btn-primary">Ok</button><span className="badge-pill">Activo</span></div>\n'
            },
            target: 'src/app/nueva/page.tsx'
        },
        {
            name: 'CSS var dinámica + font-mono en SHA + fwb-ignore-line',
            files: {
                'src/A.tsx': '<div style={{ \'--pct\': 50 }}><span className="font-mono">{sha}</span><p className="tracking-wider">Excepción</p> {/* fwb-ignore-line */}</div>\n'
            },
            target: 'src/A.tsx'
        }
    ];

    let detected = 0;
    const missed = [];
    for (const tc of badCases) {
        const dir = createTempScenario(tc.files);
        try {
            const code = await runUiCheck([tc.target], { cwd: dir, silent: true });
            if (code === 1) detected++;
            else missed.push(tc.name);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }

    let falsePositives = 0;
    const fpList = [];
    for (const tc of cleanCases) {
        const dir = createTempScenario(tc.files);
        try {
            const code = await runUiCheck([tc.target], { cwd: dir, silent: true });
            if (code !== 0) {
                falsePositives++;
                fpList.push(tc.name);
            }
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }

    return {
        totalBad: badCases.length,
        detected,
        missed,
        recallPct: Number(((detected / badCases.length) * 100).toFixed(1)),
        totalClean: cleanCases.length,
        falsePositives,
        fpList,
        fpPct: Number(((falsePositives / cleanCases.length) * 100).toFixed(1))
    };
}

export async function runBenchmark() {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
    const boot = measureBootFootprint();
    const corpus = await runDeterministicCorpus();

    console.log(c.bold(`\n📊 Framework Baraldi (v${pkg.version}) - Benchmark de Impacto Real\n`));

    console.log(c.cyan('1. Peso de arranque obligatorio (Boot Footprint):'));
    for (const item of boot.breakdown) {
        console.log(c.dim(`   - ${item.rel}: ${item.chars.toLocaleString('es-AR')} chars (~${item.tokens.toLocaleString('es-AR')} tokens)`));
    }
    console.log(`   Baseline v2.34.0 : ${V234_BASELINE.bootChars.toLocaleString('es-AR')} chars (~${V234_BASELINE.bootTokens.toLocaleString('es-AR')} tokens)`);
    console.log(`   Actual v${pkg.version}   : ${boot.totalChars.toLocaleString('es-AR')} chars (~${boot.totalTokens.toLocaleString('es-AR')} tokens)`);
    console.log(c.green(`   Ahorro medido    : -${boot.savedChars.toLocaleString('es-AR')} chars (-${boot.savedTokens.toLocaleString('es-AR')} tokens / -${boot.reductionPct}%)\n`));

    const v234Pct = Number(((V234_BASELINE.corpusRecallInV234 / corpus.totalBad) * 100).toFixed(1));
    console.log(c.cyan('2. Cobertura determinista de ui-check.js (corpus de 12 escenarios reales):'));
    console.log(`   Recall en v2.34.0 : ${V234_BASELINE.corpusRecallInV234}/${corpus.totalBad} errores bloqueados (${v234Pct}%)`);
    console.log(c.green(`   Recall en v${pkg.version} : ${corpus.detected}/${corpus.totalBad} errores bloqueados (${corpus.recallPct}%)`));
    console.log(corpus.falsePositives === 0
        ? c.green(`   Falsos positivos  : ${corpus.falsePositives}/${corpus.totalClean} (${corpus.fpPct}%)\n`)
        : c.red(`   Falsos positivos  : ${corpus.falsePositives}/${corpus.totalClean} (${corpus.fpPct}%) -> ${corpus.fpList.join(', ')}\n`)
    );

    if (corpus.missed.length > 0 || corpus.falsePositives > 0) {
        if (corpus.missed.length > 0) console.log(c.red(`   Fallos sin detectar: ${corpus.missed.join(', ')}`));
        return 1;
    }

    return 0;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('benchmark.js')) {
    const code = await runBenchmark();
    if (code !== 0) process.exit(code);
}
