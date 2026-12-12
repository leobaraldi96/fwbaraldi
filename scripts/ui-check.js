#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Helper ANSI nativo (Zero-Dependencies) para que ui-check.js funcione desde cualquier carpeta sin node_modules
const chalk = {
    cyan: (s) => `\x1b[36m${s}\x1b[0m`,
    dim: (s) => `\x1b[2m${s}\x1b[0m`,
    yellow: (s) => `\x1b[33m${s}\x1b[0m`,
    green: (s) => `\x1b[32m${s}\x1b[0m`,
    red: (s) => `\x1b[31m${s}\x1b[0m`,
    white: (s) => `\x1b[37m${s}\x1b[0m`,
    bold: {
        magenta: (s) => `\x1b[1m\x1b[35m${s}\x1b[0m`,
        red: (s) => `\x1b[1m\x1b[31m${s}\x1b[0m`,
        green: (s) => `\x1b[1m\x1b[32m${s}\x1b[0m`
    }
};

const UI_EXTENSIONS = new Set(['.tsx', '.jsx', '.html', '.vue', '.svelte', '.php']);
const MAX_COMPONENT_LINES = 350;
const IGNORED_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'docs-fwbaraldi']);

function findProjectCssFiles(projectRoot) {
    const dirs = [
        path.join(projectRoot, 'src', 'app'),
        path.join(projectRoot, 'app'),
        path.join(projectRoot, 'src', 'styles'),
        path.join(projectRoot, 'styles'),
        path.join(projectRoot, 'src')
    ];
    const found = new Set();
    for (const dir of dirs) {
        if (!fs.existsSync(dir)) continue;
        try {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                if (entry.isFile() && entry.name.endsWith('.css')) {
                    found.add(path.join(dir, entry.name));
                }
            }
        } catch {
            // ignorar directorios inaccesibles
        }
    }
    return Array.from(found).sort();
}

function extractCanonicalCssInfo(cssFiles) {
    const classSet = new Set();
    const tokenSet = new Set();

    for (const cssPath of cssFiles) {
        if (!fs.existsSync(cssPath)) continue;
        const content = fs.readFileSync(cssPath, 'utf8');

        const classRegex = /\.([a-zA-Z][a-zA-Z0-9_-]{2,})\s*[,{:]/g;
        let match;
        while ((match = classRegex.exec(content)) !== null) {
            const cls = match[1];
            if (!cls.startsWith('tw-') && !cls.startsWith('dark')) {
                classSet.add(`.${cls}`);
            }
        }

        const utilityRegex = /@utility\s+([a-zA-Z][a-zA-Z0-9_-]+)/g;
        while ((match = utilityRegex.exec(content)) !== null) {
            classSet.add(`.${match[1]}`);
        }

        const themeBlockRegex = /@(?:theme|root)\b[^{]*\{([\s\S]*?)\}/g;
        let blockMatch;
        while ((blockMatch = themeBlockRegex.exec(content)) !== null) {
            const varRegex = /(--[a-zA-Z0-9_-]+)\s*:/g;
            let varMatch;
            while ((varMatch = varRegex.exec(blockMatch[1])) !== null) {
                tokenSet.add(varMatch[1]);
            }
        }
        const rootVarRegex = /:root\s*\{([\s\S]*?)\}/g;
        while ((blockMatch = rootVarRegex.exec(content)) !== null) {
            const varRegex = /(--[a-zA-Z0-9_-]+)\s*:/g;
            let varMatch;
            while ((varMatch = varRegex.exec(blockMatch[1])) !== null) {
                tokenSet.add(varMatch[1]);
            }
        }
    }

    return {
        classes: Array.from(classSet).sort(),
        themeTokens: Array.from(tokenSet).sort()
    };
}

function parseYamlList(yamlBlock, key) {
    const inlineRegex = new RegExp(`^\\s*${key}\\s*:\\s*\\[([^\\]]+)\\]`, 'm');
    const inlineMatch = yamlBlock.match(inlineRegex);
    if (inlineMatch) {
        return inlineMatch[1]
            .split(',')
            .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
            .filter(Boolean);
    }

    const lines = yamlBlock.split(/\r?\n/);
    const keyLineIdx = lines.findIndex(l => new RegExp(`^\\s*${key}\\s*:\\s*$`).test(l));
    if (keyLineIdx === -1) return [];

    const items = [];
    for (let i = keyLineIdx + 1; i < lines.length; i++) {
        const line = lines[i];
        if (/^\s*-\s+/.test(line)) {
            items.push(line.replace(/^\s*-\s+/, '').trim().replace(/^['"]|['"]$/g, ''));
        } else if (line.trim() === '' || /^\s*#/.test(line)) {
            continue;
        } else {
            break;
        }
    }
    return items.filter(Boolean);
}

function parseDesignContract(projectRoot) {
    const designPath = path.join(projectRoot, 'docs-fwbaraldi', 'DESIGN.md');
    if (!fs.existsSync(designPath)) {
        return { exists: false, forbiddenClasses: [], canonicalClasses: [] };
    }
    const content = fs.readFileSync(designPath, 'utf8');
    const yamlBlocks = [];
    const yamlRegex = /```ya?ml\r?\n([\s\S]*?)```/gi;
    let m;
    while ((m = yamlRegex.exec(content)) !== null) {
        yamlBlocks.push(m[1]);
    }
    const forbiddenClasses = new Set();
    const canonicalClasses = new Set();
    for (const block of yamlBlocks) {
        for (const cls of parseYamlList(block, 'forbidden_classes')) forbiddenClasses.add(cls);
        for (const cls of parseYamlList(block, 'canonical_classes')) canonicalClasses.add(cls);
    }
    return {
        exists: true,
        forbiddenClasses: Array.from(forbiddenClasses),
        canonicalClasses: Array.from(canonicalClasses)
    };
}

function isTailwindV4Default(projectRoot) {
    const pkgPath = path.join(projectRoot, 'package.json');
    if (!fs.existsSync(pkgPath)) return true;
    try {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
        const twVer = pkg.dependencies?.tailwindcss || pkg.devDependencies?.tailwindcss || '';
        if (!twVer) return true;
        // Solo desactiva reglas v4+ si el proyecto declara explicitamente Tailwind v3
        if (/^[~^>=]*\s*3(?:\.|$)/.test(String(twVer).trim())) {
            return false;
        }
        return true;
    } catch {
        return true;
    }
}

function isCssVarOnlyStyle(lineText) {
    // Permite style={{ '--var': val, ... }} exclusivamente para inyectar custom properties dinamicas
    const match = lineText.match(/\bstyle\s*=\s*\{\{([^}]*)\}\}/);
    if (!match) return false;
    const entries = match[1].split(',').map(s => s.trim()).filter(Boolean);
    if (entries.length === 0) return false;
    return entries.every(entry => /^['"]--[a-zA-Z0-9_-]+['"]\s*:/.test(entry));
}

function walkProjectFiles(dir, depth = 0, maxDepth = 5) {
    if (depth > maxDepth || !fs.existsSync(dir)) return [];
    let out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) {
            if (IGNORED_DIRS.has(entry.name) || entry.name.startsWith('.')) continue;
            out = out.concat(walkProjectFiles(path.join(dir, entry.name), depth + 1, maxDepth));
        } else if (entry.isFile()) {
            out.push(path.join(dir, entry.name));
        }
    }
    return out;
}

function findLayoutAndViewRefs(projectRoot) {
    const allFiles = walkProjectFiles(projectRoot);
    const layouts = [];
    const uiComponents = [];
    const views = [];

    for (const abs of allFiles) {
        const rel = path.relative(projectRoot, abs).replace(/\\/g, '/');
        const ext = path.extname(rel).toLowerCase();
        if (!UI_EXTENSIONS.has(ext)) continue;

        if (/(?:^|\/)(?:layout|.*Shell|.*Layout)\.(?:tsx|jsx|vue|svelte)$/i.test(rel)) {
            layouts.push(rel);
        } else if (/(?:^|\/)components\/ui\//i.test(rel)) {
            uiComponents.push(rel);
        } else if (/(?:^|\/)page\.(?:tsx|jsx)$/i.test(rel) || /\.html$/i.test(rel)) {
            views.push(rel);
        }
    }

    return {
        layouts: layouts.slice(0, 10),
        uiComponents: uiComponents.slice(0, 15),
        views: views.slice(0, 8)
    };
}

function runPreflight(projectRoot, log) {
    const cssFiles = findProjectCssFiles(projectRoot);
    const { classes, themeTokens } = extractCanonicalCssInfo(cssFiles);
    const contract = parseDesignContract(projectRoot);
    const isTwV4 = isTailwindV4Default(projectRoot);
    const refs = findLayoutAndViewRefs(projectRoot);

    log(chalk.bold.magenta('\n🧭 Framework Baraldi - UI Preflight Context (Re-hidratación)\n'));
    log(chalk.cyan(`• Tailwind activo: `) + (isTwV4 ? 'v4+ (estricto por defecto)' : 'v3 (explícito en package.json)'));
    log(chalk.cyan(`• Contrato DESIGN.md: `) + (contract.exists ? 'Presente en docs-fwbaraldi/DESIGN.md' : 'No detectado'));

    if (cssFiles.length > 0) {
        log(chalk.cyan(`• Hojas CSS (${cssFiles.length}): `) + cssFiles.map(f => path.relative(projectRoot, f)).join(', '));
    }
    if (classes.length > 0) {
        log(chalk.cyan(`• Clases compuestas disponibles (${classes.length}): `) + classes.slice(0, 30).join(', '));
    }
    if (themeTokens.length > 0) {
        log(chalk.cyan(`• Tokens @theme/:root (${themeTokens.length}): `) + themeTokens.slice(0, 20).join(', '));
    }
    if (refs.layouts.length > 0) {
        log(chalk.cyan(`• Layouts / Shells a reutilizar: `) + refs.layouts.join(', '));
    }
    if (refs.uiComponents.length > 0) {
        log(chalk.cyan(`• Componentes UI existentes: `) + refs.uiComponents.join(', '));
    }
    if (refs.views.length > 0) {
        log(chalk.cyan(`• Vistas hermanas de referencia: `) + refs.views.join(', '));
    }
    if (contract.forbiddenClasses.length > 0) {
        log(chalk.yellow(`• Clases prohibidas por DESIGN.md: `) + contract.forbiddenClasses.join(', '));
    }
    log('');
    return 0;
}

function extractClassStrings(lineText) {
    const matches = [];
    const attrRegex = /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g;
    let m;
    while ((m = attrRegex.exec(lineText)) !== null) {
        matches.push(m[1] ?? m[2] ?? m[3] ?? '');
    }
    return matches;
}

function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getModifiedUiFiles(projectRoot) {
    try {
        const statusOut = execSync('git status --porcelain', { cwd: projectRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
        const files = [];
        for (const rawLine of statusOut.split('\n')) {
            const line = rawLine.trim();
            if (!line) continue;
            const status = line.slice(0, 2).trim();
            if (status === 'D') continue;
            let filePath = line.slice(3).trim();
            if (filePath.includes(' -> ')) {
                filePath = filePath.split(' -> ')[1].trim();
            }
            filePath = filePath.replace(/^"|"$/g, '');
            const ext = path.extname(filePath).toLowerCase();
            if (UI_EXTENSIONS.has(ext) && !filePath.includes('docs-fwbaraldi') && !filePath.includes('node_modules')) {
                const abs = path.resolve(projectRoot, filePath);
                if (fs.existsSync(abs)) files.push(abs);
            }
        }
        return files;
    } catch {
        return [];
    }
}

function resolveTargetFiles(args, projectRoot) {
    const cleanArgs = args.filter(a => !a.startsWith('-'));
    if (cleanArgs.length === 0) {
        return getModifiedUiFiles(projectRoot);
    }
    const resolved = [];
    for (const arg of cleanArgs) {
        const abs = path.resolve(projectRoot, arg);
        if (!fs.existsSync(abs)) continue;
        const stat = fs.statSync(abs);
        if (stat.isDirectory()) {
            for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
                if (entry.isFile() && UI_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
                    resolved.push(path.join(abs, entry.name));
                }
            }
        } else if (UI_EXTENSIONS.has(path.extname(abs).toLowerCase())) {
            resolved.push(abs);
        }
    }
    return resolved;
}

export async function runUiCheck(args = [], options = {}) {
    const projectRoot = options.cwd || process.cwd();
    const log = typeof options.log === 'function' ? options.log : (options.silent ? () => {} : console.log);

    if (args.includes('--preflight')) {
        return runPreflight(projectRoot, log);
    }

    if (args.includes('--hook')) {
        try {
            const rawStdin = fs.readFileSync(0, 'utf8').trim();
            if (!rawStdin) return 0;
            const payload = JSON.parse(rawStdin);
            const hookFile = payload?.tool_input?.file_path || payload?.tool_input?.path || '';
            if (!hookFile) return 0;
            const ext = path.extname(hookFile).toLowerCase();
            const normalized = hookFile.replace(/\\/g, '/');
            if (!UI_EXTENSIONS.has(ext) || normalized.includes('docs-fwbaraldi/') || normalized.includes('node_modules/')) {
                return 0;
            }
            if (!fs.existsSync(hookFile)) return 0;
            return await runUiCheck([hookFile], { ...options, cwd: projectRoot });
        } catch {
            return 0;
        }
    }

    const targetFiles = resolveTargetFiles(args, projectRoot);
    const cssFiles = findProjectCssFiles(projectRoot);
    const { classes: canonicalClasses, themeTokens } = extractCanonicalCssInfo(cssFiles);
    const designContract = parseDesignContract(projectRoot);
    const isTailwindV4 = isTailwindV4Default(projectRoot);

    const allKnownClasses = Array.from(new Set([...canonicalClasses, ...designContract.canonicalClasses.map(c => c.startsWith('.') ? c : `.${c}`)]));
    const hasBtnClass = allKnownClasses.some(c => /^\.btn-/.test(c));
    const hasBadgeClass = allKnownClasses.some(c => /^\.badge-/.test(c));
    const containerClassNames = allKnownClasses.filter(c => /^\.(?:container-main|max-w-page|page-container)$/.test(c)).map(c => c.slice(1));
    const hasCanonicalContainer = containerClassNames.length > 0 || themeTokens.includes('--container-page');

    log(chalk.bold.magenta('\n🛡️  Framework Baraldi - Deterministic UI Gatekeeper (ui-check)\n'));

    if (cssFiles.length > 0 && allKnownClasses.length > 0) {
        const relCss = cssFiles.map(f => path.relative(projectRoot, f)).join(', ');
        log(chalk.cyan(`📦 Clases compuestas detectadas en ${relCss}:`));
        log(chalk.dim(`   ${allKnownClasses.slice(0, 28).join(', ')}${allKnownClasses.length > 28 ? ' ...' : ''}\n`));
    }

    if (targetFiles.length === 0) {
        log(chalk.yellow('ℹ️  No se especificaron archivos ni se detectaron vistas modificadas en git status.'));
        log(chalk.dim('   Uso: fwbaraldi ui-check <ruta/al/archivo.tsx> | --preflight\n'));
        return 0;
    }

    let totalErrors = 0;
    let totalWarnings = 0;

    for (const filePath of targetFiles) {
        const relPath = path.relative(projectRoot, filePath);
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split(/\r?\n/);
        const fileErrors = [];
        const fileWarnings = [];
        const isPageOrLayout = /(?:^|[\\/])(?:page|layout)\.(?:tsx|jsx|html)$/i.test(filePath);

        // 1. Line Count Gate (Max 350 lines)
        if (lines.length > MAX_COMPONENT_LINES) {
            fileErrors.push({
                line: lines.length,
                rule: 'MONOLITH_LIMIT',
                msg: `El archivo tiene ${lines.length} líneas (máximo permitido: ${MAX_COMPONENT_LINES}). Extrae modales, sub-vistas o hooks a archivos independientes.`
            });
        }

        // 2. Nested Modals Gate
        const modalMatches = content.match(/<(Dialog|Modal|AlertDialog|Drawer|Sheet)\b/g) || [];
        if (modalMatches.length > 1) {
            fileErrors.push({
                line: 1,
                rule: 'NESTED_MODALS',
                msg: `Se detectaron ${modalMatches.length} modales/drawers en el mismo archivo (${modalMatches.join(', ')}). Desacopla cada modal en su propio componente.`
            });
        }

        // 3. Hybrid Button-Checkbox Gate
        if (/<Button\b[\s\S]{0,300}?<(Square|CheckSquare)\b/.test(content)) {
            fileErrors.push({
                line: 1,
                rule: 'HYBRID_CONTROL',
                msg: `Se detectó un <Button> con íconos <Square>/<CheckSquare> simulando un checkbox. Usa <input type="checkbox"> o un componente Checkbox accesible.`
            });
        }

        const isShowroomFile = /showroom(_ui)?\.html$/i.test(filePath);
        let inBlockComment = false;
        let inStyleTag = false;

        lines.forEach((rawLineText, idx) => {
            const lineNum = idx + 1;

            if (rawLineText.includes('fwb-ignore-line')) return;

            let lineText = rawLineText
                .replace(/<!--[\s\S]*?-->/g, '')
                .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
                .replace(/\/\*[\s\S]*?\*\//g, '');

            if (inBlockComment) {
                if (lineText.includes('-->') || lineText.includes('*/')) {
                    inBlockComment = false;
                    lineText = lineText.replace(/^[\s\S]*?(?:-->|\*\/)/, '');
                } else {
                    return;
                }
            }
            if (lineText.includes('<!--') && !lineText.includes('-->')) {
                inBlockComment = true;
                lineText = lineText.replace(/<!--[\s\S]*$/, '');
            } else if ((lineText.includes('/*') && !lineText.includes('*/'))) {
                inBlockComment = true;
                lineText = lineText.replace(/\/\*[\s\S]*$/, '');
            }

            const trimmed = lineText.trim();
            if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('*')) return;

            if (/<style\b[^>]*>/i.test(lineText)) {
                inStyleTag = true;
                if (!isShowroomFile) {
                    fileErrors.push({
                        line: lineNum,
                        rule: 'NO_EMBEDDED_STYLE_TAG',
                        msg: `Prohibido insertar bloques <style> empotrados en vistas o componentes. Usa hojas de estilo globales (globals.css) y tokens del sistema.`
                    });
                }
            }
            if (inStyleTag) {
                const rawHexInCss = lineText.match(/#[0-9a-fA-F]{3,8}\b/);
                if (rawHexInCss) {
                    fileErrors.push({
                        line: lineNum,
                        rule: 'NO_RAW_HEX_IN_STYLE',
                        msg: `Color HEX crudo ('${rawHexInCss[0]}') dentro de <style>. Usa variables CSS ('var(--*)') o espacio perceptual 'oklch(...)'.`
                    });
                }
                if (/<\/style>/i.test(lineText)) {
                    inStyleTag = false;
                }
            }

            // 4. Inline Style Gate (permite variables CSS --*)
            if (/\bstyle\s*=\s*(\{\{|["'])/.test(lineText) && !isCssVarOnlyStyle(lineText)) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'NO_INLINE_STYLE',
                    msg: `Prohibido el uso de style inline. Usa variables CSS ('style={{ "--var": val }}') o clases del sistema.`
                });
            }

            // 5. Tracking Manipulation Gate
            const trackingMatch = lineText.match(/\btracking-(tighter|tight|wide|wider|widest)\b/);
            if (trackingMatch) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'NO_TRACKING',
                    msg: `Prohibido '${trackingMatch[0]}'. Respeta el letter-spacing nativo de la tipografía oficial.`
                });
            }

            // 6. Generic Off-Token Palette Gate
            const genericColorMatch = lineText.match(/\b(bg-gray-\d+|text-gray-\d+|border-gray-\d+|bg-amber-\d+|text-amber-\d+|bg-emerald-\d+|text-emerald-\d+|bg-green-\d+|text-green-\d+|shadow-2xs)\b/);
            if (genericColorMatch) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'OFF_TOKEN_CLASS',
                    msg: `Clase genérica fuera de contrato detectada ('${genericColorMatch[0]}'). Usa los tokens oficiales de DESIGN.md / globals.css (ej. slate-*, brand-*).`
                });
            }

            // 6b. Dynamic DESIGN.md Forbidden Classes Gate
            for (const forbidden of designContract.forbiddenClasses) {
                const clsRegex = new RegExp(`(^|[\\s"'\\\`])${escapeRegExp(forbidden)}(?=[\\s"'\\\`]|$)`);
                if (clsRegex.test(lineText)) {
                    fileErrors.push({
                        line: lineNum,
                        rule: 'DESIGN_CONTRACT_FORBIDDEN',
                        msg: `Clase prohibida por docs-fwbaraldi/DESIGN.md detectada ('${forbidden}').`
                    });
                }
            }

            // 6c. Tailwind v4+ Default Canonical Syntax Gate
            if (isTailwindV4) {
                const twV3Match = lineText.match(/(?:\b(?:h|w|min-h|min-w|max-h|max-w|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|text|bg|border|rounded)-\[var\(--[^)]+\)\]|\bdata-\[(?:disabled|open|closed|checked|selected|active)\]:|\bbg-gradient-to-(?:t|tr|r|br|b|bl|l|tl)\b|\b(?:bg|text|border|ring|divide|placeholder)-opacity-\d+\b|\bflex-(?:shrink|grow)(?:-0)?\b|\boverflow-ellipsis\b|\bleading-\[1\]\b|(?:^|[\s"'`])-(?:m|ml|mr|mt|mb|mx|my)-0(?=$|[\s"'`])|\boutline-none\b)/);
                if (twV3Match) {
                    const hit = twV3Match[0].trim();
                    fileErrors.push({
                        line: lineNum,
                        rule: 'TAILWIND_V4_SYNTAX',
                        msg: `Sintaxis heredada de Tailwind v3 detectada ('${hit}'). Usa la sintaxis canónica de Tailwind v4+ (ej. 'h-(--var)', 'data-disabled:', 'bg-linear-to-*', 'bg-black/50', 'shrink-0', 'grow', 'leading-none', 'outline-hidden').`
                    });
                }
            }

            // 7. font-mono Gate in UI
            if (/\bfont-mono\b/.test(lineText) && !/(hash|sha|uuid|token|code|serial|hex|key|secret)/i.test(lineText)) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'FONT_MONO_UI',
                    msg: `Uso de 'font-mono' en elemento de interfaz. Toda la UI debe usar 'font-sans'; reserva 'font-mono' solo para hashes/código.`
                });
            }

            // 8. Em-dash / En-dash Gate in UI strings
            if (/[\u2014\u2013]/.test(lineText)) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'NO_EM_DASH',
                    msg: `Guion largo (— o –) detectado. Usa guion simple (-), comas o paréntesis.`
                });
            }

            // 9. Minimum Font Size A11y Gate (>= 10px / 0.625rem)
            const sub10pxMatch = lineText.match(/\btext-\[(?:[0-9](?:\.[0-9]+)?px|0\.(?:[0-5][0-9]*|6[01][0-9]*|62[0-4][0-9]*)rem)\]/i);
            if (sub10pxMatch) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'MIN_FONT_SIZE_10PX',
                    msg: `Violación del umbral mínimo A11y (${sub10pxMatch[0]} < 10px / 0.625rem). Ningún texto en interfaz puede ser menor a 10px.`
                });
            }

            // 10. Arbitrary Tailwind JIT Values Gate
            const arbitraryHexOrColor = lineText.match(/\b(?:bg|text|border|ring|fill|stroke|from|via|to)-\[(?:#[0-9a-fA-F]{3,8}|rgb[a]?\([^)]+\)|hsl[a]?\([^)]+\))\]/);
            if (arbitraryHexOrColor) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'NO_ARBITRARY_COLOR',
                    msg: `Color arbitrario hardcodeado detectado ('${arbitraryHexOrColor[0]}'). Usa exclusivamente los tokens de color de DESIGN.md / globals.css.`
                });
            }

            const arbitraryPx = lineText.match(/\b(?:text|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y|rounded|top|bottom|left|right)-\[[0-9.]+px\]/);
            if (arbitraryPx) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'NO_ARBITRARY_PX',
                    msg: `Valor arbitrario en píxeles detectado ('${arbitraryPx[0]}'). Respeta la política REM-First y la escala de espaciado/tipografía del sistema.`
                });
            }

            // 11. No Emojis in Product UI Gate
            const emojiMatch = lineText.match(/\p{Extended_Pictographic}/u);
            if (emojiMatch && !/[©®™]/.test(emojiMatch[0])) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'NO_UI_EMOJI',
                    msg: `Emoji decorativo detectado en código de interfaz ('${emojiMatch[0]}'). Usa iconografía vectorial SVG del sistema (ej. Lucide).`
                });
            }

            // 12. CSS Supremacy Gates (botones, badges y contenedores)
            if (
                hasBtnClass &&
                /<(?:button|a|Link)\b/i.test(lineText) &&
                /\b(?:inline-)?flex\b/.test(lineText) &&
                /\bpx-\d/.test(lineText) &&
                /\bpy-\d/.test(lineText) &&
                /\brounded(?:-[a-z0-9]+)?\b/.test(lineText) &&
                /\bbg-[a-z]+/.test(lineText) &&
                !/\bbtn-/.test(lineText)
            ) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'CSS_SUPREMACY_BTN',
                    msg: `Botón armado con utilidades ad-hoc ignorando las clases '.btn-*' definidas en las hojas CSS del proyecto.`
                });
            }

            if (
                hasBadgeClass &&
                /\b(rounded-full|rounded(?:-[a-z0-9]+)?)\b/.test(lineText) &&
                /\bpx-[123](?:\.5)?\b/.test(lineText) &&
                /\bpy-0(?:\.5)?\b/.test(lineText) &&
                /\btext-(?:xs|xxs|\[10px\])\b/.test(lineText) &&
                !/\bbadge-/.test(lineText)
            ) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'CSS_SUPREMACY_BADGE',
                    msg: `Badge construido con Tailwind ad-hoc. Usa las clases oficiales '.badge-pill' / '.badge-*' definidas en las hojas CSS del proyecto.`
                });
            }

            if (
                isPageOrLayout &&
                hasCanonicalContainer &&
                /\bmax-w-(?:4xl|5xl|6xl|7xl)\b/.test(lineText) &&
                /\bmx-auto\b/.test(lineText) &&
                !containerClassNames.some(c => new RegExp(`\\b${escapeRegExp(c)}\\b`).test(lineText))
            ) {
                fileErrors.push({
                    line: lineNum,
                    rule: 'CSS_SUPREMACY_CONTAINER',
                    msg: `Contenedor de vista hardcodeado ('max-w-* mx-auto'). Reutiliza el contenedor canónico definido en CSS (${containerClassNames.join(', ') || '--container-page'}).`
                });
            }

            // 13. Redundant Utility & Class Inflation Gates
            const classStrings = extractClassStrings(lineText);
            for (const clsStr of classStrings) {
                const tokens = clsStr.trim().split(/\s+/).filter(Boolean);
                const tokenSet = new Set(tokens);

                if (tokenSet.has('flex') && tokenSet.has('flex-row')) {
                    fileErrors.push({
                        line: lineNum,
                        rule: 'REDUNDANT_UTILITY',
                        msg: `Utilidad redundante 'flex flex-row' ('flex' ya es fila por defecto).`
                    });
                }
                if (tokenSet.has('block') && tokenSet.has('w-full') && /<(?:div|section|main|header|footer)\b/i.test(lineText)) {
                    fileErrors.push({
                        line: lineNum,
                        rule: 'REDUNDANT_UTILITY',
                        msg: `Utilidad redundante 'block w-full' en elemento de bloque.`
                    });
                }

                const usesCanonicalClass = allKnownClasses.some(c => tokenSet.has(c.slice(1)));
                if (tokens.length >= 12 && allKnownClasses.length > 0 && !usesCanonicalClass) {
                    fileWarnings.push({
                        line: lineNum,
                        rule: 'CLASS_INFLATION',
                        msg: `Cadena de ${tokens.length} clases utilitarias sin usar clases compuestas del CSS del proyecto. Verifica si existe un componente o clase reutilizable.`
                    });
                }
            }
        });

        // 14. Core Web Vitals Gate (<img> con width, height y alt explícitos)
        const sanitizedForImg = lines
            .map(l => (l.includes('fwb-ignore-line') ? '' : l))
            .join('\n')
            .replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' '))
            .replace(/\{\/\*[\s\S]*?\*\/\}/g, m => m.replace(/[^\n]/g, ' '));
        const imgTagRegex = /<img\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
        let imgMatch;
        while ((imgMatch = imgTagRegex.exec(sanitizedForImg)) !== null) {
            const attrs = imgMatch[1] || '';
            if (/\{\.\.\./.test(attrs)) continue;
            const lineNum = sanitizedForImg.slice(0, imgMatch.index).split('\n').length;
            const hasWidth = /\bwidth\s*=/i.test(attrs);
            const hasHeight = /\bheight\s*=/i.test(attrs);
            const hasAlt = /\balt\s*=/i.test(attrs);

            if (!hasWidth || !hasHeight) {
                fileWarnings.push({
                    line: lineNum,
                    rule: 'CWV_IMG_DIMENSIONS',
                    msg: `Etiqueta <img> sin 'width' y 'height' explícitos (riesgo de CLS en Core Web Vitals).`
                });
            }
            if (!hasAlt) {
                fileWarnings.push({
                    line: lineNum,
                    rule: 'CWV_IMG_ALT',
                    msg: `Etiqueta <img> sin atributo 'alt' descriptivo (A11y y SEO).`
                });
            }
        }

        if (fileErrors.length === 0 && fileWarnings.length === 0) {
            log(chalk.green(`  ✅ [PASS] ${relPath} (${lines.length} líneas)`));
        } else {
            if (fileErrors.length > 0) {
                log(chalk.red(`  ❌ [FAIL] ${relPath} (${fileErrors.length} violaciones de contrato)`));
                for (const err of fileErrors) {
                    log(chalk.red(`     ↳ Línea ${err.line} [${err.rule}]: `) + chalk.white(err.msg));
                }
            } else {
                log(chalk.yellow(`  ⚠️  [WARN] ${relPath}`));
            }
            for (const warn of fileWarnings) {
                log(chalk.yellow(`     ↳ Línea ${warn.line} [${warn.rule}]: `) + chalk.dim(warn.msg));
            }
        }

        totalErrors += fileErrors.length;
        totalWarnings += fileWarnings.length;
    }

    log('\n' + '─'.repeat(64));
    if (totalErrors > 0) {
        log(chalk.bold.red(`🛑 UI GATE RECHAZADO: ${totalErrors} errores críticos detectados.`));
        log(chalk.yellow('   La IA tiene PROHIBIDO dar la tarea por terminada hasta corregir estas líneas y obtener PASS.\n'));
        return 1;
    } else {
        log(chalk.bold.green(`🚀 UI GATE APROBADO (PASS): 0 violaciones críticas (${totalWarnings} advertencias).\n`));
        return 0;
    }
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('ui-check.js')) {
    const code = await runUiCheck(process.argv.slice(2));
    if (code !== 0) process.exit(code);
}
