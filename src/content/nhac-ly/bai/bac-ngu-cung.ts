// Vai trò từng bậc trong gam, gam ngũ cung.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Hát “Đô Rê Mi Fa Sol La Si” rồi dừng. Bạn sẽ thấy ngứa ngáy muốn hát nốt cuối. Bài này nói vì sao.',
  src: ['wPent', 'wLead', 'wMaj', 'wBlues'],
  tu: [
    { t: 'Cảm âm (leading tone)', n: 'Bậc 7 của gam, cách chủ âm nửa cung, hút mạnh lên chủ âm.', dung: 'Đặt trước nốt kết để câu nghe “về nhà”.', vd: 'Trong Đô trưởng là Si, kéo lên Đô.', loi: 'Gọi bậc 7 của thứ tự nhiên là cảm âm. Nó cách chủ âm một cung, lực kéo yếu, tên là subtonic.', src: ['wLead'] },
    { t: 'Át âm (dominant)', n: 'Bậc 5 của gam, vững thứ hai sau chủ âm.', dung: 'Hợp âm dựng trên bậc này kéo về chủ âm.', vd: 'Trong Đô trưởng là Sol.', loi: 'Nghĩ át âm là nốt át đi, nốt to. Đó chỉ là tên bậc 5.', src: ['wMaj', 'wLead'] },
    { t: 'Gam ngũ cung (pentatonic)', n: 'Gam có năm nốt. Hay gặp nhất: trưởng 1 2 3 5 6, thứ 1 ♭3 4 5 ♭7.', dung: 'Ngẫu hứng, viết hook, vì khó ra nốt gắt.', vd: '“Superstition” của Stevie Wonder xây trên ngũ cung thứ.', loi: 'Nghĩ ngũ cung chỉ có ở nhạc châu Á.', src: ['wPent'] },
    { t: 'Gam blues', n: 'Ngũ cung thứ thêm một nốt: ♭5.', dung: 'Lướt qua nốt ♭5 chứ đừng dừng lâu.', vd: '“Purple Haze” của Jimi Hendrix nằm trong danh sách bài blues hay được nêu.', loi: 'Dừng hẳn ở ♭5, nghe như bấm nhầm.', src: ['wBlues'] },
  ],
  lecture: [
    { k: 'h', t: 'Mỗi bậc một tính cách' },
    { k: 'p', t: 'Trong gam, mỗi bậc có một “tính cách”. Có bậc nghe yên, dừng lại được. Có bậc nghe lửng, muốn đi tới nốt khác. Hiểu điều này giúp bạn đoán được giai điệu sắp đi đâu.' },
    {
      k: 'bang',
      head: ['Bậc', 'Tên', 'Ở Đô trưởng', 'Cảm giác'],
      rows: [
        ['I', 'Chủ âm', 'Đô', 'về nhà, yên nhất'],
        ['II', 'Thượng chủ âm', 'Rê', 'muốn về Đô hoặc lên Mi'],
        ['III', 'Trung âm', 'Mi', 'yên, quyết định trưởng hay thứ'],
        ['IV', 'Hạ át âm', 'Fa', 'hơi căng, muốn xuống Mi'],
        ['V', 'Át âm', 'Sol', 'vững, gọi về chủ âm'],
        ['VI', 'Thượng át âm', 'La', 'mềm, hơi buồn'],
        ['VII', 'Cảm âm', 'Si', 'căng nhất, muốn lên Đô'],
      ],
      play: [[[48, 60]], [[48, 62]], [[48, 64]], [[48, 65]], [[48, 67]], [[48, 69]], [[48, 71]]],
    },
    {
      k: 'nghe',
      items: [{ t: 'Cảm âm về chủ âm', seq: [67, 69, 71, [60, 64, 67, 72]], gap: 0.6 }, { t: 'Dừng ở cảm âm', seq: [67, 69, 71], gap: 0.6 }],
      note: 'Nghe nút thứ hai rồi dừng: tai bạn tự hát nốt Đô còn thiếu.',
    },
    { k: 'nho', t: 'Ba bậc **I, III, V** là ba nốt yên, ghép lại chính là hợp âm chủ. Các bậc còn lại là nốt đi qua, hút về ba nốt đó.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Chủ âm là nhà. Át âm là ngã tư đầu ngõ, tới đó là biết sắp về. Cảm âm là lúc tay đã đặt lên nắm cửa.'] },
    { k: 'h', t: 'Gam ngũ cung' },
    { k: 'p', t: 'Bỏ hai bậc tạo ra nửa cung (bậc 4 và 7) khỏi gam trưởng, còn 5 nốt. Đó là **ngũ cung trưởng**. Vì không còn nửa cung nào, các nốt ghép kiểu gì cũng khá êm.' },
    { k: 'list', items: ['**Ngũ cung trưởng** (1 2 3 5 6): Đô Rê Mi Sol La.', '**Ngũ cung thứ** (1 ♭3 4 5 ♭7): La Đô Rê Mi Sol. Cùng 5 nốt trên, chỉ khác chủ âm.'] },
    {
      k: 'dan',
      from: 60,
      to: 72,
      hl: [60, 62, 64, 67, 69, 72],
      note: 'Ngũ cung Đô trưởng. Bấm ngẫu nhiên các phím sáng, thứ tự nào cũng ra giai điệu nghe được.',
    },
    { k: 'nghe', items: [
      { t: 'Ngũ cung trưởng', seq: [60, 62, 64, 67, 69, 72], gap: 0.4 },
      { t: 'Ngũ cung thứ', seq: [57, 60, 62, 64, 67, 69], gap: 0.4 },
      { t: 'Thử một câu', seq: [64, 67, 69, 67, 64, 62, 60, 62, 64, 60], gap: 0.35 },
    ] },
    { k: 'h', t: 'Gặp ở đâu?' },
    { k: 'p', t: 'Ngũ cung có mặt khắp nơi: dân ca Việt Nam, nhạc Trung Hoa, Nhật Bản, blues, rock và nhạc pop. Dân ca Việt có nhiều loại thang 5 âm với cách sắp xếp khác nhau, không chỉ hai loại ở trên, và còn luyến láy ở những độ cao nằm giữa hai phím đàn.' },
    { k: 'nho', kind: 'luu-y', t: 'Bỏ bậc 4 và 7 không có nghĩa hai bậc đó là nốt sai. Chúng tạo độ căng. Chỉ là khi mới tập ngẫu hứng thì tránh chúng cho dễ.' },
    {
      k: 'hoi',
      q: 'Câu nhạc giọng Đô trưởng dừng ở nốt Si. Nghe thế nào?',
      o: ['Yên, đã kết', 'Lửng, muốn lên Đô', 'Như đổi sang giọng khác', 'Như hết nhịp'],
      a: 1,
      e: 'Si là cảm âm, cách Đô nửa cung.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Mở một beat ở giọng La thứ hoặc Đô trưởng, chỉ dùng 5 nốt Đô Rê Mi Sol La để ngân nga tự do.', 'Đây là cách tập viết giai điệu nhanh nhất.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Viết một câu hook bằng năm nốt' },
      {
        k: 'list',
        items: [
          'Chọn vòng hợp âm C, Am, F, G lặp lại.',
          'Chỉ dùng Đô Rê Mi Sol La, hát ngẫu nhiên vài lần.',
          'Chọn câu ngắn nhất mà bạn nhớ được sau một phút.',
          'Hát lại câu đó, đổi nốt cuối: lần đầu dừng ở Rê (lửng), lần sau dừng ở Đô (về nhà).',
        ],
        num: true,
      },
      {
        k: 'nghe',
        items: [
          { t: 'Câu hỏi, dừng ở Rê', seq: [64, 67, 69, 67, 64, 62], gap: 0.35 },
          { t: 'Câu trả lời, dừng ở Đô', seq: [64, 67, 69, 67, 62, 60], gap: 0.35 },
        ],
        note: 'Hai câu gần giống nhau, chỉ khác hai nốt cuối.',
      },
      { k: 'h', t: 'Dân ca Việt và năm nốt' },
      { k: 'p', t: 'Nói “dân ca Việt là ngũ cung” chỉ đúng một nửa. Có nhiều loại thang năm âm, chỗ khoảng hở khác nhau, và người hát còn rung, nhấn những độ cao nằm giữa hai phím đàn. Đàn piano không bấm ra được các nốt đó.' },
      { k: 'nghe', items: [
        { t: 'Ngũ cung trưởng: 1 2 3 5 6', seq: [60, 62, 64, 67, 69, 72], gap: 0.35 },
        { t: 'Ngũ cung thứ: 1 ♭3 4 5 ♭7', seq: [57, 60, 62, 64, 67, 69], gap: 0.35 },
        { t: 'Blues: thêm ♭5', seq: [57, 60, 62, 63, 64, 67, 69], gap: 0.35 },
      ] },
      { k: 'nho', kind: 'luu-y', t: 'Bốn bước viết hook ở trên do bài tự soạn để luyện, không trích từ sách nào.' },
    ] },
  ],
  nho: [
    'Nốt yên: I, III, V.',
    '**Ngũ cung trưởng**: 1 2 3 5 6. **Ngũ cung thứ**: 1 ♭3 4 5 ♭7. C trưởng và A thứ dùng chung 5 nốt C D E G A.',
    'Bậc 7 là cảm âm, cách chủ âm nửa cung nên hút về nhà mạnh nhất.',
  ],
  notes: [
    { h: 'I, III, V là nốt yên', tag: 'Cốt lõi', p: 'Các bậc khác hút về ba nốt này.' },
    { h: '1 2 3 5 6', tag: 'Công thức', p: 'Ngũ cung trưởng: bỏ bậc 4 và bậc 7.' },
    { h: 'Cảm âm kéo lên chủ âm', tag: 'Vì sao', p: 'Bậc 7 chỉ cách nhà nửa cung.' },
  ],
  ex: [
    { t: 'mc', q: 'Bậc nào có lực hút về chủ âm mạnh nhất?', o: ['Bậc VII, cảm âm', 'Bậc III', 'Bậc VI', 'Bậc I'], a: 0, e: 'Cảm âm chỉ cách chủ âm nửa cung.' },
    { t: 'mc', q: 'Át âm của giọng Đô trưởng là nốt nào?', o: ['Sol', 'Fa', 'La', 'Mi'], a: 0, e: 'Át âm là bậc V.' },
    { t: 'mc', q: 'Ngũ cung trưởng gồm những bậc nào?', o: ['1 2 3 5 6', '1 2 3 4 5', '1 3 5 6 7', '1 2 4 5 7'], a: 0, e: 'Bỏ bậc 4 và 7.' },
    { t: 'mc', q: 'Ngũ cung Đô trưởng dùng chung nốt với ngũ cung nào?', o: ['La thứ', 'Đô thứ', 'Rê thứ', 'Mi trưởng'], a: 0, e: 'Hai giọng song song: đều là Đô Rê Mi Sol La.' },
    { t: 'mc', q: 'Ba bậc nào nghe yên nhất?', o: ['I, III, V', 'II, IV, VII', 'I, II, III', 'V, VI, VII'], a: 0, e: 'Đó là ba nốt của hợp âm chủ.' },
    { t: 'mc', q: 'Nghe câu này (giọng Đô trưởng). Nốt cuối là bậc yên hay bậc lửng?', o: ['Lửng', 'Yên'], a: 0, e: 'Câu dừng ở Fa, bậc IV, muốn xuống Mi.', play: [60, 64, 67, 69, 67, 65], gap: 0.45 },
    { t: 'mc', q: 'Bậc 5 của âm giai gọi là gì?', o: ['Át âm (Dominant)', 'Chủ âm (Tonic)', 'Hạ át (Subdominant)', 'Cảm âm (Leading tone)'], a: 0, e: 'Bậc 1 chủ âm, bậc 4 hạ át, bậc 5 át âm, bậc 7 cảm âm.' },
    { t: 'dan', q: 'Bấm cảm âm của giọng Đô trưởng.', from: 60, to: 71, a: [11], e: 'Bậc 7: nốt Si.' },
    { t: 'mc', q: 'Gam blues là ngũ cung thứ thêm nốt nào?', o: ['♯1', '6', '♭5', '2'], a: 2, e: 'La blues: La Đô Rê Mi♭ Mi Sol.' },
    { t: 'mc', q: 'Nghe câu này (giọng Đô trưởng). Đã về nhà chưa?', o: ['Chưa, dừng ở Si', 'Rồi, dừng ở Đô', 'Chưa, dừng ở Rê', 'Chưa, dừng ở Fa'], a: 1, e: 'Câu đi xuống và kết ở chủ âm.', play: [67, 65, 64, 62, 60], gap: 0.4 },
  ],
};

export default unit;
