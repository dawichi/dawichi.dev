import { chromium } from 'playwright-core'
import { site, links } from '../../src/config/site.ts'
import { work, education, yearsOfExperience, formatPeriod } from '../../src/config/experience.ts'
import { languages } from '../../src/config/languages.ts'

const industries = {
    'Giunti Psy': 'Psychological and educational assessment platforms',
    BizAway: 'B2B travel platform for flights, trains, cars and hotels',
    DosEspacios: 'Web and mobile development agency',
    Nubodata: 'Infrastructure monitoring with Zabbix',
}
const highlights = {
    'Technical leadership': [
        'Define scope, coordinate teams and guide technical decisions across <b>multiple projects</b>.',
        'Built the team’s first <b>AI workflows</b> for code review, testing and recurring development tasks.',
    ],
    'Full-stack development': [
        'Built an assessment engine with <b>24 question types</b>, adapting paper tests into activities children can complete with a mouse or touchscreen.',
        'Led the migration of Express.js services to NestJS (strict TypeScript) and Go, and the development of a shared Angular library for <b>6+ applications</b> used by staff and customers.',
        'Built a CLI to launch about 10 services for a <b>platform spanning 20+ repositories</b> and a role-based documentation portal in three languages using Astro Starlight.',
    ],
    BizAway: [
        'Worked on live flight bookings, from fare reservations to seat selection and payments. Investigated race conditions that could cause double bookings.',
        'Helped modernize an Express.js monolith with TypeScript and Jest end-to-end tests for booking flows.',
        'Contributed to a TypeScript car rental booking engine and a GraphQL API that gave external clients sandboxed access to platform data.',
    ],
    DosEspacios: [
        'Delivered around <b>30 online stores</b> (PrestaShop and WooCommerce) and <b>4 React Native apps</b>. Built B2B inventory dashboards, CRM tools and interactive maps.',
    ],
    Nubodata: [],
}
function bullets(lines) {
    return lines.length ? `<ul>${lines.map((line) => `<li>${line}</li>`).join('')}</ul>` : ''
}

function responsibilities(job) {
    if (!job.stages) return bullets(highlights[job.company])
    return job.stages
        .map(
            (stage) => `
        <h4>${stage.focus} <time>${formatPeriod(stage.start, stage.end)}</time></h4>
        ${bullets(highlights[stage.focus])}`
        )
        .join('')
}

const projects = [
    [
        'lares',
        'Lares',
        'React, Rust, Tauri',
        'Desktop app that turns files maintained by AI agents into personal dashboards. Three colleagues use it to organize their work.',
    ],
    [
        'board-vault',
        'Board Vault',
        'Angular, NestJS, Turso',
        'Board game tracker that lets one player log games for the group. Friends can claim their profiles and play history when they join.',
    ],
    [
        'quarry',
        'Quarry',
        'Rust, Angular, SQLite',
        'Desktop database client with a visual query builder that shows how each filter or join changes the result.',
    ],
]
const font = (
    await Bun.file(
        'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'
    ).bytes()
).toBase64()
const serif = (
    await Bun.file(
        'node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2'
    ).bytes()
).toBase64()
const css = await Bun.file('scripts/cv/print.css').text()
const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<title>${site.name} | ${site.role}</title>
<style>@font-face{font-family:SourceSerif;src:url(data:font/woff2;base64,${serif});font-weight:200 900}@font-face{font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}${css}</style>
<body><main>
<header>
<h1>${site.name} Oubiña</h1>
<div class="role">${site.role} <small>${site.location} · Remote</small></div>
<nav><a href="mailto:${site.email}">${site.email}</a><a href="${site.url}">dawichi.dev</a><a href="${links.linkedin}">linkedin.com/in/${site.handle}</a><a href="${links.github}">github.com/${site.handle}</a></nav>
<p>I lead projects at Giunti Psy, from defining scope to delivering assessment tools for clinicians and schools. I have ${yearsOfExperience()}+ years of full-stack experience and have worked remotely in English-speaking teams since 2021.</p>
</header>
<section><h2>Experience</h2>
${work
    .map(
        (
            job
        ) => `<article><h3>${job.company === 'Giunti Psy' ? 'Giunti Psychometrics' : job.company}<time>${formatPeriod(job.start, job.end)}</time></h3>
<div class="context"><span><strong>${job.role}</strong> · ${industries[job.company]}</span><span>${job.location} (${job.mode})</span></div>
${responsibilities(job)}</article>`
    )
    .join('')}
</section>
<section><h2>Selected projects</h2>
${projects.map(([slug, name, tools, summary]) => `<p class="project"><a href="${site.url}/projects/${slug}/">${name}</a> <small>${tools}</small>· ${summary}</p>`).join('')}
</section>
<section><h2>Skills &amp; languages</h2>
<p><b>Frontend</b> TypeScript, JavaScript, Angular (Signals, RxJS), React, Next.js, Svelte, React Native, Tailwind CSS</p>
<p><b>Backend</b> Node.js, NestJS, Express, Go, MySQL, MongoDB, Redis, RabbitMQ, GraphQL</p>
<p><b>Tools</b> Git, Jest, Playwright, Docker, CI/CD (GitHub Actions, GitLab CI), Claude Code, Codex</p>
<p><b>Languages</b> ${languages.map((l) => l.name + ' (' + l.level.toLowerCase() + ')').join(', ')}</p>
</section>
<section><h2>Education</h2>
${education.map((e) => `<p class="degree"><span><b>${e.note === 'Technician' ? 'Higher Technician in ' : ''}${e.degree}</b>${e.note === 'Technician' ? '' : ' (incomplete)'} · ${e.institution}</span><time>${e.institution === 'IES Armando Cotarelo Valledor' ? 'Sep 2017 – Mar 2020' : e.period}</time></p>`).join('')}
</section></main></body></html>`
const browser = await chromium.launch(
    process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }
)
try {
    const page = await browser.newPage()
    await page.emulateMedia({ media: 'print' })
    await page.setContent(html)
    const gap = await page.evaluate(async () => {
        await document.fonts.ready
        const main = document.querySelector('main')
        if (main.scrollWidth > main.clientWidth) throw Error('Content exceeds page width')
        return 297 - (main.getBoundingClientRect().height * 25.4) / 96
    })
    console.log('Remaining height (mm):', gap.toFixed(1))
    if (gap < 0) throw Error('CV exceeds one A4 page')
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true })
    await Bun.write('.cv-preview/index.html', html)
    await Bun.write('.cv-preview' + site.cv, pdf)
} finally {
    await browser.close()
}
