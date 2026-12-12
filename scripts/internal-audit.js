import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

const rootDir = process.cwd();

// 1. Check Versiones
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const currentVersion = pkg.version;

console.log(chalk.bold.blue(`\n🔍 Iniciando Auditoría Interna del Framework Baraldi (v${currentVersion})\n`));

let issues = 0;

function reportIssue(msg) {
    console.log(chalk.red(`  ❌ [ERROR] ${msg}`));
    issues++;
}

function reportSuccess(msg) {
    console.log(chalk.green(`  ✅ [OK] ${msg}`));
}

// Check README
const readme = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');
if (!readme.includes(currentVersion)) reportIssue(`Versión ${currentVersion} no encontrada en README.md`);
else reportSuccess(`Versión sincronizada en README.md`);

// Check SKILL.md
const rootSkill = fs.readFileSync(path.join(rootDir, 'SKILL.md'), 'utf8');
if (!rootSkill.includes(currentVersion)) reportIssue(`Versión ${currentVersion} no encontrada en SKILL.md (raíz)`);
else reportSuccess(`Versión sincronizada en SKILL.md`);

// Check CHANGELOG
const changelog = fs.readFileSync(path.join(rootDir, 'CHANGELOG.md'), 'utf8');
if (!changelog.includes(`## [${currentVersion}]`)) reportIssue(`No existe entrada para la versión ${currentVersion} en CHANGELOG.md`);
else reportSuccess(`Entrada encontrada en CHANGELOG.md`);

// Check Boot Context
const bootContext = fs.readFileSync(path.join(rootDir, '00_boot', 'context.md'), 'utf8');
if (!bootContext.includes(currentVersion)) reportIssue(`Versión ${currentVersion} no encontrada en 00_boot/context.md`);
else reportSuccess(`Versión sincronizada en 00_boot/context.md`);

if (bootContext.includes('—')) reportIssue(`Se detectaron guiones largos (—) prohibidos en 00_boot/context.md`);
else reportSuccess(`Ortotipografía sin guiones largos verificada en 00_boot/context.md`);

// Check UTF-8 sin mojibake en archivos core
const mojibakePattern = /(?:Ã³|Ã±|Ã¡|Ã©|Ã­|Ãº|Ã\x83)/;
const coreEncodingTargets = ['package.json', 'SKILL.md', path.join('00_boot', 'context.md')];
for (const relTarget of coreEncodingTargets) {
    const rawText = fs.readFileSync(path.join(rootDir, relTarget), 'utf8');
    if (mojibakePattern.test(rawText)) {
        reportIssue(`Corrupción de encoding UTF-8 (mojibake) detectada en ${relTarget}`);
    } else {
        reportSuccess(`Encoding UTF-8 limpio verificado en ${relTarget}`);
    }
}

// Check Showroom Template Hygiene
const showroomPath = path.join(rootDir, 'templates', 'showroom_ui.html');
if (fs.existsSync(showroomPath)) {
    const showroomHtml = fs.readFileSync(showroomPath, 'utf8');
    if (showroomHtml.includes('style="')) {
        reportIssue(`Se detectaron estilos inline prohibidos (style="...") en templates/showroom_ui.html`);
    } else {
        reportSuccess(`Plantilla showroom_ui.html libre de estilos inline (Zero-Inline CSS)`);
    }
}

// 2. Check Toolbox Integrity
const toolboxDir = path.join(rootDir, 'skills', 'toolbox');
const toolDirs = fs.readdirSync(toolboxDir).filter(f => {
    const fullPath = path.join(toolboxDir, f);
    return fs.statSync(fullPath).isDirectory();
});
const toolboxCount = toolDirs.length;

console.log(chalk.yellow(`\n📦 Auditando Toolbox (${toolboxCount} herramientas detectadas)...`));

toolDirs.forEach(dir => {
    // Normalizamos el nombre del directorio para la búsqueda
    const toolName = dir;
    let toolNameNoNumber = dir;
    if (/^\d+_/.test(dir)) {
        toolNameNoNumber = dir.replace(/^\d+_/, '');
    }
    const toolClean = toolNameNoNumber.replace(/_/g, ' '); // ej: stakeholder narrative strategy

    // Buscamos todas las variaciones posibles
    const searchPatterns = [
        toolName.toLowerCase(), // advanced_prioritization_protocol
        toolName.toLowerCase().replace(/_/g, ' '), // advanced prioritization protocol
        toolClean.toLowerCase(), // stakeholder narrative strategy
        toolClean.toLowerCase().replace(/ab/g, 'a b'), // a b testing if matches
        toolNameNoNumber.toLowerCase()
    ];

    const readmeLow = readme.toLowerCase().replace(/\//g, ' ');
    const skillLow = rootSkill.toLowerCase().replace(/\//g, ' ');

    const foundInReadme = searchPatterns.some(p => readmeLow.includes(p));
    const foundInSkill = searchPatterns.some(p => skillLow.includes(p));

    if (!foundInReadme) {
        reportIssue(`Herramienta '${dir}' no está listada correctamente en el README.md`);
    }
    if (!foundInSkill) {
        reportIssue(`Herramienta '${dir}' no está listada correctamente en el SKILL.md maestro`);
    }
});

if (toolboxCount === 17) reportSuccess(`Conteo de Toolbox correcto (17 de 17)`);
else reportIssue(`Se detectaron ${toolboxCount} herramientas, se esperaban 17.`);

// 3. Check Guardrails
const guardrails = fs.readFileSync(path.join(rootDir, 'skills', 'core', '00_core_guardrails', 'SKILL.md'), 'utf8');
const guardrailsClean = guardrails.toLowerCase();
if (!guardrailsClean.includes('prohibido resumir') && !guardrailsClean.includes('inmunidad del mapa')) {
    reportIssue(`La Cláusula de Inmunidad del Mapa no está presente en los Core Guardrails`);
} else {
    reportSuccess(`Cláusula de Inmunidad del Mapa verificada`);
}
if (!guardrails.includes(currentVersion)) {
    reportIssue(`Versión ${currentVersion} no sincronizada en 00_core_guardrails/SKILL.md`);
} else {
    reportSuccess(`Versión sincronizada en 00_core_guardrails/SKILL.md`);
}

// 4. Check Etapas Metodología y Cableado Secuencial
const methodologyDir = path.join(rootDir, 'skills', 'methodology');
console.log(chalk.yellow(`\n🔗 Auditando Etapas de Metodología y Cableado Secuencial (01 a 08)...`));

for (let i = 1; i <= 8; i++) {
    const etapa = `0${i}`;
    const etapaDirName = fs.readdirSync(methodologyDir).find(d => d.startsWith(etapa));
    if (!etapaDirName) {
        reportIssue(`Falta la carpeta de la Etapa ${etapa} en methodology/`);
    } else {
        const etapaDirPath = path.join(methodologyDir, etapaDirName);
        const etapaFile = path.join(etapaDirPath, 'SKILL.md');
        const etapaContent = fs.readFileSync(etapaFile, 'utf8');

        reportSuccess(`Etapa ${etapa} presente: ${etapaDirName}`);

        // 4.1 Check Versión sincronizada en la etapa
        if (!etapaContent.includes(currentVersion)) {
            reportIssue(`  ↳ Versión ${currentVersion} no sincronizada en ${etapaDirName}/SKILL.md`);
        }

        // 4.2 Check Ortotipografía (cero guiones largos —)
        if (etapaContent.includes('—')) {
            reportIssue(`  ↳ Se detectaron guiones largos (—) prohibidos en ${etapaDirName}/SKILL.md`);
        }

        // 4.3 Check Bridge Architecture y Protocolo de Handoff
        if (etapaContent.includes('(Bridge Architecture)')) {
            reportSuccess(`  ↳ Bridge Architecture verificado`);
        } else {
            reportIssue(`  ↳ Falta conexión con Toolbox (Bridge Architecture) en ${etapaDirName}`);
        }

        if (etapaContent.includes('Protocolo de memoria y handoff')) {
            reportSuccess(`  ↳ Tabla de persistencia Engram y Handoff verificados`);
        } else {
            reportIssue(`  ↳ Falta bloque estandarizado 'Protocolo de memoria y handoff' en ${etapaDirName}`);
        }

        // 4.4 Verificar que todos los archivos skills/momento_*.md en disco estén conectados en SKILL.md
        const subSkillsDir = path.join(etapaDirPath, 'skills');
        if (fs.existsSync(subSkillsDir)) {
            const momentoFiles = fs.readdirSync(subSkillsDir).filter(f => f.startsWith('momento_') && f.endsWith('.md'));
            momentoFiles.forEach(mf => {
                const relRef = `skills/${mf}`;
                if (!etapaContent.includes(relRef)) {
                    reportIssue(`  ↳ Sub-archivo huérfano no conectado en ${etapaDirName}/SKILL.md: ${relRef}`);
                }
            });
            if (momentoFiles.length > 0) {
                reportSuccess(`  ↳ ${momentoFiles.length} sub-archivos momento_*.md conectados correctamente`);
            }
        }

        // 4.5 Verificar existencia física en disco de todas las rutas relativas en backticks o paréntesis
        const relPathRegex = /(?:`| \()((?:\.\.\/|skills\/)[^\s`)]+\.(?:md|html))(?:`|\))/g;
        let match;
        let brokenLinks = 0;
        let checkedLinks = 0;
        while ((match = relPathRegex.exec(etapaContent)) !== null) {
            const relTarget = match[1];
            const resolvedPath = path.resolve(etapaDirPath, relTarget);
            checkedLinks++;
            if (!fs.existsSync(resolvedPath)) {
                reportIssue(`  ↳ Ruta rota en ${etapaDirName}/SKILL.md: '${relTarget}' (no existe en ${resolvedPath})`);
                brokenLinks++;
            }
        }
        if (brokenLinks === 0 && checkedLinks > 0) {
            reportSuccess(`  ↳ ${checkedLinks} cables/rutas relativas verificadas físicamente en disco`);
        }
    }
}

// 5. Deep Audit: Todos los archivos Markdown en skills/, 00_boot/ y raíz del repositorio
function walkMarkdown(dir) {
    let results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results = results.concat(walkMarkdown(fullPath));
        } else if (entry.name.endsWith('.md')) {
            results.push(fullPath);
        }
    }
    return results;
}

const allSkillMdFiles = walkMarkdown(path.join(rootDir, 'skills'));
console.log(chalk.yellow(`\n🧬 Auditando Higiene Profunda en los ${allSkillMdFiles.length} archivos Markdown de skills/...`));

let subFileIssues = 0;
allSkillMdFiles.forEach(filePath => {
    const relPath = path.relative(rootDir, filePath);
    const content = fs.readFileSync(filePath, 'utf8');

    if (content.includes('\u2014') || content.includes('\u2013')) {
        reportIssue(`Guiones largos prohibidos (em-dash / en-dash) detectados en ${relPath}`);
        subFileIssues++;
    }
    if (/2\.(28|29|30|31|32|33|34|35|36)\.\d+/.test(content)) {
        reportIssue(`Versión desactualizada detectada en ${relPath} (se esperaba ${currentVersion})`);
        subFileIssues++;
    }
    if (/(?:\bAIza[0-9A-Za-z_-]{20,}\b|\bsk-[0-9A-Za-z]{20,}\b|\bAQ\.Ab[0-9A-Za-z_-]{20,}\b|\bghp_[0-9A-Za-z]{20,}\b|\bsb_secret_[0-9A-Za-z_-]{10,}\b)/.test(content)) {
        reportIssue(`Posible API key o secreto expuesto detectado en ${relPath}`);
        subFileIssues++;
    }
    if (/^#\s+Skill\s+\d+/m.test(content)) {
        reportIssue(`Encabezado legado '# Skill XX' detectado en ${relPath}`);
        subFileIssues++;
    }
});

if (subFileIssues === 0) {
    reportSuccess(`${allSkillMdFiles.length} archivos Markdown de skills/ verificados (versión ${currentVersion}, cero guiones largos y sin encabezados legados)`);
}

// 6. Root Satellite Files Audit (Cero archivos satélite huérfanos o desincronizados en la raíz)
const rootMdFiles = fs.readdirSync(rootDir)
    .filter(f => f.endsWith('.md') && f !== 'CHANGELOG.md')
    .map(f => path.join(rootDir, f));

console.log(chalk.yellow(`\n🏛️  Auditando ${rootMdFiles.length} archivos Markdown satélite en la raíz del repositorio...`));

let rootFileIssues = 0;
rootMdFiles.forEach(filePath => {
    const fileName = path.basename(filePath);
    const content = fs.readFileSync(filePath, 'utf8');

    if (!content.includes(currentVersion)) {
        reportIssue(`Archivo de raíz '${fileName}' no incluye la versión actual (${currentVersion})`);
        rootFileIssues++;
    }
    if ((/v2\.(26|27|28|29|30|31|32|33|34|35|36)\.\d+/.test(content)) && fileName !== 'README.md') {
        reportIssue(`Archivo de raíz '${fileName}' contiene referencias a versiones obsoletas`);
        rootFileIssues++;
    }
});

if (rootFileIssues === 0) {
    reportSuccess(`${rootMdFiles.length} archivos Markdown de la raíz sincronizados en v${currentVersion}`);
}

// 7. Integridad real del árbol de repositorio en README.md
console.log(chalk.yellow('\n🌲 Auditando integridad del árbol en README.md...'));
const expectedCoreDirs = [
    '00_core_guardrails/',
    '00_project_health_audit/',
    '00_skill_evaluation/',
    '00_system_awareness/'
];
const expectedMethodDirs = [
    '01_problem_framing/',
    '02_system_analysis/',
    '03_product_logic/',
    '04_information_architecture/',
    '05_interaction_design_ux/',
    '06_visual_design_ui/',
    '07_handover_qa/',
    '08_continuous_discovery_telemetry/'
];

let readmeTreeIssues = 0;
for (const dirName of [...expectedCoreDirs, ...expectedMethodDirs]) {
    if (!readme.includes(dirName)) {
        reportIssue(`Falta el directorio '${dirName}' en el árbol de README.md`);
        readmeTreeIssues++;
    }
}
const corruptTreeLines = readme.split(/\r?\n/).filter(l => /[├└]──\s{2,}/.test(l));
if (corruptTreeLines.length > 0) {
    reportIssue(`Se detectaron ${corruptTreeLines.length} líneas de árbol corruptas en README.md`);
    readmeTreeIssues++;
}
if (readmeTreeIssues === 0) {
    reportSuccess(`Árbol de README.md íntegro (4 carpetas core y 8 etapas metodológicas)`);
}

// 8. Blindaje anti-poda de los 28 momentos y plantillas maestras
console.log(chalk.yellow('\n🛡️  Auditando integridad de los 28 momentos y plantillas maestras...'));
const expectedMomentCounts = {
    '01_problem_framing': 5,
    '02_system_analysis': 4,
    '03_product_logic': 3,
    '04_information_architecture': 4,
    '05_interaction_design_ux': 3,
    '06_visual_design_ui': 5,
    '07_handover_qa': 4
};
let totalMomentos = 0;
let templateIssues = 0;

for (const [stageDir, expectedCount] of Object.entries(expectedMomentCounts)) {
    const subDir = path.join(methodologyDir, stageDir, 'skills');
    const momentoFiles = fs.existsSync(subDir)
        ? fs.readdirSync(subDir).filter(f => f.startsWith('momento_') && f.endsWith('.md'))
        : [];
    if (momentoFiles.length !== expectedCount) {
        reportIssue(`Etapa ${stageDir}: se esperaban ${expectedCount} archivos momento_*.md y hay ${momentoFiles.length}`);
        templateIssues++;
    }
    for (const mf of momentoFiles) {
        const linesCount = fs.readFileSync(path.join(subDir, mf), 'utf8').split(/\r?\n/).length;
        if (linesCount < 20) {
            reportIssue(`Archivo ${stageDir}/skills/${mf} tiene solo ${linesCount} líneas (posible poda indebida)`);
            templateIssues++;
        }
    }
    totalMomentos += momentoFiles.length;
}

const designMomentPath = path.join(methodologyDir, '06_visual_design_ui', 'skills', 'momento_3_design_md_generation.md');
const designMomentText = fs.existsSync(designMomentPath) ? fs.readFileSync(designMomentPath, 'utf8') : '';
if (!designMomentText.includes('framework_sync:') || !designMomentText.includes('## 10. Agent Prompt Guide')) {
    reportIssue(`Falta plantilla YAML/Prompt Guide en 06_visual_design_ui/skills/momento_3_design_md_generation.md`);
    templateIssues++;
}

const voiceMomentPath = path.join(methodologyDir, '05_interaction_design_ux', 'skills', 'momento_1_voice_tone.md');
const voiceMomentText = fs.existsSync(voiceMomentPath) ? fs.readFileSync(voiceMomentPath, 'utf8') : '';
if (!voiceMomentText.includes('# VOICE.md - Fuente de Verdad de Contenido')) {
    reportIssue(`Falta plantilla maestra de VOICE.md en 05_interaction_design_ux/skills/momento_1_voice_tone.md`);
    templateIssues++;
}

if (templateIssues === 0) {
    reportSuccess(`Blindaje anti-poda verificado (${totalMomentos}/28 momentos y plantillas maestras DESIGN.md / VOICE.md intactas)`);
}

console.log('\n------------------------------------------------');
if (issues === 0) {
    console.log(chalk.bold.green('🚀 RESULTADO: FRAMEWORK NIVELADO Y LISTO PARA SUBIR.'));
} else {
    console.log(chalk.bold.red(`🛑 RESULTADO: SE ENCONTRARON ${issues} INCONSISTENCIAS. NO SUBIR.`));
}
console.log('------------------------------------------------\n');

