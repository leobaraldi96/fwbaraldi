#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Helper ANSI nativo (Zero-Dependencies)
const c = {
    cyan: (s) => `\x1b[36m${s}\x1b[0m`,
    dim: (s) => `\x1b[2m${s}\x1b[0m`,
    yellow: (s) => `\x1b[33m${s}\x1b[0m`,
    green: (s) => `\x1b[32m${s}\x1b[0m`,
    bold: (s) => `\x1b[1m${s}\x1b[0m`
};

export function parseUserHarnessRows(markdown) {
    const rows = [];
    for (const rawLine of markdown.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line.startsWith('|')) continue;
        if (/^\|\s*(Fecha|:?---)/.test(line)) continue;
        const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
        if (cells.length < 4) continue;
        const [fecha, regla, evidencia, estado] = cells;
        rows.push({ fecha, regla, evidencia, estado });
    }
    return rows;
}

export function runEvolve(args = []) {
    let targetFile = path.join(os.homedir(), '.fwbaraldi', 'user_harness.md');
    const fileFlagIdx = args.indexOf('--file');
    if (fileFlagIdx !== -1 && args[fileFlagIdx + 1]) {
        targetFile = path.resolve(process.cwd(), args[fileFlagIdx + 1]);
    }

    console.log(c.bold('\n🧬 Framework Baraldi - Harness² Evolution Inspector (evolve)\n'));

    if (!fs.existsSync(targetFile)) {
        console.log(c.yellow(`ℹ️  No se encontró el archivo personal en: ${targetFile}`));
        return 0;
    }

    const content = fs.readFileSync(targetFile, 'utf8');
    const rows = parseUserHarnessRows(content);
    const candidates = rows.filter(r => !/promovida/i.test(r.estado));

    const secretPatterns = [
        /\bAIza[0-9A-Za-z_-]{20,}\b/,
        /\bsk-[0-9A-Za-z]{20,}\b/,
        /\bAQ\.Ab[0-9A-Za-z_-]{20,}\b/,
        /\bghp_[0-9A-Za-z]{20,}\b/,
        /\bsb_secret_[0-9A-Za-z_-]{10,}\b/
    ];
    const hasSecret = secretPatterns.some(rx => rx.test(content));
    if (hasSecret) {
        console.log(c.yellow('⚠️  ALERTA DE SEGURIDAD: Se detectó un posible patrón de API Key o secreto en user_harness.md. Censúralo de inmediato.\n'));
    }

    console.log(c.dim(`   Fuente: ${targetFile}`));
    console.log(c.dim(`   Total de lecciones registradas: ${rows.length}\n`));

    if (candidates.length === 0) {
        console.log(c.green('✅ Todas las lecciones invariantes registradas ya fueron promovidas o clasificadas.\n'));
        return 0;
    }

    console.log(c.cyan(`📌 ${candidates.length} lecciones pendientes / activas para revisar en /fwb-evolve:\n`));
    candidates.forEach((item, idx) => {
        console.log(`${c.bold(`${idx + 1}.`)} [${c.yellow(item.estado)}] (${item.fecha})`);
        console.log(`   Regla: ${item.regla}`);
        console.log(`   Evidencia: ${c.dim(item.evidencia)}\n`);
    });

    return 0;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('evolve.js')) {
    const code = runEvolve(process.argv.slice(2));
    if (code !== 0) process.exit(code);
}
