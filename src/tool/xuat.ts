// Xuất tài liệu: Word (.docx), Markdown, HTML để in hoặc chép sang Google Docs.
import { parseMd, runs, type MdBlock } from './md';
import type { Info } from './xep';

export interface OutDoc { kind: string; info: Info; labels: { author: string; version: string; date: string }; parts: { h: string; body: string }[] }

const esc = (s: string) => s.replace(/[^\t\n\r\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/gu, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const facts = (d: OutDoc) => (['author', 'version', 'date'] as const).filter(k => d.info[k]).map(k => [d.labels[k], d.info[k]]);

export const toMd = (d: OutDoc) => [`# ${d.info.title || d.kind}`, facts(d).map(([k, v]) => `**${k}:** ${v}`).join('  \n'), ...d.parts.map((p, i) => `## ${i + 1}. ${p.h}\n\n${p.body}`)].filter(Boolean).join('\n\n') + '\n';

export function toHtml(d: OutDoc) {
  const inline = (s: string) => runs(s).map(r => (r.b ? `<b>${esc(r.t)}</b>` : r.c ? `<code>${esc(r.t)}</code>` : esc(r.t).replace(/\n/g, '<br>'))).join('');
  const block = (b: MdBlock) => {
    switch (b.k) {
      case 'h': return `<h3>${inline(b.t)}</h3>`;
      case 'p': return `<p>${inline(b.t)}</p>`;
      case 'ul': case 'ol': return `<${b.k}>${b.items.map(x => `<li>${inline(x)}</li>`).join('')}</${b.k}>`;
      case 'code': return `<pre>${esc(b.t)}</pre>`;
      case 'table': return `<table border="1" cellspacing="0" cellpadding="6">${b.rows.map((r, i) => `<tr>${r.map(c => (i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`)).join('')}</tr>`).join('')}</table>`;
    }
  };
  return `<p>${esc(d.kind)}</p><h1>${esc(d.info.title || d.kind)}</h1>${facts(d).length ? `<p>${facts(d).map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join('<br>')}</p>` : ''}${d.parts.map((p, i) => `<h2>${i + 1}. ${esc(p.h)}</h2>${parseMd(p.body).map(block).join('')}`).join('')}`;
}

const PRINT = '@page{size:A4;margin:22mm 20mm}body{font:11pt/1.55 Arial,sans-serif;color:#1a1a1a}h1{font-size:24pt;margin:0 0 8pt}h2{font-size:15pt;margin:18pt 0 6pt;border-bottom:1px solid #bbb;padding-bottom:3pt}h3{font-size:12pt;margin:12pt 0 4pt}h2,h3{break-after:avoid}table{border-collapse:collapse;width:100%;margin:6pt 0}th{background:#eee}td,th{border:1px solid #aaa;text-align:left;vertical-align:top}tr{break-inside:avoid}pre{background:#f4f4f4;padding:8pt;white-space:pre-wrap}';
export function print(d: OutDoc) {
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;width:0;height:0;border:0';
  f.srcdoc = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>${esc(d.info.title || d.kind)}</title><style>${PRINT}</style>${toHtml(d)}</html>`;
  f.onload = () => { f.contentWindow?.focus(); f.contentWindow?.print(); setTimeout(() => f.remove(), 60000); };
  document.body.append(f);
}

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
const HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';

export async function toDocx(d: OutDoc): Promise<Blob> {
  const { zipSync, strToU8 } = await import('fflate');
  let lists = 1;                                                                          // num 1 là gạch đầu dòng, mỗi danh sách số một num riêng để đếm lại từ 1
  const r = (s: string, extra = '') => runs(s).map(x => `<w:r><w:rPr>${x.c ? '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/>' : ''}${x.b || extra ? '<w:b/>' : ''}</w:rPr>${x.t.split('\n').map(t => `<w:t xml:space="preserve">${esc(t)}</w:t>`).join('<w:br/>')}</w:r>`).join('');
  const p = (s: string, style = '', ppr = '') => `<w:p><w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ''}${ppr}</w:pPr>${r(s)}</w:p>`;
  const block = (b: MdBlock): string => {
    switch (b.k) {
      case 'h': return p(b.t, 'Heading2');
      case 'p': return p(b.t);
      case 'code': return b.t.split('\n').map(l => p(l.replace(/[*`]/g, '$&\u200b'), 'Code')).join('');
      case 'ul': return b.items.map(x => p(x, 'ListParagraph', '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>')).join('');
      case 'ol': { const id = ++lists; return b.items.map(x => p(x, 'ListParagraph', `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${id}"/></w:numPr>`)).join(''); }
      case 'table': {
        const n = Math.max(...b.rows.map(x => x.length)), w = Math.floor(9638 / n);
        return `<w:tbl><w:tblPr><w:tblStyle w:val="Grid"/><w:tblW w:w="${w * n}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${`<w:gridCol w:w="${w}"/>`.repeat(n)}</w:tblGrid>${b.rows.map((row, i) => `<w:tr><w:trPr><w:cantSplit/>${i ? '' : '<w:tblHeader/>'}</w:trPr>${Array.from({ length: n }, (_, j) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${i ? '' : '<w:shd w:val="clear" w:color="auto" w:fill="E6E0F5"/>'}</w:tcPr><w:p><w:pPr><w:spacing w:before="40" w:after="40"/></w:pPr>${r(row[j] ?? '', i ? '' : 'b')}</w:p></w:tc>`).join('')}</w:tr>`).join('')}</w:tbl><w:p/>`;
      }
    }
  };
  const body = p(d.kind, 'Subtitle') + p(d.info.title || d.kind, 'Title') + facts(d).map(([k, v]) => p(`**${k}:** ${v}`)).join('') + d.parts.map((x, i) => p(`${i + 1}. ${x.h}`, 'Heading1') + parseMd(x.body).map(block).join('')).join('');
  const style = (id: string, name: string, ppr: string, rpr: string) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${ppr}</w:pPr><w:rPr>${rpr}</w:rPr></w:style>`;
  const files: Record<string, string> = {
    '[Content_Types].xml': `${HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>${['styles', 'numbering', 'footer'].map(x => `<Override PartName="/word/${x}.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${x}+xml"/>`).join('')}</Types>`,
    '_rels/.rels': `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="word/document.xml"/></Relationships>`,
    'word/_rels/document.xml.rels': `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${['styles', 'numbering', 'footer'].map((x, i) => `<Relationship Id="rId${i + 1}" Type="${REL}/${x}" Target="${x}.xml"/>`).join('')}</Relationships>`,
    'word/document.xml': `${HEAD}<w:document ${W}><w:body>${body}<w:sectPr><w:footerReference w:type="default" r:id="rId3"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`,
    'word/footer.xml': `${HEAD}<w:ftr ${W}><w:p><w:pPr><w:jc w:val="right"/></w:pPr><w:r><w:t xml:space="preserve">${esc(d.info.title || d.kind)} · </w:t></w:r><w:fldSimple w:instr="PAGE"><w:r><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>`,
    'word/styles.xml': `${HEAD}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="vi-VN"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${style('Title', 'Title', '<w:spacing w:after="160" w:line="240" w:lineRule="auto"/>', '<w:b/><w:sz w:val="48"/>')}${style('Subtitle', 'Subtitle', '<w:spacing w:after="40"/>', '<w:color w:val="5645D4"/>')}${style('Heading1', 'heading 1', '<w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/>', '<w:b/><w:sz w:val="30"/>')}${style('Heading2', 'heading 2', '<w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="1"/>', '<w:b/><w:sz w:val="24"/>')}${style('ListParagraph', 'List Paragraph', '<w:spacing w:after="60"/>', '')}${style('Code', 'Code', '<w:shd w:val="clear" w:color="auto" w:fill="F4F4F4"/><w:spacing w:after="0" w:line="260" w:lineRule="auto"/>', '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/><w:sz w:val="19"/>')}<w:style w:type="table" w:styleId="Grid"><w:name w:val="Table Grid"/><w:tblPr><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(x => `<w:${x} w:val="single" w:sz="4" w:space="0" w:color="BFBFBF"/>`).join('')}</w:tblBorders><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>`,
    'word/numbering.xml': '',
  };
  const abs = (id: number, fmt: string, text: string) => `<w:abstractNum w:abstractNumId="${id}"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="340"/></w:pPr></w:lvl></w:abstractNum>`;
  files['word/numbering.xml'] = `${HEAD}<w:numbering ${W}>${abs(0, 'bullet', '•')}${abs(1, 'decimal', '%1.')}<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>${Array.from({ length: lists - 1 }, (_, i) => `<w:num w:numId="${i + 2}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('')}</w:numbering>`;
  const zip = zipSync(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)])));
  return new Blob([zip as Uint8Array<ArrayBuffer>], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

export function save(blob: Blob, name: string) {
  const a = document.createElement('a'), url = URL.createObjectURL(blob);
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
