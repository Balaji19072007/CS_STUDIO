// PDF generator for CS Studio documentation using PDFKit
// Run from: node scratch/generate_pdf.js

const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const docPath = 'C:\\Users\\yerus\\.gemini\\antigravity-ide\\brain\\599fe330-3db7-4c7a-9f6e-34e0a95cf8ca\\CS_Studio_Documentation.md';
const outPath = 'C:\\Users\\yerus\\.gemini\\antigravity-ide\\brain\\599fe330-3db7-4c7a-9f6e-34e0a95cf8ca\\CS_Studio_Documentation.pdf';
const docMd = fs.readFileSync(docPath, 'utf8');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 60, bottom: 60, left: 60, right: 60 },
  info: {
    Title: 'CS Studio — Full Technical Documentation',
    Author: 'CS Studio Team',
    Subject: 'Technical documentation for CS Studio learning platform',
    Keywords: 'CS Studio, React, Node.js, Supabase, API, Documentation',
  }
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

// ─── Colors & Fonts ───
const PURPLE = '#6366f1';
const DARK = '#0f172a';
const MID = '#334155';
const LIGHT = '#64748b';
const BG_CODE = '#0f172a';
const TEAL = '#10b981';
const WHITE = '#ffffff';
const GRAY_BG = '#f8fafc';
const BORDER = '#e2e8f0';

// ─── COVER PAGE ────────────────────────────────────────────────────────────────
// Dark gradient background
doc.rect(0, 0, doc.page.width, doc.page.height).fill('#0f172a');

// Top purple accent bar
doc.rect(0, 0, doc.page.width, 6).fill(PURPLE);

// Logo box
const logoX = doc.page.width / 2 - 45;
const logoY = 140;
doc.roundedRect(logoX, logoY, 90, 90, 16)
   .fillAndStroke('#1e1b4b', PURPLE);
doc.fillColor(WHITE).fontSize(40).text('💻', logoX + 22, logoY + 22);

// Title
doc.font('Helvetica-Bold').fontSize(40).fillColor(WHITE)
   .text('CS Studio', 0, logoY + 110, { align: 'center' });

doc.font('Helvetica').fontSize(16).fillColor('#94a3b8')
   .text('Full Technical Documentation', 0, logoY + 160, { align: 'center' });

// Version badge
doc.roundedRect(doc.page.width / 2 - 40, logoY + 200, 80, 24, 12)
   .fill('#1e293b');
doc.font('Helvetica').fontSize(11).fillColor('#c7d2fe')
   .text('v1.1.0', doc.page.width / 2 - 40, logoY + 207, { width: 80, align: 'center' });

// Tech badges
const badges = ['React 18', 'Node.js', 'Supabase', 'Socket.IO', 'Docker'];
const totalW = badges.length * 90 + (badges.length - 1) * 10;
let bx = (doc.page.width - totalW) / 2;
const by = logoY + 240;
badges.forEach(badge => {
  doc.roundedRect(bx, by, 80, 22, 11).fill('#1e293b');
  doc.font('Helvetica').fontSize(9).fillColor('#818cf8')
     .text(badge, bx, by + 6, { width: 80, align: 'center' });
  bx += 90;
});

// Meta info
const metaY = logoY + 290;
doc.font('Helvetica').fontSize(10).fillColor('#475569');
doc.text('Live: https://cs-studio.in', 0, metaY, { align: 'center' });
doc.text('GitHub: github.com/phaneendraallam66/CS_STUDIO', 0, metaY + 16, { align: 'center' });
doc.text('Generated: ' + new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }), 0, metaY + 32, { align: 'center' });

// Stats row
const statsY = metaY + 70;
const stats = [
  { n: '42', label: 'Pages' },
  { n: '18', label: 'API Routes' },
  { n: '5+', label: 'Languages' },
  { n: '100+', label: 'Endpoints' },
];
const sw = 90;
const totalSW = stats.length * sw + (stats.length - 1) * 20;
let sx = (doc.page.width - totalSW) / 2;
stats.forEach(s => {
  doc.roundedRect(sx, statsY, sw, 60, 10).fill('#1e293b');
  doc.font('Helvetica-Bold').fontSize(22).fillColor(PURPLE)
     .text(s.n, sx, statsY + 10, { width: sw, align: 'center' });
  doc.font('Helvetica').fontSize(9).fillColor('#94a3b8')
     .text(s.label, sx, statsY + 38, { width: sw, align: 'center' });
  sx += sw + 20;
});

// Bottom bar
doc.rect(0, doc.page.height - 6, doc.page.width, 6).fill(PURPLE);

doc.addPage();

// ─── Helper functions ──────────────────────────────────────────────────────────
let currentY = doc.page.margins.top;

function checkPageBreak(neededHeight = 60) {
  if (doc.y + neededHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }
}

function drawH1(text) {
  doc.addPage();
  doc.rect(0, 0, doc.page.width, 4).fill(PURPLE);
  doc.moveDown(0.5);
  doc.font('Helvetica-Bold').fontSize(22).fillColor(DARK);
  doc.text(text, { paragraphGap: 4 });
  // Underline
  const lineY = doc.y + 4;
  doc.moveTo(doc.page.margins.left, lineY)
     .lineTo(doc.page.width - doc.page.margins.right, lineY)
     .strokeColor(PURPLE).lineWidth(2).stroke();
  doc.moveDown(0.8);
}

function drawH2(text) {
  checkPageBreak(50);
  doc.moveDown(0.5);
  // Left border accent
  const h2Y = doc.y;
  doc.rect(doc.page.margins.left - 4, h2Y, 4, 22).fill(PURPLE);
  doc.font('Helvetica-Bold').fontSize(15).fillColor(DARK)
     .text(text, { indent: 8, paragraphGap: 2 });
  doc.moveDown(0.4);
}

function drawH3(text) {
  checkPageBreak(40);
  doc.moveDown(0.3);
  doc.font('Helvetica-Bold').fontSize(12).fillColor(MID)
     .text(text, { paragraphGap: 2 });
  doc.moveDown(0.3);
}

function drawH4(text) {
  checkPageBreak(30);
  doc.font('Helvetica-BoldOblique').fontSize(11).fillColor(LIGHT)
     .text(text, { paragraphGap: 2 });
  doc.moveDown(0.2);
}

function drawParagraph(text) {
  if (!text.trim()) return;
  checkPageBreak(30);
  doc.font('Helvetica').fontSize(10).fillColor(MID)
     .text(text, { paragraphGap: 4, lineGap: 2 });
  doc.moveDown(0.3);
}

function drawCode(text) {
  checkPageBreak(60);
  const lines = text.split('\n');
  const boxH = lines.length * 14 + 20;
  const bx = doc.page.margins.left;
  const bw = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  
  if (doc.y + boxH > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }
  
  doc.roundedRect(bx, doc.y, bw, boxH, 6).fill(BG_CODE);
  doc.font('Courier').fontSize(8.5).fillColor('#e2e8f0');
  doc.text(text.trim(), bx + 12, doc.y - boxH + 10, { width: bw - 24, lineGap: 3 });
  doc.moveDown(0.8);
}

function drawTable(headerLine, dataLines) {
  checkPageBreak(80);
  const cols = headerLine.split('|').map(c => c.trim()).filter(Boolean);
  const colW = (doc.page.width - doc.page.margins.left - doc.page.margins.right) / cols.length;
  const tableX = doc.page.margins.left;
  
  // Header row
  const headerH = 22;
  doc.rect(tableX, doc.y, colW * cols.length, headerH).fill(PURPLE);
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(WHITE);
  cols.forEach((col, i) => {
    doc.text(col, tableX + i * colW + 6, doc.y - headerH + 7, { width: colW - 10 });
  });
  doc.y += 6;
  
  // Data rows
  let rowIsEven = false;
  dataLines.forEach(line => {
    if (!line.trim() || line.includes('---')) return;
    const cells = line.split('|').map(c => c.trim()).filter(Boolean);
    if (cells.length === 0) return;
    
    checkPageBreak(20);
    const rowH = 18;
    doc.rect(tableX, doc.y, colW * cols.length, rowH).fill(rowIsEven ? GRAY_BG : WHITE);
    doc.font('Helvetica').fontSize(8.5).fillColor(MID);
    cells.forEach((cell, i) => {
      // Strip markdown bold
      const cleanCell = cell.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
      doc.text(cleanCell, tableX + i * colW + 6, doc.y - rowH + 5, { width: colW - 10 });
    });
    doc.y += 4;
    rowIsEven = !rowIsEven;
  });
  
  // Bottom border
  doc.moveTo(tableX, doc.y)
     .lineTo(tableX + colW * cols.length, doc.y)
     .strokeColor(BORDER).lineWidth(1).stroke();
  doc.moveDown(0.6);
}

function drawBullet(text) {
  checkPageBreak(20);
  const cleanText = text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
  doc.font('Helvetica').fontSize(10).fillColor(MID);
  doc.text('• ' + cleanText, { indent: 10, paragraphGap: 2, lineGap: 1 });
}

function drawHR() {
  checkPageBreak(20);
  doc.moveDown(0.3);
  doc.moveTo(doc.page.margins.left, doc.y)
     .lineTo(doc.page.width - doc.page.margins.right, doc.y)
     .strokeColor(BORDER).lineWidth(0.5).stroke();
  doc.moveDown(0.4);
}

// ─── PARSE AND RENDER MARKDOWN ─────────────────────────────────────────────────
const lines = docMd.split('\n');
let i = 0;
let inCodeBlock = false;
let codeBuffer = [];
let inTable = false;
let tableHeader = '';
let tableRows = [];

while (i < lines.length) {
  const line = lines[i];
  
  // Code block start/end
  if (line.startsWith('```')) {
    if (inCodeBlock) {
      drawCode(codeBuffer.join('\n'));
      codeBuffer = [];
      inCodeBlock = false;
    } else {
      inCodeBlock = true;
    }
    i++;
    continue;
  }
  
  if (inCodeBlock) {
    codeBuffer.push(line);
    i++;
    continue;
  }
  
  // Table detection
  if (line.startsWith('|') && line.endsWith('|')) {
    if (!inTable) {
      inTable = true;
      tableHeader = line;
      tableRows = [];
    } else {
      tableRows.push(line);
    }
    i++;
    continue;
  } else if (inTable) {
    drawTable(tableHeader, tableRows);
    inTable = false;
    tableHeader = '';
    tableRows = [];
    // Don't increment, process current line
    continue;
  }
  
  // Headers
  if (line.startsWith('# ') && !line.startsWith('## ')) {
    drawH1(line.slice(2));
  } else if (line.startsWith('## ')) {
    drawH2(line.slice(3));
  } else if (line.startsWith('### ')) {
    drawH3(line.slice(4));
  } else if (line.startsWith('#### ')) {
    drawH4(line.slice(5));
  }
  // Horizontal rule
  else if (line.trim() === '---') {
    drawHR();
  }
  // Bullet list
  else if (line.startsWith('- ')) {
    drawBullet(line.slice(2));
  }
  // Numbered list
  else if (/^\d+\. /.test(line)) {
    drawBullet(line.replace(/^\d+\. /, ''));
  }
  // Blockquote / alert
  else if (line.startsWith('> ')) {
    const content = line.slice(2).replace(/\[!(\w+)\]/, '[$1]');
    checkPageBreak(30);
    doc.font('Helvetica-Oblique').fontSize(10).fillColor('#4338ca');
    doc.rect(doc.page.margins.left, doc.y, 3, 16).fill(PURPLE);
    doc.text(content.replace(/\*\*(.+?)\*\*/g, '$1'), { indent: 10, lineGap: 1 });
    doc.moveDown(0.2);
  }
  // Regular paragraph
  else if (line.trim() && !line.startsWith('<!--')) {
    const cleaned = line
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^> /, '');
    if (cleaned.trim()) {
      drawParagraph(cleaned);
    }
  } else if (!line.trim()) {
    // empty line
    if (doc.y > doc.page.margins.top + 10) {
      doc.moveDown(0.2);
    }
  }
  
  i++;
}

// Flush any remaining table
if (inTable) {
  drawTable(tableHeader, tableRows);
}

// ─── Footer on each page ────────────────────────────────────────────────────────
const pages = doc.bufferedPageRange();
for (let p = 0; p < pages.count; p++) {
  doc.switchToPage(pages.start + p);
  doc.rect(0, doc.page.height - 28, doc.page.width, 28).fill('#0f172a');
  doc.font('Helvetica').fontSize(8).fillColor('#475569');
  doc.text(
    'CS Studio Technical Documentation v1.1.0  |  cs-studio.in  |  Page ' + (pages.start + p + 1),
    doc.page.margins.left,
    doc.page.height - 18,
    { width: doc.page.width - doc.page.margins.left - doc.page.margins.right, align: 'center' }
  );
}

doc.end();
stream.on('finish', () => {
  console.log('✅ PDF generated at:', outPath);
  console.log('📄 File size:', (fs.statSync(outPath).size / 1024).toFixed(1) + ' KB');
});
stream.on('error', (err) => {
  console.error('❌ Error:', err.message);
});
