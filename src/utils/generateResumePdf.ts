import jsPDF from 'jspdf'

export function generateResumePdf() {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()   // 595.28 pt
  const pageH = doc.internal.pageSize.getHeight()  // 841.89 pt

  const mL = 56   // left  margin  (≈ 0.78 in)
  const mR = 56   // right margin
  const mT = 50   // top   margin
  const mB = 40   // bottom margin
  const cW = pageW - mL - mR   // ≈ 483 pt

  // ── Content ──────────────────────────────────────────────────────────────
  const expBullets = [
    'Built multi-role iOS applications using SwiftUI and MVVM architecture supporting 3+ workflows.',
    'Collaborated with a 10-member Agile team as Scrum Master, improving sprint delivery timelines by 20%.',
    'Integrated Stripe payment gateway with transaction validation, testing, and error handling.',
  ]

  interface Project { title: string; url: string; stack: string; bullets: string[] }
  const projects: Project[] = [
    {
      title: 'Banking Management System',
      url:   'https://github.com/Anki-0015/bankingManagementSysteme',
      stack: 'Java \u00b7 Spring Boot \u00b7 JWT \u00b7 MySQL',
      bullets: [
        'Engineered a banking system with JWT authentication, RBAC, and secure REST APIs.',
        'Implemented fund transfer and transaction history using ACID-compliant MySQL transactions.',
        'Built admin workflows with OTP-based password reset and validation handling.',
      ],
    },
    {
      title: 'Civic Issue Reporting Platform',
      url:   'https://github.com/Anki-0015/issue-tracking',
      stack: 'Next.js \u00b7 Node.js \u00b7 PostgreSQL \u00b7 Prisma',
      bullets: [
        'Built a civic issue reporting platform with separate workflows for citizens and admins.',
        'Developed REST APIs for authentication, issue tracking, notifications, and analytics dashboards.',
        'Implemented JWT authentication, request validation, geotagged issue reporting, and status tracking.',
      ],
    },
    {
      title: 'Concert Management System',
      url:   'https://github.com/Anki-0015/concert-system',
      stack: 'Java \u00b7 OOP \u00b7 Data Structures',
      bullets: [
        'Developed a Java event management system using BST, Queue, Stack, and HashMap.',
        'Implemented ticket booking, venue allocation, and scheduling workflows.',
        'Applied OOP principles for modular architecture and workflow handling.',
      ],
    },
  ]

  const skills: [string, string][] = [
    ['Languages:',     'Java, JavaScript, TypeScript, SQL'],
    ['Technologies:',  'Node.js, Express.js, Next.js, Spring Boot, REST APIs'],
    ['Databases:',     'PostgreSQL, MySQL'],
    ['Tools:',         'Git, GitHub, Postman, Excel, Jira'],
    ['Core Subjects:', 'DSA, DBMS, OOP, Operating Systems'],
    ['Other Skills:',  'Data Validation, Workflow Optimization, Agile Collaboration'],
  ]

  const achievementBullets = [
    'Solved 200+ DSA problems on LeetCode, GeeksforGeeks, and HackerRank.',
    'Nutanix Hybrid Cloud Fundamentals (NHCF) certified by Nutanix University.',
  ]

  // ── Helpers that work in both measure & draw modes ────────────────────────

  // Returns the line-count for a bullet (needed in both passes for accurate height)
  const bulletLines = (text: string): number => {
    doc.setFont('times', 'normal')
    doc.setFontSize(10)
    return (doc.splitTextToSize(text, cW - 22) as string[]).length
  }

  // ── TWO-PASS ADAPTIVE LAYOUT ─────────────────────────────────────────────
  //
  //  Pass 1  draw=false  →  measure total min-height + count gap-slots
  //  Pass 2  draw=true   →  render with gapSize = leftover / slotCount
  //
  // "Gap slots" are the flexible vertical spaces between layout elements.
  // Every call to gap(n) contributes n slots.  In pass 1 they add 0 pt;
  // in pass 2 they add n * gapSize pt.

  let pass1FinalY   = 0
  let pass1SlotCount = 0

  for (let pass = 1; pass <= 2; pass++) {
    const draw     = pass === 2
    const leftover = draw ? Math.max(0, pageH - mB - pass1FinalY) : 0
    const gapSize  = draw && pass1SlotCount > 0 ? leftover / pass1SlotCount : 0

    let y         = mT
    let slotCount = 0

    // Add flexible gap of `n` slots
    const gap = (n = 1) => {
      if (!draw) slotCount += n
      y += n * gapSize
    }

    // Fixed (non-flexible) vertical advance
    const fixed = (pt: number) => { y += pt }

    // ── Draw helpers (no-op in pass 1) ─────────────────────────────────
    const D = {
      font: (f: string, s: string) => { if (draw) doc.setFont(f, s) },
      size: (s: number)            => { if (draw) doc.setFontSize(s) },
      color: ()                    => { if (draw) doc.setTextColor(0, 0, 0) },
      rule: (yy: number)           => {
        if (draw) {
          doc.setDrawColor(0, 0, 0)
          doc.setLineWidth(0.5)
          doc.line(mL, yy, pageW - mR, yy)
        }
      },
      text: (t: string, x: number, yy: number, opt?: object) => {
        if (draw) { doc.setTextColor(0, 0, 0); doc.text(t, x, yy, opt as never) }
      },
      link: (t: string, x: number, yy: number, url: string, opt?: object) => {
        if (draw) { doc.setTextColor(0, 0, 0); doc.textWithLink(t, x, yy, { url, ...(opt || {}) }) }
      },
    }

    // ── Section heading (bold label + titlerule) ─────────────────────────
    const section = (title: string) => {
      gap(2)
      D.font('times', 'bold'); D.size(12); D.color()
      D.text(title, mL, y)
      fixed(4)
      D.rule(y)
      gap(1)
    }

    // ── Bullet (wraps to multiple lines) ────────────────────────────────
    const bullet = (text: string) => {
      const n = bulletLines(text)
      if (draw) {
        doc.setFont('times', 'normal')
        doc.setFontSize(10)
        doc.setTextColor(0, 0, 0)
        const lines = doc.splitTextToSize(text, cW - 22) as string[]
        doc.text('\u2022', mL + 10, y)
        doc.text(lines, mL + 20, y)
      }
      fixed(n * 11.5)   // base line height — tight; extra spread via gap() below
      gap(0.6)           // flexible inter-bullet breathing room
    }

    // ════════════════════════════════════════════════════════════════════
    //  HEADER
    // ════════════════════════════════════════════════════════════════════
    D.font('times', 'bold'); D.size(24); D.color()
    D.text('ANKIT BANSAL', pageW / 2, y, { align: 'center' })
    fixed(16)

    D.font('times', 'normal'); D.size(10.5); D.color()
    D.text('Computer Science Engineering Student', pageW / 2, y, { align: 'center' })
    fixed(12)

    // Contact row — all black, clickable
    const ctacts: { t: string; url: string | null }[] = [
      { t: '+91-8968877852',            url: null },
      { t: ' \u2014 ',                  url: null },
      { t: 'bansalankit1575@gmail.com', url: 'mailto:bansalankit1575@gmail.com' },
      { t: ' \u2014 ',                  url: null },
      { t: 'LinkedIn',                  url: 'https://linkedin.com/in/ankit-bansal' },
      { t: ' \u2014 ',                  url: null },
      { t: 'GitHub',                    url: 'https://github.com/Anki-0015' },
      { t: ' \u2014 ',                  url: null },
      { t: 'Portfolio',                 url: 'https://ankitbansal.tech' },
    ]
    if (draw) {
      doc.setFont('times', 'normal'); doc.setFontSize(10)
      const full = ctacts.map(c => c.t).join('')
      let cx = pageW / 2 - doc.getTextWidth(full) / 2
      ctacts.forEach(c => {
        const w = doc.getTextWidth(c.t)
        doc.setTextColor(0, 0, 0)
        if (c.url) doc.textWithLink(c.t, cx, y, { url: c.url })
        else        doc.text(c.t, cx, y)
        cx += w
      })
    }
    fixed(12)
    gap(1)   // flexible gap after header

    // ════════════════════════════════════════════════════════════════════
    //  EDUCATION
    // ════════════════════════════════════════════════════════════════════
    section('Education')

    D.font('times', 'bold'); D.size(10.5); D.color()
    D.text('Chitkara University, Punjab', mL, y)
    D.font('times', 'normal'); D.size(10)
    D.text('Aug 2023 \u2013 Jul 2027', pageW - mR, y, { align: 'right' })
    fixed(13)

    D.font('times', 'normal'); D.size(10); D.color()
    D.text('Bachelor of Engineering in Computer Science', mL, y)
    D.text('CGPA: 7.95', pageW - mR, y, { align: 'right' })
    fixed(6)

    // ════════════════════════════════════════════════════════════════════
    //  EXPERIENCE
    // ════════════════════════════════════════════════════════════════════
    section('Experience')

    D.font('times', 'bold'); D.size(10.5); D.color()
    D.text('iOS Application Development Intern \u2013 Infosys', mL, y)
    D.font('times', 'normal'); D.size(10)
    D.text('Dec 2025 \u2013 Jan 2026', pageW - mR, y, { align: 'right' })
    fixed(12)

    expBullets.forEach(b => bullet(b))
    gap(0.5)   // extra gap after experience block

    // ════════════════════════════════════════════════════════════════════
    //  PROJECTS
    // ════════════════════════════════════════════════════════════════════
    section('Projects')

    projects.forEach((p, i) => {
      D.font('times', 'bold'); D.size(10.5); D.color()
      D.text(p.title, mL, y)
      D.font('times', 'normal'); D.size(10); D.color()
      D.link('GitHub', pageW - mR, y, p.url, { align: 'right' })
      fixed(12)

      D.font('times', 'italic'); D.size(10); D.color()
      D.text(p.stack, mL, y)
      fixed(12)

      p.bullets.forEach(b => bullet(b))
      if (i < projects.length - 1) gap(1)   // inter-project gap
    })

    // ════════════════════════════════════════════════════════════════════
    //  TECHNICAL SKILLS
    // ════════════════════════════════════════════════════════════════════
    section('Technical Skills')

    skills.forEach(([label, value]) => {
      D.font('times', 'bold'); D.size(10); D.color()
      if (draw) {
        const lw = doc.getTextWidth(label)
        doc.text(label, mL, y)
        doc.setFont('times', 'normal')
        doc.text(' ' + value, mL + lw, y)
      }
      fixed(11)
      gap(0.4)
    })

    // ════════════════════════════════════════════════════════════════════
    //  ACHIEVEMENTS & CERTIFICATIONS
    // ════════════════════════════════════════════════════════════════════
    section('Achievements & Certifications')

    achievementBullets.forEach(b => bullet(b))

    // ── End of pass ─────────────────────────────────────────────────────
    if (!draw) {
      pass1FinalY    = y
      pass1SlotCount = slotCount
    }
  }

  doc.save('Ankit-Bansal-Resume.pdf')
}
