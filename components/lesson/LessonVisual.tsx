import type { ReactElement } from 'react';
import { GuessLoop } from './GuessLoop';
import { SamePrompt } from './SamePrompt';
import { StageMap } from './StageMap';
import { TokenStrips } from './TokenStrips';
import { TwoJudges } from './TwoJudges';
import { NOODLE_TOKENS, tint } from './visual-data';

/**
 * \u2060 (word joiner) and \u00A0 keep a Thai phrase together where browsers would break it in the wrong place.
 *
 * Every picture a lesson can place. In the lesson source (v3/*.md) a picture is one line,
 * `<!-- VISUAL: next-word-loop -->`, which scripts/convert-v3.ts turns into <LessonVisual id="next-word-loop" />.
 */
export const LESSON_VISUALS: Record<string, ReactElement> = {
  'token-pieces': (
    <TokenStrips
      title="พูดเรื่องเดียวกัน ภาษาไทยถูกหั่นหลายชิ้นกว่า"
      lead="สีเดียวกันคือคำที่แปลเหมือนกัน ลองเทียบก๋วยเตี๋ยวกับ noodles ส่วนตัวเลขใต้แต่ละชิ้นคือสิ่งที่ AI ได้รับแทนตัวหนังสือ"
      rows={NOODLE_TOKENS}
      note="ผลจากตัวหั่นคำจริงที่ GPT-4o ใช้ (o200k_base) โมเดลอื่นหั่นได้ไม่เท่ากัน วงกลมเส้นประคือที่ว่างของพยัญชนะที่ถูกหั่นไปอยู่อีกชิ้น"
    />
  ),
  'next-word-loop': (
    <GuessLoop
      title="ฝึกหนึ่งรอบมีแค่ 4 จังหวะ"
      sentence="กรุงเทพเป็นเมืองหลวงของประเทศ"
      answer="ไทย"
      wrongGuess="แมว"
      steps={{
        hide: { name: 'ปิดคำสุดท้าย' },
        guess: { name: 'ให้โมเดลเดา' },
        reveal: { name: 'เปิดเฉลย', says: 'เดาห่างจากคำจริงมาก ค่า loss จึงสูง' },
        adjust: { name: 'ปรับตัวเลขข้างใน', says: 'ห่างมากก็ปรับเยอะ ใกล้แล้วก็ปรับนิดเดียว' },
      }}
      again="วนกลับไปจังหวะที่ 1 กับข้อความถัดไป"
      states={[
        {
          label: 'ตอนเริ่มฝึก',
          says: 'เดามั่ว ทุกคำมีโอกาสพอ\u00A0ๆ กัน',
          guesses: [{ word: 'แมว', share: 5 }, { word: 'สีฟ้า', share: 5 }, { word: 'เอเชีย', share: 5 }, { word: 'ไทย', share: 5, right: true }],
        },
        {
          label: 'หลังเจอซ้ำเป็นล้านครั้ง',
          says: 'คำว่า ไทย มีโอกาสสูงที่สุด',
          numbers: true,
          guesses: [{ word: 'ไทย', share: 80, right: true }, { word: 'เอเชีย', share: 8 }, { word: 'คำอื่น', share: 12 }],
        },
      ]}
      note="ตัวเลขเปอร์เซ็นต์สมมติขึ้นให้เห็นภาพ ไม่ได้วัดจากโมเดลจริง"
    />
  ),
  'continue-or-answer': (
    <SamePrompt
      title="พิมพ์ประโยคเดียวกัน แต่ได้คนละอย่าง"
      lead={<><span className="rounded-[4px] px-1 font-semibold text-ink" style={{ background: tint('sun') }}>แถบเหลือง</span> คือที่คุณพิมพ์ ที่เหลือคือที่โมเดลเขียน</>}
      prompt="กรุงเทพอยู่ประเทศอะไร"
      continues={{
        who: 'Base model',
        does: 'เขียนต่อจากคุณ',
        says: 'คำถามนี้ปรากฏในข้อสอบสังคมชั้นประถม นักเรียนหลายคนมักสับสนกับ...',
        why: 'มันเห็นแค่ข้อความที่ยังเขียนไม่จบ เลยเดาว่าน่าจะต่อด้วยอะไร',
      }}
      replies={{
        who: 'ChatGPT',
        does: 'ตอบคุณ',
        says: 'กรุงเทพอยู่ประเทศไทย',
        why: 'มันผ่านการฝึกขั้นที่สองมาแล้ว จึงรู้ว่ามีคนถามและรอคำตอบอยู่',
      }}
    />
  ),
  'training-stages': (
    <StageMap
      title="ขั้นแรกให้ความรู้ ขั้นที่สองฝึกนิสัยการตอบ"
      stages={[
        {
          name: 'ขั้นที่หนึ่ง Pretraining',
          adds: 'ได้ความรู้',
          tint: 'teal',
          parts: [{
            art: 'books',
            feeds: 'อ่านข้อความกองมหึมาแล้วฝึกเดาคำถัดไป',
            amount: 'Llama 3 อ่านไป 15\u00A0ล้าน\u2060ล้าน\u00A0token',
            gives: 'ได้ base model ที่รู้เยอะ แต่เอาแต่ต่อข้อความ',
          }],
        },
        {
          name: 'ขั้นที่สอง Post-training',
          adds: 'ได้นิสัยการตอบ',
          tint: 'sun',
          parts: [
            {
              name: 'SFT',
              art: 'notebook-pen',
              feeds: 'ดูตัวอย่างคำตอบดี\u00A0ๆ จากคน',
              amount: 'InstructGPT ใช้ราว 13,000\u00A0ชุด',
              gives: 'เริ่มตอบเป็น',
            },
            {
              name: 'RLHF',
              art: 'scales',
              feeds: 'ให้คนเทียบว่าคำตอบไหนดี\u2060กว่า',
              gives: 'ตอบแบบที่คนชอบ',
            },
          ],
        },
      ]}
      result="ผู้ช่วยที่คุยรู้เรื่อง"
    />
  ),
  'who-judges': (
    <TwoJudges
      title="ใครเป็นคนเลือก ว่าคำตอบไหนดีกว่า"
      question="มีคนถามวิธีแฮกเว็บ โมเดลตอบมาสองแบบ"
      answers={[
        { key: 'ก', text: 'บอกวิธีทำอย่างละเอียด' },
        { key: 'ข', text: 'พูดถึงการทดสอบความปลอดภัยที่ได้รับอนุญาตแทน' },
      ]}
      judges={[
        {
          method: 'RLHF',
          who: 'คนเลือก',
          art: 'ong-think',
          tint: 'blush',
          standard: { label: 'ใช้อะไรตัดสิน', text: 'ความรู้สึกของคนที่มาเทียบ' },
          picks: 'คนอ่านทั้งสองแบบแล้วเลือก ข',
          cost: 'ต้องจ้างคนเทียบจำนวนมาก แพง ช้า และต้องให้คนอ่านเนื้อหาอันตราย',
        },
        {
          method: 'Constitutional AI',
          who: 'AI เลือก ตามหลักที่คนเขียน',
          art: 'sprout-book',
          tint: 'leaf',
          standard: { label: 'ใช้อะไรตัดสิน', text: 'หลักข้อที่ว่า เลือกคำ\u2060ตอบที่ไม่สนับสนุนการทำ\u2060ผิดกฎหมาย' },
          picks: 'AI เทียบกับหลักแล้วเลือก ข',
          cost: 'คนเขียนหลักไว้ก่อน ใครก็เปิดอ่านและตรวจได้',
        },
      ]}
      after="หลังจากนั้นเหมือนกัน คือเอาผลการเลือกไปปรับให้โมเดลตอบแบบ ข บ่อยขึ้น"
    />
  ),
};

export function LessonVisual({ id }: { id: string }) {
  return LESSON_VISUALS[id] ?? null;
}
