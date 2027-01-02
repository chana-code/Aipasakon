/**
 * What people come to /skills to get done. The page is grouped by these, not by kind of software:
 * a visitor wants a video or a quotation, and does not know or care that the tool is an MCP server.
 *
 * To add a tool: put it in every group it really helps, with a line saying what the reader gets
 * for that job. Start with one that is easy to add and works as its page says. After it, tools added
 * in the Claude app come before ones that need installing.
 */
export type GoalKey =
  | 'image' | 'video' | 'web' | 'slides' | 'docs' | 'excel'
  | 'accounting' | 'marketing' | 'digest' | 'study' | 'auto' | 'power';

/** A slug in content/skills.json or lib/content/thai-skills.ts, and what it gives for this job. */
export type GoalPick = { slug: string; gives: string };

export type Goal = {
  key: GoalKey;
  /** The job, as the reader would say it. */
  label: string;
  /** Small print on the tile. */
  tag?: string;
  /** What they end up holding. */
  result: string;
  /** Everyday words that should find this group in the search box. */
  words: string;
  /** Said when the list alone would send the reader the wrong way. */
  note?: string;
  /** Slugs in content/guides and content/use-cases. */
  guides: string[];
  jobs: string[];
  /** The first one is where to start. */
  picks: GoalPick[];
};

export const GOALS: Goal[] = [
  {
    key: 'image', label: 'ทำรูปและโปสเตอร์',
    result: 'ใบปลิว โพสต์ และรูปสินค้า',
    words: 'รูป ภาพ โปสเตอร์ ใบปลิว แบนเนอร์ โลโก้ แต่งรูป ย่อรูป กราฟิก ออกแบบ',
    note: 'ถ้าอยากสร้างรูปใหม่จากข้อความ เริ่มที่คู่มือสร้างภาพด้วย AI จะตรงกว่า',
    guides: ['ai-image', 'claude-design'], jobs: ['slides'],
    picks: [
      { slug: 'canva-skills', gives: 'ได้ใบปลิวและโพสต์ใน Canva ที่เปิดแก้ต่อเองได้' },
      { slug: 'adobe-creativity', gives: 'แต่งแสง ครอป และลบพื้นหลังรูปที่ถ่ายไว้ ทำทีละหลายรูปได้' },
      { slug: 'banana-claude', gives: 'สร้างรูปใหม่จากข้อความหรือแก้รูปเดิม บอกราคาก่อนทำทุกครั้ง' },
      { slug: 'cli-anything', gives: 'สั่งโปรแกรมอย่าง GIMP ให้แต่งหรือย่อรูปทีละหลายร้อยไฟล์' },
    ],
  },
  {
    key: 'video', label: 'ทำวิดีโอ',
    result: 'คลิปสั้น การ์ตูน แผนที่ คลิปขายของ ซับไตเติล และกราฟิกเคลื่อนไหว',
    words: 'วีดีโอ คลิป ซับ ตัดต่อ พากย์ reels tiktok youtube',
    note: 'ถ้าอยากได้คลิปภาพเหมือนจริงจากข้อความหรือรูปนิ่ง เริ่มที่คู่มือ AI สร้างวิดีโอจะตรงกว่า',
    guides: ['ai-video', 'ai-voice'], jobs: ['marketing'],
    picks: [
      { slug: 'hyperframes', gives: 'พิมพ์บอกแล้วได้คลิปกราฟิกเคลื่อนไหวพร้อมเพลง โหลดเป็น MP4 ได้' },
      { slug: 'remotion-skills', gives: 'ได้วิดีโอที่มีตัวหนังสือเคลื่อนไหวและซับ แก้ข้อความแล้วทำซ้ำได้หลายแบบ' },
      { slug: 'youtube-clipper', gives: 'ตัดคลิป YouTube ที่มีซับอังกฤษเป็นคลิปสั้น พร้อมซับสองภาษาและแคปชัน' },
      // One tool per kind of clip. The kinds, pictures and computers are in clip-starters.ts.
      { slug: 'in-this-town-thai', gives: 'เมืองสมมติที่มีกฎประหลาด เล่าด้วยตัวบล็อก พร้อมซับไทย' },
      { slug: 'stick-figure-skill', gives: 'ตอบคำถามหนึ่งข้อในคลิปราว 40 วินาที พร้อมเสียงไทย' },
      { slug: 'collage-skill', gives: 'ภาพเก่ากับกระดาษฉีก โผล่มาตรงคำที่พูดถึง' },
      { slug: 'true-story-video', gives: 'เล่าจากบันทึกและภาพจริง พร้อมที่มาให้ตรวจ' },
      { slug: 'ecommerce-video-skills', gives: 'รูปสินค้ากับราคา กลายเป็นคลิปโปรโมชันสั้น' },
      { slug: 'video-editing-skill', gives: 'ตัดช่วงเงียบกับเทกที่พูดผิด ให้ดูรายการตัดก่อน' },
      { slug: 'mapcast', gives: 'พุ่งจากลูกโลกลงประเทศในเรื่อง หรือระบายสีตามตัวเลข' },
      { slug: 'motion-educator', gives: 'แยกชิ้นส่วนให้เห็นว่าของรอบตัวทำงานยังไง' },
      { slug: 'stickman-explainer', gives: 'การ์ตูนตัวเส้นเล่าเรื่องเงิน คู่กับเอกสารจริง' },
      { slug: 'motion-skills', gives: 'กราฟขยับ ตัวเลขใหญ่ และแถบชื่อวางทับคลิป' },
      { slug: 'cursorcam', gives: 'AI กดเว็บให้ดู แล้วซูมตามทุกคลิก' },
      { slug: 'huashu-art-motion', gives: 'เลือกได้ 36 สไตล์ ตั้งแต่ภาพผนังถ้ำถึงพิกเซล' },
    ],
  },
  {
    key: 'web', label: 'ทำเว็บและแอป',
    result: 'หน้าเว็บร้าน ระบบเล็ก ๆ และแอปที่ใช้งานได้',
    words: 'เว็บไซต์ แอพ โปรแกรม โค้ด เขียนโปรแกรม landing page vibe coding',
    guides: ['vibe-coding', 'claude-code'], jobs: ['web-app'],
    picks: [
      { slug: 'frontend-design', gives: 'ได้หน้าเว็บที่ออกแบบจากเนื้อหาของคุณ ไม่หน้าตาซ้ำกับเว็บ AI ทั่วไป' },
      { slug: 'mattpocock-skills', gives: 'ให้ AI ซักแผนของคุณจนชัด แล้วแตกงานเป็นชิ้นเล็กที่ตรวจได้' },
      { slug: 'ui-ux-pro-max', gives: 'แนะนำชุดสี ฟอนต์ และสิ่งที่ควรเลี่ยงตามประเภทธุรกิจ' },
      { slug: 'impeccable', gives: 'ขัดเกลาหน้าเว็บที่ทำไว้แล้วให้ดูเหมือนมืออาชีพออกแบบ' },
      { slug: 'superpowers', gives: 'ให้ AI วางแผนและทดสอบเป็นขั้น แทนที่จะรีบเขียนโค้ด' },
      { slug: 'gstack', gives: 'มีทีม AI ช่วยค้านไอเดีย วางแผน ตรวจโค้ด และทดสอบเว็บ' },
      { slug: 'get-shit-done', gives: 'พาไอเดียไปทีละขั้นจนเป็นของที่ใช้งานได้' },
      { slug: 'context7', gives: 'ให้ AI อ่านคู่มือรุ่นล่าสุดของเครื่องมือที่ใช้ก่อนเขียนโค้ด' },
      { slug: 'github-mcp', gives: 'ให้ AI จัดการโค้ดและงานค้างใน GitHub ของคุณ' },
      { slug: 'repomix', gives: 'รวมทั้งโปรเจกต์เป็นไฟล์เดียวให้ AI อ่าน' },
    ],
  },
  {
    key: 'slides', label: 'ทำสไลด์',
    result: 'สไลด์เสนองาน สอน หรือขายของ ที่แก้ต่อได้',
    words: 'สไลด พรีเซนต์ พรีเซนเทชัน นำเสนอ powerpoint pptx presentation',
    guides: ['ai-slides'], jobs: ['slides'],
    picks: [
      { slug: 'anthropic-skills', gives: 'ได้ไฟล์ PowerPoint ที่เปิดแก้ต่อได้ มีใน Claude อยู่แล้ว' },
      { slug: 'frontend-slides', gives: 'ได้สไลด์เป็นหน้าเว็บไฟล์เดียว มีตัวอย่างสามแบบให้เลือกก่อน' },
      { slug: 'notebooklm', gives: 'เปลี่ยนเอกสารทั้งกองเป็นสไลด์ แล้วโหลดเป็น PowerPoint หรือ PDF' },
    ],
  },
  {
    key: 'docs', label: 'เขียนและทำเอกสาร',
    result: 'รายงาน จดหมาย สัญญา และใบเสนอราคาเป็นไฟล์ Word หรือ PDF',
    words: 'word pdf รายงาน จดหมาย อีเมล สัญญา กฎหมาย หนังสือราชการ บทความ เขียน',
    guides: ['prompt'], jobs: ['documents', 'legal'],
    picks: [
      { slug: 'anthropic-skills', gives: 'ได้ไฟล์ Word และ PDF ที่จัดหัวข้อ สารบัญ และตารางให้ มีใน Claude อยู่แล้ว' },
      { slug: 'thai-writing', gives: 'เกลาข้อความไทยที่ AI เขียนให้อ่านเหมือนคนเขียน' },
      { slug: 'thai-official-letter', gives: 'ร่างหนังสือภายนอกและบันทึกข้อความตามโครงของระเบียบงานสารบรรณ' },
      { slug: 'thai-quotation', gives: 'ได้ใบเสนอราคาเป็นไฟล์ Word หรือ Excel จากแชตลูกค้า' },
      { slug: 'thai-one-page-brief', gives: 'เขียนสรุปหน้าเดียวให้หัวหน้าตัดสินใจ มีทางเลือกและความเสี่ยง' },
      { slug: 'thai-meeting-minutes', gives: 'เขียนรายงานการประชุมจากโน้ตที่จดไว้' },
      { slug: 'claude-for-legal', gives: 'อ่านสัญญา คัดกรอง NDA และร่างให้ทนายตรวจต่อ อิงกฎหมายสหรัฐฯ' },
      { slug: 'humanizer', gives: 'เกลาข้อความอังกฤษที่ AI เขียน ไม่ได้ทำมาสำหรับภาษาไทย' },
    ],
  },
  {
    key: 'excel', label: 'ทำ Excel และกราฟ',
    result: 'ไฟล์ Excel ที่มีสูตร ตารางที่ล้างแล้ว และกราฟ',
    words: 'เอ็กเซล ตาราง สูตร กราฟ ข้อมูล สถิติ วิเคราะห์ dashboard csv sheet xlsx',
    guides: [], jobs: ['excel'],
    picks: [
      { slug: 'anthropic-skills', gives: 'ได้ไฟล์ Excel ที่ใส่สูตร ทำกราฟ และล้างข้อมูลที่เละให้ มีใน Claude อยู่แล้ว' },
      { slug: 'knowledge-work-plugins', gives: 'ถามข้อมูลเป็นภาษาคน แล้วได้ตัวเลขหรือรายงานวิเคราะห์' },
      { slug: 'financial-services', gives: 'ตรวจไฟล์ Excel หาสูตรพังและตัวเลขที่พิมพ์ทับสูตร' },
      { slug: 'scientific-skills', gives: 'เลือกสถิติให้ข้อมูลแบบสอบถาม และทำกราฟสำหรับงานวิจัย' },
    ],
  },
  {
    key: 'accounting', label: 'ทำบัญชีและการเงิน',
    result: 'ยอดที่กระทบแล้ว ใบเสนอราคา และร่างงบให้ผู้ทำบัญชีตรวจ',
    words: 'ภาษี vat ใบเสนอราคา งบ เงิน ต้นทุน กำไร',
    note: 'ปลั๊กอินของ Anthropic ในหมวดนี้อิงระบบสหรัฐฯ ต้องบอกเองว่าใช้แบบไทย และให้ผู้ทำบัญชีตรวจก่อนใช้จริง',
    guides: [], jobs: ['accounting', 'shop'],
    picks: [
      { slug: 'knowledge-work-plugins', gives: 'เทียบรายการธนาคารกับสมุดบัญชี แล้วไล่ว่ายอดต่างกันตรงไหน' },
      { slug: 'thai-quotation', gives: 'ทำใบเสนอราคาไทย คิดส่วนลดกับ VAT ให้' },
      { slug: 'claude-small-business', gives: 'สรุปเงินสด ยอดขาย และเรื่องที่ต้องรีบทำของร้านในหน้าเดียว' },
      { slug: 'financial-services', gives: 'สร้างโมเดลงบการเงินและประเมินมูลค่าบริษัทใน Excel' },
    ],
  },
  {
    key: 'marketing', label: 'ทำการตลาดและขายของ',
    result: 'โพสต์ คำขาย โฆษณา และคำตอบลูกค้า',
    words: 'โพสต์ แคปชั่น แคปชัน คอนเทนต์ โฆษณา ยิงแอด seo ร้านค้า ลูกค้า แชต เพจ facebook line shopee lazada',
    guides: ['ai-image', 'ai-video'], jobs: ['marketing', 'sales', 'shop'],
    picks: [
      { slug: 'knowledge-work-plugins', gives: 'ร่างโพสต์กับอีเมล และเตรียมข้อมูลก่อนโทรหาลูกค้า' },
      { slug: 'marketing-skills', gives: 'ได้คำขาย แผนคอนเทนต์ และโฆษณา โดยให้ Claude จดก่อนว่าคุณขายอะไรให้ใคร' },
      { slug: 'thai-customer-reply', gives: 'ร่างคำตอบ LINE, Facebook และรีวิว โดยไม่แต่งราคาหรือรับปากแทนร้าน' },
      { slug: 'canva-skills', gives: 'ทำโฆษณาจากรูปสินค้าจริง แล้วแปลงเป็นหลายขนาด' },
      { slug: 'claude-small-business', gives: 'รวมรีวิวลูกค้าเป็นหัวข้อ และร่างคำตอบให้ทีละรีวิว' },
      { slug: 'pm-skills', gives: 'วิเคราะห์คู่แข่งและวางแผนเปิดตัวสินค้า' },
      { slug: 'claude-seo', gives: 'ตรวจ SEO ทั้งเว็บ แล้วเรียงรายการแก้ตามความสำคัญ' },
    ],
  },
  {
    key: 'digest', label: 'สรุป แปล ถอดเสียง',
    result: 'เรื่องยาวที่สั้นลง สรุปประชุม และซับสองภาษา',
    words: 'ย่อ แปลภาษา ภาษาอังกฤษ ประชุม พอดแคสต์ podcast ocr อ่านไฟล์',
    note: 'ถ้างานคือแปลเอกสารหรือถอดเสียงภาษาไทยอย่างเดียว เริ่มที่คู่มือสองหน้านี้จะตรงกว่า',
    guides: ['ai-translate', 'ai-transcribe'], jobs: ['documents'],
    picks: [
      { slug: 'thai-one-page-brief', gives: 'ย่อเอกสารยาวเหลือหนึ่งหน้า มีเลขหน้าให้ตรวจย้อน' },
      { slug: 'thai-meeting-minutes', gives: 'เปลี่ยนบทถอดเสียงเป็นสรุปที่แยกมติ งาน และผู้รับผิดชอบ' },
      { slug: 'deepl', gives: 'แปลไฟล์ Word, PDF หรือ PowerPoint เป็นไทย แล้วได้ไฟล์กลับมา' },
      { slug: 'markitdown', gives: 'แปลง PDF, Word และ Excel เป็นข้อความที่ AI อ่านรู้เรื่อง ถอดเสียงได้เมื่อลงส่วนเสริม' },
      { slug: 'notebooklm', gives: 'ย่อเอกสารหรือคลิปหลายชิ้นเป็นพอดแคสต์หรือวิดีโอสรุป' },
      { slug: 'youtube-clipper', gives: 'แปลซับอังกฤษของคลิป YouTube เป็นซับสองภาษา' },
      { slug: 'fabric', gives: 'มีคำสั่งสำเร็จรูปไว้ย่อ สรุป และดึงประเด็นจากข้อความยาว' },
    ],
  },
  {
    key: 'study', label: 'เรียน สอน ทำวิจัย',
    result: 'งานวิจัยที่ตรวจที่มาได้ ควิซ และโน้ตที่เป็นระเบียบ',
    words: 'ครู นักเรียน นักศึกษา ข้อสอบ การบ้าน ติว วิทยานิพนธ์ thesis อ้างอิง หาข้อมูล จดโน้ต',
    guides: ['notebooklm'], jobs: ['education'],
    picks: [
      { slug: 'scientific-skills', gives: 'หางานวิจัยพร้อม DOI และตรวจว่ารายการอ้างอิงมีอยู่จริง' },
      { slug: 'obsidian-skills', gives: 'สร้างโน้ตและแผนผังความคิดที่เปิดใน Obsidian ได้' },
      { slug: 'firecrawl-mcp', gives: 'ค้นเว็บและอ่านหน้าเว็บสด ๆ มาใช้เป็นข้อมูล' },
      { slug: 'notebooklm', gives: 'สร้างควิซ แฟลชการ์ด และพอดแคสต์จากเอกสารที่ใช้เรียน' },
      { slug: 'crawl4ai', gives: 'เก็บเนื้อหาจากเว็บเป็นข้อความสะอาดให้ AI อ่านต่อ' },
    ],
  },
  {
    key: 'auto', label: 'ให้ AI ทำงานแทน',
    result: 'งานซ้ำ ๆ ที่ AI กดเว็บ กรอกฟอร์ม และส่งต่อข้อมูลให้',
    words: 'อัตโนมัติ ออโต้ automation workflow agent เอเจนต์ บอต ฟอร์ม เบราว์เซอร์',
    guides: ['ai-agent', 'n8n', 'claude-in-chrome'], jobs: ['automation'],
    picks: [
      { slug: 'n8n-skills', gives: 'ให้ Claude ต่อขั้นตอนใน n8n ให้แอปหลายตัวทำงานต่อกันเอง' },
      { slug: 'notion-mcp', gives: 'ให้ AI ค้น อ่าน และเขียนหน้าใน Notion ของคุณ' },
      { slug: 'browser-use', gives: 'ให้ AI เปิดเว็บ คลิก และกรอกฟอร์มแทนคุณ' },
      { slug: 'playwright-mcp', gives: 'ให้ AI อ่านหน้าเว็บ แล้วกดและพิมพ์ทีละขั้น' },
      { slug: 'playwright-cli', gives: 'ให้ AI ขับเบราว์เซอร์จริง กรอกฟอร์ม และถ่ายภาพหน้าจอ โดยคุณล็อกอินเอง' },
      { slug: 'mcp-chrome', gives: 'สั่งงาน Chrome ที่คุณล็อกอินไว้แล้ว (หยุดอัปเดตตั้งแต่มกราคม 2026)' },
      { slug: 'paperclip', gives: 'ตั้ง AI หลายตัวทำงานเป็นทีม มีหน้าที่และงบของแต่ละตัว' },
      { slug: 'printing-press', gives: 'เปลี่ยนเว็บหรือบริการที่ใช้ประจำเป็นเครื่องมือที่ AI สั่งงานได้' },
    ],
  },
  {
    key: 'power', label: 'ปรับแต่ง AI', tag: 'สายเทคนิค',
    result: 'สำหรับคนใช้ AI คล่องแล้ว: ทำ Skill เอง ให้ AI จำงานได้ และเลือกของเสริมจากคลัง',
    words: 'skill plugin ปลั๊กอิน mcp cli prompt token ความจำ claude code codex terminal github',
    guides: ['claude-skill', 'mcp', 'claude-code'], jobs: [],
    picks: [
      { slug: 'skill-creator', gives: 'เปลี่ยนงานที่สั่งซ้ำบ่อย ๆ เป็น Skill ของคุณเอง' },
      { slug: 'claude-plugins', gives: 'เลือกปลั๊กอินทางการของ Claude แล้วกดเพิ่มในแอป' },
      { slug: 'caveman', gives: 'ให้ AI ตอบสั้น เข้าเรื่องทันที' },
      { slug: 'prompts-chat', gives: 'คลัง prompt ให้ก๊อปไปวางได้ทันที' },
      { slug: 'claude-code-best-practice', gives: 'คู่มือรวมวิธีใช้ Claude Code' },
      { slug: 'awesome-claude-code', gives: 'รายชื่อของเสริมสำหรับ Claude Code ที่มีคนคัดไว้' },
      { slug: 'awesome-mcp', gives: 'สารบัญ MCP server หลายพันตัว' },
      { slug: 'claude-mem', gives: 'ให้ Claude Code จำงานข้ามวันได้เอง' },
      { slug: 'planning-with-files', gives: 'ให้ AI จดแผนลงไฟล์ งานยาวจึงทำต่อได้' },
      { slug: 'vercel-skills', gives: 'ค้นหาและติดตั้ง Skill จาก GitHub ด้วยคำสั่งเดียว' },
      { slug: 'claude-code-templates', gives: 'หยิบ agent คำสั่ง และ MCP สำเร็จรูปมาติดตั้ง' },
      { slug: 'superclaude', gives: 'เพิ่มคำสั่งและโหมดทำงานให้ Claude Code' },
      { slug: 'wshobson-agents', gives: 'คลังผู้เชี่ยวชาญเฉพาะทางให้ Claude Code เรียกใช้' },
      { slug: 'mcp-servers', gives: 'ชุดตัวอย่างทางการ ให้ AI อ่านไฟล์ เปิดเว็บ หรือจำเรื่องราว' },
      { slug: 'llm-cli', gives: 'คุยกับ AI หลายยี่ห้อจาก terminal และเก็บประวัติไว้ค้น' },
    ],
  },
];

/** How a tool gets in, from the install steps on its own page. */
export const ACCESS_META = {
  app: { label: 'เพิ่มในแอป Claude ได้' },
  install: { label: 'ต้องติดตั้งเพิ่ม' },
  open: { label: 'เปิดใช้ได้เลย' },
} as const;
export type Access = keyof typeof ACCESS_META;

const IN_APP = new Set([
  'adobe-creativity', 'anthropic-skills', 'canva-skills', 'caveman', 'claude-for-legal', 'claude-plugins', 'claude-small-business',
  'cursorcam', 'deepl', 'financial-services', 'firecrawl-mcp', 'frontend-design', 'humanizer', 'hyperframes', 'knowledge-work-plugins', 'marketing-skills',
  'mattpocock-skills', 'n8n-skills', 'notion-mcp', 'obsidian-skills', 'pm-skills', 'scientific-skills', 'skill-creator',
  'stick-figure-skill',
]);
/** Lists, prompts to copy, or a website. Nothing to install. */
const TO_OPEN = new Set(['awesome-claude-code', 'awesome-mcp', 'claude-code-best-practice', 'fabric', 'prompts-chat', 'repomix']);

export function accessOf(slug: string): Access {
  if (slug.startsWith('thai-') || IN_APP.has(slug)) return 'app';
  return TO_OPEN.has(slug) ? 'open' : 'install';
}

export const goalHref = (goal: Goal) => `/skills#${goal.key}`;

export const goalsFor = (slug: string) => GOALS.filter(g => g.picks.some(p => p.slug === slug));

/** Catalog tools from the same groups. Starts after this one, so every tool is linked from several others. */
export function similarSkills(slug: string, limit: number): string[] {
  const near = goalsFor(slug).flatMap(g => {
    const at = g.picks.findIndex(p => p.slug === slug);
    return [...g.picks.slice(at + 1), ...g.picks.slice(0, at)].map(p => p.slug);
  });
  return [...new Set(near)].filter(s => s !== slug && !s.startsWith('thai-')).slice(0, limit);
}

/** Words that say "help me make" and nothing about what. "ai ทำคลิป" is a search for คลิป. */
const FILLER = new Set(['ai', 'เอไอ', 'skill', 'skills', 'สกิล', 'claude']);
const VERBS = /^(?:อยาก|ช่วย|ให้|ทำ|สร้าง|ใช้)+/;

/** Every word the visitor typed must be found, with or without its leading verb. */
export function matchesQuery(text: string, query: string): boolean {
  const hay = text.toLowerCase();
  const typed = query.toLowerCase().split(/\s+/).filter(Boolean);
  const words = typed.filter(w => !FILLER.has(w));
  return (words.length > 0 ? words : typed).every(w => hay.includes(w) || (w.replace(VERBS, '') !== '' && hay.includes(w.replace(VERBS, ''))));
}
