import { describe, it, expect } from 'vitest';
import { splitThaiMarks } from '@/lib/seo/thai-og-text';

describe('splitThaiMarks', () => {
  it('lifts a tone that sits on an upper vowel', () => {
    expect(splitThaiMarks('ทิ้ง')).toEqual([{ text: 'ทิ', tone: '้' }, { text: 'ง' }]);
    expect(splitThaiMarks('ครั้ง')).toEqual([{ text: 'ค' }, { text: 'รั', tone: '้' }, { text: 'ง' }]);
  });

  it('lifts a tone that sits on sara am', () => {
    expect(splitThaiMarks('น้ำ')).toEqual([{ text: 'น', tone: '้' }, { text: 'ำ' }]);
  });

  it('leaves everything else in one piece', () => {
    expect(splitThaiMarks('แต่ง')).toEqual([{ text: 'แต่ง' }]);
    expect(splitThaiMarks('GPT-6.3')).toEqual([{ text: 'GPT-6.3' }]);
  });
});
