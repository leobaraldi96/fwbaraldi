import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runUiCheck } from './ui-check.js';

function createTempProject(files) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fwb-uicheck-'));
    for (const [relPath, content] of Object.entries(files)) {
        const fullPath = path.join(dir, relPath);
        fs.mkdirSync(path.dirname(fullPath), { recursive: true });
        fs.writeFileSync(fullPath, content, 'utf8');
    }
    return dir;
}

test('PASS en componente limpio y casos permitidos (CSS vars, hash font-mono, fwb-ignore-line)', async () => {
    const dir = createTempProject({
        'src/CleanCard.tsx': `
export function CleanCard({ pct, sha }: { pct: number; sha: string }) {
  return (
    <div className="bg-white rounded-lg p-4">
      <div className="h-2 bg-slate-200" style={{ '--progress': pct }} />
      <span className="font-mono text-xs">{sha}</span>
      <span className="tracking-wider">Excepcion puntual</span> {/* fwb-ignore-line */}
    </div>
  );
}
`
    });

    try {
        const code = await runUiCheck(['src/CleanCard.tsx'], { cwd: dir, silent: true });
        assert.equal(code, 0);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('FAIL cuando detecta tracking-*, bg-gray-*, bg-amber-*, font-mono UI, text-[9px], style inline, em-dash y control hibrido', async () => {
    const dir = createTempProject({
        'src/BadView.tsx': `
export function BadView() {
  return (
    <section style="color: red" className="bg-gray-50">
      <h1 className="tracking-wider">Titulo — roto</h1>
      <span className="bg-amber-100 text-[9px] font-mono">Libre</span>
      <Button><CheckSquare /></Button>
    </section>
  );
}
`
    });

    try {
        const code = await runUiCheck(['src/BadView.tsx'], { cwd: dir, silent: true });
        assert.equal(code, 1);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('FAIL por Tailwind v4+ por defecto (incluso sin package.json) ante sintaxis legacy v3', async () => {
    const legacySnippets = [
        `<div className="h-[var(--header-h)]" />`,
        `<div className="bg-black bg-opacity-50" />`,
        `<span className="flex-shrink-0" />`,
        `<div className="bg-gradient-to-r from-slate-900 to-slate-700" />`,
        `<button className="outline-none" />`,
        `<p className="leading-[1] -ml-0" />`
    ];

    for (const snippet of legacySnippets) {
        const dir = createTempProject({
            'src/LegacyTw.tsx': `export function LegacyTw() { return ${snippet}; }\n`
        });
        try {
            const code = await runUiCheck(['src/LegacyTw.tsx'], { cwd: dir, silent: true });
            assert.equal(code, 1, `Debió fallar con sintaxis legacy: ${snippet}`);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }
});

test('PASS en proyecto con Tailwind v3 explícito en package.json', async () => {
    const dir = createTempProject({
        'package.json': JSON.stringify({ devDependencies: { tailwindcss: '^3.4.0' } }),
        'src/Tw3View.tsx': `
export function Tw3View() {
  return <div className="flex-shrink-0 bg-gradient-to-r from-slate-900 to-slate-700" />;
}
`
    });

    try {
        const code = await runUiCheck(['src/Tw3View.tsx'], { cwd: dir, silent: true });
        assert.equal(code, 0);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('FAIL por supremacía de hojas CSS en botones, badges y contenedores ad-hoc, y PASS al reutilizar clases CSS', async () => {
    const css = `
.container-main { max-width: 72rem; margin: 0 auto; }
.btn-primary { display: inline-flex; padding: 0.5rem 1rem; }
.badge-pill { display: inline-flex; border-radius: 9999px; }
`;
    const dirFail = createTempProject({
        'src/app/globals.css': css,
        'src/app/nueva/page.tsx': `
export default function NuevaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <button className="inline-flex items-center px-4 py-2 rounded-lg bg-slate-900 text-white">Guardar</button>
      <span className="rounded-full px-2 py-0.5 text-xs bg-slate-100">Nuevo</span>
    </div>
  );
}
`
    });

    const dirPass = createTempProject({
        'src/app/globals.css': css,
        'src/app/nueva/page.tsx': `
export default function NuevaPage() {
  return (
    <div className="container-main">
      <button className="btn-primary">Guardar</button>
      <span className="badge-pill">Nuevo</span>
    </div>
  );
}
`
    });

    try {
        assert.equal(await runUiCheck(['src/app/nueva/page.tsx'], { cwd: dirFail, silent: true }), 1);
        assert.equal(await runUiCheck(['src/app/nueva/page.tsx'], { cwd: dirPass, silent: true }), 0);
    } finally {
        fs.rmSync(dirFail, { recursive: true, force: true });
        fs.rmSync(dirPass, { recursive: true, force: true });
    }
});

test('FAIL cuando detecta utilidades redundantes (flex flex-row, block w-full)', async () => {
    const dir = createTempProject({
        'src/Redundant.tsx': `
export function Redundant() {
  return (
    <div className="flex flex-row items-center">
      <section className="block w-full">Contenido</section>
    </div>
  );
}
`
    });

    try {
        const code = await runUiCheck(['src/Redundant.tsx'], { cwd: dir, silent: true });
        assert.equal(code, 1);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('FAIL cuando usa clase prohibida declarada en YAML de docs-fwbaraldi/DESIGN.md', async () => {
    const dir = createTempProject({
        'docs-fwbaraldi/DESIGN.md': [
            '# Contrato visual',
            '```yaml',
            'forbidden_classes:',
            '  - bg-purple-500',
            '  - shadow-xl',
            '```'
        ].join('\n'),
        'src/Card.tsx': `export function Card() { return <div className="bg-purple-500 p-4" />; }\n`
    });

    try {
        const code = await runUiCheck(['src/Card.tsx'], { cwd: dir, silent: true });
        assert.equal(code, 1);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('PASS en modo --preflight imprimiendo inventario CSS, layouts y vistas hermanas', async () => {
    const dir = createTempProject({
        'src/app/globals.css': '@theme { --container-page: 72rem; }\n.btn-primary { color: white; }\n',
        'src/components/PageShell.tsx': 'export function PageShell() { return null; }\n',
        'src/app/productos/page.tsx': 'export default function Page() { return null; }\n'
    });

    try {
        const code = await runUiCheck(['--preflight'], { cwd: dir, silent: true });
        assert.equal(code, 0);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('WARN en CWV_IMG_DIMENSIONS y CWV_IMG_ALT cuando falta width/height o alt en <img>, y limpio cuando cumple', async () => {
    const dir = createTempProject({
        'src/BadImg.tsx': `export function BadImg() { return <img src="/hero.webp" className="rounded-lg" />; }\n`,
        'src/GoodImg.tsx': `export function GoodImg() { return <img src="/hero.webp" width={800} height={600} alt="Vista previa del producto" decoding="async" />; }\n`
    });

    const badLogs = [];
    const goodLogs = [];
    try {
        const badCode = await runUiCheck(['src/BadImg.tsx'], { cwd: dir, log: (m) => badLogs.push(m) });
        const goodCode = await runUiCheck(['src/GoodImg.tsx'], { cwd: dir, log: (m) => goodLogs.push(m) });
        assert.equal(badCode, 0);
        assert.equal(goodCode, 0);
        const badOutput = badLogs.join('\n');
        const goodOutput = goodLogs.join('\n');
        assert.match(badOutput, /CWV_IMG_DIMENSIONS/);
        assert.match(badOutput, /CWV_IMG_ALT/);
        assert.doesNotMatch(goodOutput, /CWV_IMG_DIMENSIONS|CWV_IMG_ALT/);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
