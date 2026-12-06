import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function createResume() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const black = rgb(0.1, 0.1, 0.1);
  const muted = rgb(0.3, 0.3, 0.3);
  const lineGray = rgb(0.7, 0.7, 0.7);

  let y = height - 45;

  // Name (centered)
  const name = 'Prashant Chouhan';
  const nameWidth = fontBold.widthOfTextAtSize(name, 22);
  page.drawText(name, {
    x: (width - nameWidth) / 2,
    y,
    size: 22,
    font: fontBold,
    color: black,
  });
  y -= 18;

  // Contact line 1 (centered)
  const contactLine1 = '+91 6263955541 | Indore, Madhya Pradesh';
  const c1Width = fontRegular.widthOfTextAtSize(contactLine1, 9.5);
  page.drawText(contactLine1, {
    x: (width - c1Width) / 2,
    y,
    size: 9.5,
    font: fontRegular,
    color: muted,
  });
  y -= 14;

  // Contact line 2 (centered links)
  const contactLine2 = 'prashantchouhan771@gmail.com | linkedin.com/in/prashant-chouhan-o04 | https://github.com/Prashantchouhan09';
  const c2Width = fontRegular.widthOfTextAtSize(contactLine2, 9);
  page.drawText(contactLine2, {
    x: (width - c2Width) / 2,
    y,
    size: 9,
    font: fontRegular,
    color: muted,
  });
  y -= 20;

  function drawSectionHeader(title) {
    page.drawText(title.toUpperCase(), {
      x: 40,
      y,
      size: 11,
      font: fontBold,
      color: black,
    });
    y -= 5;
    page.drawLine({
      start: { x: 40, y },
      end: { x: width - 40, y },
      thickness: 0.8,
      color: lineGray,
    });
    y -= 14;
  }

  // 1. PROFESSIONAL EXPERIENCES
  drawSectionHeader('PROFESSIONAL EXPERIENCES');
  page.drawText('Junior Software Engineer at Xccelerance Technologies', {
    x: 40,
    y,
    size: 10,
    font: fontBold,
    color: black,
  });
  y -= 14;

  const expBullets = [
    'Backend (Flask), Open Source LLM Models, MCP(Models Context Protocal), AI Agent, Prompt Tuning',
    'REST API, Mysql, Github, Postman, Postgresql, Docker, AWS CLI, SQS, Lambda, S3 Bucket, ECR, EC2 Instance',
    'Azure Pipelines, Livekit, Openrouter, Python Package Index(Pypi)'
  ];

  for (const b of expBullets) {
    page.drawText('•', { x: 42, y, size: 9, font: fontRegular, color: black });
    page.drawText(b, {
      x: 54,
      y,
      size: 9,
      font: fontRegular,
      color: black,
      maxWidth: width - 95,
      lineHeight: 12,
    });
    y -= 14;
  }
  y -= 8;

  // 2. EDUCATION
  drawSectionHeader('EDUCATION');
  page.drawText('Chameli Devi Group of Institutions', { x: 40, y, size: 10, font: fontBold, color: black });
  page.drawText('Indore, Madhya Pradesh', { x: 400, y, size: 9.5, font: fontRegular, color: black });
  y -= 13;

  page.drawText('Degree - Bachelor of Technology', { x: 40, y, size: 9.5, font: fontRegular, color: black });
  page.drawText('September 2021 – June 2025', { x: 400, y, size: 9.5, font: fontRegular, color: black });
  y -= 13;

  page.drawText('Artificial Intelligence and Data Science', { x: 40, y, size: 9.5, font: fontRegular, color: black });
  y -= 13;

  page.drawText('CGPA: 7.12', { x: 40, y, size: 9.5, font: fontBold, color: black });
  y -= 20;

  // 3. PROJECTS
  drawSectionHeader('PROJECTS');

  // Project 1: Python Package Development
  page.drawText('Python Package Development', { x: 40, y, size: 10, font: fontBold, color: black });
  y -= 13;
  page.drawText('Designed a scalable Python package that interfaces with the DocuProx API to process documents efficiently through reusable template configurations.', {
    x: 40,
    y,
    size: 9,
    font: fontRegular,
    color: black,
    maxWidth: width - 80,
    lineHeight: 12,
  });
  y -= 24;

  // Project 2: Postgres(MCP)
  page.drawText('Postgres(MCP)', { x: 40, y, size: 10, font: fontBold, color: black });
  y -= 13;
  page.drawText('Developed a PostgreSQL MCP service to expose database schemas and queries through a standardized protocol for AI-assisted data access and automation.', {
    x: 40,
    y,
    size: 9,
    font: fontRegular,
    color: black,
    maxWidth: width - 80,
    lineHeight: 12,
  });
  y -= 24;

  // Project 3: DocuProx
  page.drawText('DocuProx – Document Processing Platform', { x: 40, y, size: 10, font: fontBold, color: black });
  y -= 13;
  const docuBullets = [
    'Developed backend services for DocuProx, a document processing application that extracts structured JSON data from documents using template-based workflows.',
    'Designed and implemented REST API endpoints to accept document requests and asynchronously push metadata to Amazon SQS and files (images/PDFs) to Amazon S3.',
    'Built an asynchronous worker system on AWS Lambda to consume messages from SQS, process documents/images, and generate structured JSON outputs.',
    'Deployed and monitored AWS Lambda-based services, ensuring efficient execution, reliability, and cost optimization.'
  ];

  for (const b of docuBullets) {
    page.drawText('•', { x: 42, y, size: 9, font: fontRegular, color: black });
    page.drawText(b, {
      x: 54,
      y,
      size: 9,
      font: fontRegular,
      color: black,
      maxWidth: width - 95,
      lineHeight: 12,
    });
    y -= 22;
  }
  y -= 2;

  // 4. TECHNICAL SKILL
  drawSectionHeader('TECHNICAL SKILL');
  const skills = [
    ['Language /Framework:', 'Python, Flask, HTML, CSS'],
    ['Technologies:', 'AI Agent, MCP(Models Context Protocol), REST API, Postman, Docker, AWS CLI, EC2 Instance, Lambda, SQS, Azure Pipelines, Machine Learning, Deep Learning'],
    ['Database:', 'MySQL, PostgreSQL'],
    ['Others:', 'GitHub, LiveKit, OpenRouter']
  ];

  for (const [title, desc] of skills) {
    page.drawText(title, { x: 40, y, size: 9, font: fontBold, color: black });
    page.drawText(desc, {
      x: 160,
      y,
      size: 9,
      font: fontRegular,
      color: black,
      maxWidth: width - 200,
      lineHeight: 11,
    });
    y -= title === 'Technologies:' ? 20 : 13;
  }
  y -= 10;

  // 5. Training, Hackathon & Certification
  page.drawLine({
    start: { x: 40, y },
    end: { x: width - 40, y },
    thickness: 0.8,
    color: lineGray,
  });
  y -= 13;

  page.drawText('Training and Workshop : ', { x: 40, y, size: 8.8, font: fontBold, color: black });
  page.drawText('DSA Training at CDGI , National Conference on intelligence System at CDGI', {
    x: 155,
    y,
    size: 8.8,
    font: fontRegular,
    color: black,
  });
  y -= 13;

  page.drawText('Hackathon : ', { x: 40, y, size: 8.8, font: fontBold, color: black });
  page.drawText('Participated in Hackwave 36 hours National Hackathon at CDGI', {
    x: 105,
    y,
    size: 8.8,
    font: fontRegular,
    color: black,
  });
  y -= 13;

  page.drawText('Certification : ', { x: 40, y, size: 8.8, font: fontBold, color: black });
  page.drawText('NPTEL ‘Python for Data Science’ (Elite+Silver) , AWS Academy Cloud Foundations', {
    x: 110,
    y,
    size: 8.8,
    font: fontRegular,
    color: black,
  });

  const pdfBytes = await pdfDoc.save();
  const outDir = path.resolve('public/resume');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outDir, 'prashant-chouhan-resume.pdf'), pdfBytes);

  const distDir = path.resolve('dist/resume');
  if (fs.existsSync(path.resolve('dist'))) {
    if (!fs.existsSync(distDir)) {
      fs.mkdirSync(distDir, { recursive: true });
    }
    fs.writeFileSync(path.join(distDir, 'prashant-chouhan-resume.pdf'), pdfBytes);
  }

  console.log('Resume PDF updated successfully matching authentic resume document!');
}

createResume().catch(console.error);
