/**
 * Search-facing titles and one-line definitions for lessons, keyed by "level/slug".
 *
 * Lesson files are converted from Ong's own manuscript (scripts/convert-chapter.ts), so
 * edits made inside them would be lost on the next conversion. This file is laid on top
 * when a lesson is loaded. `answer` is only for lessons that explain a word people look up.
 */
export type ChapterOverlay = { title: string; answer?: string; description?: string };

export const CHAPTER_OVERLAYS: Record<string, ChapterOverlay> = {
  'what-is-ai/what-it-really-is': { title: 'AI ทำงานยังไง เบื้องหลังคือเลขคูณกับความน่าจะเป็น' },
  'what-is-ai/how-it-trains': { title: 'AI ถูกเทรนยังไง ทำไมแค่เดาคำถัดไปถึงดูฉลาด' },
  'what-is-ai/llm-mechanics': { title: 'LLM ทำงานยังไง ทำไมแต่ละโมเดลเก่งไม่เท่ากัน' },
  'what-is-ai/the-zoo': { title: 'AI มีแบบไหนบ้าง นอกจากแชตบอตอย่าง ChatGPT' },
  'what-is-ai/history': { title: 'ประวัติ AI 70 ปี จากห้องวิจัยสู่ ChatGPT และปี 2026' },
  'what-is-ai/hard-limits': { title: 'ข้อจำกัดของ AI สิ่งที่มันทำไม่ได้จริง ๆ และเหตุผล' },

  'products/the-model': {
    title: 'โมเดล AI คืออะไร ไฟล์ที่หยุดเรียนรู้ตั้งแต่เทรนเสร็จ',
    answer: 'โมเดล AI คือไฟล์ขนาดใหญ่ที่เก็บผลจากการเทรน ทำหน้าที่รับข้อความเข้าไปแล้วเดาว่าคำถัดไปควรเป็นอะไร หลังเทรนเสร็จไฟล์นี้ไม่เปลี่ยนอีก มันจึงไม่ได้เรียนรู้เพิ่มจากการคุยกับคุณ ChatGPT และ Claude คือแอปที่เรียกใช้โมเดล ไม่ใช่ตัวโมเดลเอง',
  },
  'products/the-harness': {
    title: 'Harness คืออะไร ส่วนที่ทำให้ AI ลงมือทำงานได้',
    answer: 'Harness คือโปรแกรมที่ห่อโมเดล AI ไว้อีกชั้น ทำหน้าที่ส่งข้อความเข้าโมเดล จำบทสนทนา และเรียกเครื่องมือแทนมัน เช่น ค้นเว็บ อ่านไฟล์ หรือรันคำสั่ง โมเดลตัวเดียวกันอยู่ใน harness คนละตัวจึงทำงานได้ไม่เท่ากัน',
  },
  'products/press-enter': { title: 'กด Enter แล้วเกิดอะไรขึ้นบ้างใน ChatGPT และ Claude' },
  'products/api-vs-app': { title: 'API กับแอป AI ต่างกันยังไง ทำไมคำตอบไม่เหมือนกัน' },
  'products/surfaces': { title: 'AI ตัวเดียวกันบนเว็บ มือถือ และ terminal ต่างกันยังไง' },
  'products/product-comparison': { title: 'เทียบ Claude, Claude Code และ Codex จากกลไกข้างใน' },

  'pro-usage/memory-context': {
    title: 'Context window คืออะไร ทำไมแชตยาวแล้ว AI เริ่มหลุด',
    answer: 'Context window คือปริมาณข้อความสูงสุดที่ AI มองเห็นได้ในครั้งเดียว นับรวมทั้งคำถาม คำตอบเก่า ไฟล์แนบ และคำสั่งระบบ มีหน่วยเป็น token เมื่อแชตยาวจนใกล้เต็ม AI จะเริ่มลืมช่วงต้นหรือตอบพลาดมากขึ้น วิธีแก้ที่ง่ายที่สุดคือสรุปสิ่งสำคัญแล้วเริ่มแชตใหม่',
  },
  'pro-usage/connectors': {
    title: 'Connector คืออะไร ต่อ AI กับแอปด้วย MCP, CLI, API',
    answer: 'Connector คือตัวเชื่อมที่ให้ AI เข้าไปอ่านหรือทำงานในแอปอื่นแทนคุณ เช่น Gmail, Google Drive หรือ Notion เบื้องหลังมักใช้หนึ่งในสามทาง คือ MCP, CLI หรือ API คนทั่วไปเริ่มจาก connector สำเร็จรูปในแอปก็พอ ไม่ต้องเขียนโค้ด',
  },
  'pro-usage/skills-commands-hooks': { title: 'Skill, command, hook และ plugin ของ Claude ต่างกันยังไง' },
  'pro-usage/talking-to-ai': { title: 'วิธีสั่งงาน AI ให้ได้งานที่ใช้ได้จริง' },
  'pro-usage/token-optimization': { title: 'วิธีประหยัด token ใช้ AI ให้คุ้มขึ้นโดยงานไม่แย่ลง' },
  'pro-usage/judgment-safety': { title: 'ใช้ AI ให้ปลอดภัย เมื่อไหร่ควรเชื่อ เมื่อไหร่ต้องตรวจ' },
  'pro-usage/builder-track': { title: 'ศัพท์สายเทคที่คนใช้ AI สร้างของต้องรู้' },

  'in-practice/onramp': { title: 'วิธีติดตั้ง Claude Code ครั้งแรก สำหรับคนไม่เคยใช้ terminal' },
  'in-practice/reading-docs': { title: 'วิธีอ่าน docs ของ Claude ให้รู้เรื่อง ทั้งที่ไม่ใช่โปรแกรมเมอร์' },
  'in-practice/troubleshooting': { title: 'Claude Code มีปัญหา รวมอาการที่เจอบ่อยและวิธีแก้' },
  'in-practice/build-once': { title: 'ใช้ AI สร้างระบบครั้งเดียว แล้วไม่ต้องเปิดทิ้งไว้' },

  'vibe-coding/the-reframe': { title: 'ทำไมแอปที่ AI สร้างใช้ได้ตอนแรก แล้วพังตอนแก้' },
  'vibe-coding/build-loop': { title: 'Vibe coding ทำยังไง ลูปห้าขั้นที่คุณทำงานกับ AI' },
  'vibe-coding/anatomy': {
    title: 'เว็บแอปมีอะไรบ้าง Frontend, Backend, Database คืออะไร',
    answer: 'เว็บแอปประกอบด้วยห้าส่วนหลัก Frontend คือหน้าจอที่ผู้ใช้เห็นและกด Backend คือส่วนที่คิดและตัดสินใจหลังบ้าน Database คือที่เก็บข้อมูล ระบบล็อกอินคอยเช็กว่าใครเป็นใคร และ Hosting คือที่ฝากเว็บให้คนอื่นเปิดได้',
  },
  'vibe-coding/project-files-repo': {
    title: 'Repo คืออะไร ไฟล์กับโปรเจกต์ที่ AI สร้างอยู่ตรงไหน',
    answer: 'Repo หรือ repository คือโฟลเดอร์ของโปรเจกต์ที่มี git คอยจดประวัติการแก้ไขทุกครั้ง ซอฟต์แวร์ที่คุณสร้างกับ AI คือไฟล์จริงในโฟลเดอร์นี้บนเครื่องคุณ ไม่ได้อยู่ในตัว AI ส่วนสำเนาที่เก็บออนไลน์มักอยู่บน GitHub',
  },
  'vibe-coding/terminal': {
    title: 'Terminal คืออะไร อ่านยังไงเวลา AI ทำงานให้คุณ',
    answer: 'Terminal คือหน้าต่างที่สั่งคอมพิวเตอร์ด้วยการพิมพ์ข้อความแทนการคลิก พิมพ์คำสั่งหนึ่งบรรทัด เครื่องก็พิมพ์ผลลัพธ์กลับมา เครื่องมืออย่าง Claude Code ทำงานผ่านหน้าต่างนี้ คุณไม่ต้องจำคำสั่ง แต่ควรอ่านออกว่าบรรทัดไหนคือ error',
  },
  'vibe-coding/localhost': {
    title: 'Localhost คืออะไร รันเว็บบนเครื่องตัวเองยังไง',
    answer: 'Localhost คือชื่อที่คอมพิวเตอร์ใช้เรียกตัวมันเอง เมื่อเปิดที่อยู่อย่าง localhost:3000 คุณกำลังดูเว็บที่รันอยู่บนเครื่องตัวเอง คนอื่นบนอินเทอร์เน็ตมองไม่เห็น จึงเหมาะกับการลองแก้และลองพังก่อนขึ้นเว็บจริง',
  },
  'vibe-coding/git': {
    title: 'Git คืออะไร GitHub คืออะไร ต่างกันยังไง',
    answer: 'Git คือโปรแกรมเก็บประวัติการแก้ไขไฟล์ เหมือนจุดเซฟในเกมที่ย้อนกลับไปได้ทุกจุด ทำงานอยู่บนเครื่องคุณ ส่วน GitHub คือเว็บที่เก็บสำเนาของโปรเจกต์ที่ใช้ git ไว้ออนไลน์ เพื่อสำรองงานและทำงานร่วมกับคนอื่น ใช้ git โดยไม่มี GitHub ได้ แต่ใช้ GitHub เต็มที่ไม่ได้ถ้าไม่มี git',
  },
  'vibe-coding/reversibility': { title: 'AI แก้โค้ดแล้วพัง ย้อนกลับยังไง ตั้งจุดถอยก่อนแตะ' },
  'vibe-coding/pointing-precisely': { title: 'วิธีบอก AI ให้แก้ถูกจุด ไม่ลามไปพังส่วนอื่น' },
  'vibe-coding/the-small-change': { title: 'ให้ AI แก้ทีละนิด จะได้รู้ว่าอะไรทำให้พัง' },
  'vibe-coding/verification': { title: 'วิธีตรวจแอปที่ AI สร้าง ก่อนบอกว่าใช้ได้แล้ว' },
  'vibe-coding/reading-your-data': {
    title: 'Database คืออะไร อ่านข้อมูลในแอปตัวเองให้ออก',
    answer: 'Database คือที่เก็บข้อมูลของแอปอย่างเป็นระเบียบ คล้ายไฟล์ Excel หลายแผ่นที่โยงถึงกัน แต่ละแผ่นเรียกว่าตาราง แต่ละแถวคือของหนึ่งชิ้น เช่น ลูกค้าหนึ่งคน และแต่ละคอลัมน์คือรายละเอียด เช่น ชื่อหรือเบอร์โทร แอปอ่านและเขียนข้อมูลจากที่นี่ทุกครั้งที่คุณกดบันทึก',
  },
  'vibe-coding/external-memory': { title: 'AI ลืมโปรเจกต์ แก้ด้วยไฟล์ความจำที่มันอ่านทุกครั้ง' },
  'vibe-coding/the-danger-map': { title: 'ให้ AI แก้โค้ดตรงไหนเสี่ยง ห้าจุดที่ต้องระวังที่สุด' },
  'vibe-coding/preview-before-production': { title: 'Preview กับ Production ต่างกันยังไง ลองก่อนขึ้นจริง' },
  'vibe-coding/deploy': {
    title: 'Deploy คืออะไร เอาเว็บที่ AI สร้างขึ้นออนไลน์ยังไง',
    answer: 'Deploy คือการเอาแอปหรือเว็บจากเครื่องของคุณไปวางบนเซิร์ฟเวอร์ เพื่อให้คนอื่นเปิดใช้ได้ผ่านอินเทอร์เน็ต ก่อน deploy มักมีขั้น build ที่แปลงโค้ดให้พร้อมใช้งาน บริการอย่าง Netlify และ Vercel ทำสองขั้นนี้ให้อัตโนมัติเมื่อคุณส่งโค้ดขึ้น GitHub',
  },
  'vibe-coding/when-it-breaks': { title: 'เว็บพังหลังขึ้นจริง ทำยังไงไม่ให้แย่กว่าเดิม' },
  'vibe-coding/know-your-ceiling': { title: 'ใช้ AI สร้างแอปเอง ถึงจุดไหนควรจ้างคนหรือเช่าบริการ' },
  'vibe-coding/capstone': { title: 'สรุปทั้งเส้นทาง จากคำสั่งแรกจนเว็บขึ้นออนไลน์' },
};
