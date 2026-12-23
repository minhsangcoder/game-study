// Bài giảng: Khung MDA.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Luật không phải là cảm giác', 'Rules are not feelings'] },
  { k: 'p', t: ['Bạn không thể viết trực tiếp dòng lệnh “người chơi hồi hộp”. Bạn chỉ viết được luật. Hồi hộp nảy sinh khi con người va vào luật đó. **MDA** đặt tên cho ba tầng này để bàn luận không bị lẫn.', 'You cannot code “the player feels tense”. You can only code rules. Tension appears when a person meets those rules. **MDA** names the three layers so discussions stay clear.'] },
  { k: 'bang', head: [['Tầng', 'Layer'], ['Là gì', 'What it is'], ['Ai điều khiển', 'Who controls it']], rows: [
    ['Mechanics', ['Luật, con số, đồ vật', 'Rules, numbers, objects'], ['Bạn, trực tiếp', 'You, directly']],
    ['Dynamics', ['Hành vi xuất hiện khi chơi', 'Behaviour that appears in play'], ['Người chơi, bạn chỉ gợi ra', 'Players; you only invite it']],
    ['Aesthetics', ['Cảm xúc', 'Emotion'], ['Xảy ra trong đầu người chơi', 'Happens inside the player']],
  ] },
  { k: 'vd', h: ['Bo thu hẹp trong game sinh tồn', 'The shrinking zone in battle royale'], t: [['**M:** vùng an toàn nhỏ dần, đứng ngoài bị mất máu.', '**M:** the safe zone shrinks and hurts anyone outside.'], ['**D:** mọi người buộc phải di chuyển và gặp nhau. Người đến trước mai phục ở mép vùng. Trận không thể kéo dài mãi.', '**D:** everyone must move and meet. Early arrivals ambush at the edge. Matches cannot last forever.'], ['**A:** căng thẳng tăng dần, càng về cuối càng nghẹt thở.', '**A:** tension rises toward a breathless ending.'], ['Một luật đơn giản giải quyết ba vấn đề: người chơi trốn cả trận, bản đồ quá rộng, và trận không có cao trào.', 'One simple rule solves three problems: hiding all match, a map that is too big, and no climax.']] },
  { k: 'h', t: ['Dùng MDA để chữa game', 'Using MDA to fix a game'] },
  { k: 'p', t: ['Người chơi sẽ nói về tầng A: “chán”, “ức chế”. Nhiệm vụ của bạn là đi ngược xuống. Hành vi nào gây ra cảm giác đó? Luật nào sinh ra hành vi đó? Rồi chỉ sửa luật.', 'Players talk in layer A: “boring”, “frustrating”. Your job is to walk back down. Which behaviour causes that feeling? Which rule causes that behaviour? Then change only the rule.'] },
  { k: 'doc', doc: { n: 'chan-doan.md', l: [['A: “Đánh boss chán quá”', 'A: “The boss is boring”'], ['D: mọi người đứng xa bắn 3 phút, không ai mạo hiểm', 'D: everyone shoots from afar for 3 minutes, no risk'], ['M: boss chỉ có đòn cận chiến và đi chậm', 'M: the boss only has slow melee attacks'], ['Sửa M: thêm đòn hút lại gần, lộ điểm yếu 2 giây sau đòn', 'Fix M: add a pull attack, expose a weak spot for 2 s after it']] } },
  { k: 'h', t: ['Tám kiểu vui, chọn hai hoặc ba', 'Eight kinds of fun, pick two or three'] },
  { k: 'p', t: ['Danh sách 8 aesthetics giúp bạn thay chữ “vui” mơ hồ bằng từ cụ thể. Game cố phục vụ cả 8 thường nhạt ở cả 8. Hãy chọn một cảm xúc chính, một hoặc hai cảm xúc phụ, rồi hỏi mỗi tính năng mới: “cái này phục vụ cảm xúc nào?”.', 'The 8 aesthetics replace the vague word “fun”. A game serving all 8 is usually bland in all 8. Choose one main feeling and one or two supporting ones, then ask of every new feature: “which feeling does it serve?”.'] },
  { k: 'hoi', q: ['Game nông trại thư giãn. Có người đề xuất cây héo chết nếu 2 giờ không tưới. Theo MDA, vấn đề là gì?', 'A relaxing farm game. Someone proposes crops die if unwatered for 2 hours. What is the MDA problem?'], o: [['Luật quá khó lập trình', 'It is hard to program'], ['Luật tạo hành vi canh giờ và cảm giác lo lắng, ngược với mục tiêu thư giãn', 'It creates clock-watching and worry, against the relaxing goal'], ['Cây héo không đẹp', 'Dead crops look ugly']], a: 1, e: ['Cơ chế không sai, nó chỉ sai với cảm xúc mục tiêu. Cây ngừng lớn thay vì chết sẽ hợp hơn.', 'The mechanic is not bad, just wrong for the goal. Crops that pause instead of dying fit better.'] },
  { k: 'h', t: ['Đi ngược từ cảm xúc: một ví dụ trọn vẹn', 'Working backwards from emotion: a full example'] },
  { k: 'p', t: ['Bạn muốn người chơi thấy **hồi hộp mà vẫn kiểm soát được**. Đi từ phải sang trái:', 'You want players to feel **tense but in control**. Work from right to left:'] },
  { k: 'bang', head: [['Lớp', 'Layer'], ['Câu hỏi', 'Question'], ['Trả lời', 'Answer']], rows: [
      [['Cảm xúc', 'Aesthetics'], ['Người chơi thấy gì?', 'What do they feel?'], ['Hồi hộp, thở phào khi thoát', 'Tension, then relief']],
      [['Động lực', 'Dynamics'], ['Hành vi nào sinh ra cảm giác đó?', 'Which behaviour creates it?'], ['Tham thêm một món rồi mới chạy về', 'Grabbing one more item before running back']],
      [['Cơ chế', 'Mechanics'], ['Luật nào gây ra hành vi đó?', 'Which rule causes it?'], ['Nước dâng 1 ô mỗi 10 giây, món càng sâu càng quý', 'Water rises 1 tile per 10 s, deeper items are worth more']],
    ] },
  { k: 'p', t: ['Giờ chỉnh một con số: nước dâng mỗi **4 giây**. Người chơi không dám tham nữa, chỉ chạy thẳng về. Cơ chế gần như y nguyên, nhưng động lực đổi hẳn, nên cảm xúc cũng đổi. Đó là lý do phải chơi thử chứ không chỉ đọc luật.', 'Now change one number: water rises every **4 seconds**. Nobody dares to be greedy, they just run. The rule is nearly the same, but behaviour flips and so does the feeling. That is why you playtest rather than read rules.'] },
  { k: 'hoi', q: ['Người chơi toàn đứng chờ ở cửa ra thay vì khám phá. Đó là vấn đề ở lớp nào?', 'Players camp at the exit instead of exploring. Which layer shows the problem?'], o: [['Động lực, và sửa bằng cách đổi cơ chế', 'Dynamics, fixed by changing mechanics'], ['Cảm xúc, sửa bằng nhạc', 'Aesthetics, fixed with music'], ['Cơ chế, sửa bằng lời nhắc', 'Mechanics, fixed with a hint']], a: 0, e: ['Hành vi là động lực. Bạn không sửa hành vi trực tiếp được, chỉ đổi luật sinh ra nó.', 'Behaviour is dynamics. You cannot edit it directly, only the rules behind it.'] },
  { k: 'them', b: [
    { k: 'h', t: ['Tám kiểu vui, kèm cơ chế thường tạo ra nó', 'Eight kinds of fun and what usually makes them'] },
    { k: 'bang', head: [['Kiểu', 'Kind'], ['Nghĩa', 'Meaning'], ['Cơ chế hay đi kèm', 'Usual mechanics']], rows: [
      [['Sensation', 'Sensation'], ['Sướng tay, đã mắt', 'Pleases the senses'], ['Rung, âm thanh, nhịp', 'Shake, sound, rhythm']],
      [['Fantasy', 'Fantasy'], ['Được làm người khác', 'Being someone else'], ['Nhập vai, tùy biến', 'Roles, customising']],
      [['Narrative', 'Narrative'], ['Muốn biết chuyện tiếp theo', 'Wanting to know what is next'], ['Nhánh, nhật ký', 'Branches, journals']],
      [['Challenge', 'Challenge'], ['Vượt qua chính mình', 'Overcoming'], ['Trùm, bảng giờ', 'Bosses, timers']],
      [['Fellowship', 'Fellowship'], ['Cùng nhau', 'Being together'], ['Bang, cứu đồng đội', 'Guilds, revives']],
      [['Discovery', 'Discovery'], ['Tìm ra điều mới', 'Finding things out'], ['Bản đồ mờ, công thức ẩn', 'Fog, hidden recipes']],
      [['Expression', 'Expression'], ['Thể hiện mình', 'Showing who you are'], ['Xây nhà, phối đồ', 'Building, outfits']],
      [['Submission', 'Submission'], ['Thả lỏng, làm việc quen tay', 'Relaxed routine'], ['Thu hoạch, dọn dẹp', 'Harvesting, tidying']],
    ] },
    { k: 'p', t: ['Hai kiểu có thể **đánh nhau**: Submission cần không áp lực, Challenge cần áp lực. Muốn có cả hai thì tách chúng ra theo thời điểm hoặc theo chế độ.', 'Two kinds can **fight**: submission wants no pressure, challenge needs it. To keep both, separate them by moment or by mode.'] },
    { k: 'h', t: ['Vòng phản hồi: thứ quyết định trận đấu có còn kịch tính', 'Feedback loops decide if a match stays tense'] },
    { k: 'bang', head: [['So sánh', 'Compare'], ['Vòng dương', 'Positive loop'], ['Vòng âm', 'Negative loop']], rows: [
      [['Làm gì', 'Effect'], ['Người thắng càng mạnh', 'The leader gets stronger'], ['Người thua được kéo lại', 'The trailing side is helped']],
      [['Ví dụ', 'Example'], ['Hạ địch được vàng, mua đồ mạnh hơn', 'Kills give gold for better gear'], ['Người về sau nhận vật phẩm tốt hơn', 'Trailing racers get better items']],
      [['Quá tay thì', 'Too much'], ['5 phút đầu đã biết ai thắng', 'Decided in 5 minutes'], ['Chơi giỏi thành vô nghĩa', 'Skill stops mattering']],
    ] },
    { k: 'p', t: ['Cách dùng hay gặp: vòng âm ở đầu và giữa trận để giữ hy vọng, vòng dương ở cuối để trận **kết thúc**.', 'A common recipe: negative loops early to keep hope, a positive loop late so the match actually **ends**.'] },
    { k: 'hoi', q: ['Trận nào cũng kéo dài 40 phút, hai bên giằng co mãi không xong. Thêm gì?', 'Every match drags to 40 minutes in a stalemate. What do you add?'], o: [['Vòng âm mạnh hơn cho bên thua', 'A stronger comeback bonus'], ['Vòng dương về cuối trận, ví dụ sát thương tăng dần theo thời gian', 'A late positive loop, such as damage rising over time'], ['Giảm sát thương để cân bằng hơn', 'Lower damage for balance']], a: 1, e: ['Giằng co là dấu hiệu lực kéo về giữa quá mạnh. Cần thứ gì đó đẩy trận tới hồi kết.', 'A stalemate means the pull to the middle is too strong. Something must push it to an end.'] },
    { k: 'h', t: ['Hành vi bạn không hề thiết kế', 'Behaviour you never designed'] },
    { k: 'p', t: ['Người chơi luôn tìm đường **ít tốn sức nhất**, kể cả khi đường đó chán.', 'Players take the path of **least effort**, even a boring one.'] },
    { k: 'bang', head: [['Luật', 'Rule'], ['Bạn mong', 'You hoped'], ['Thực tế', 'What happened'], ['Sửa', 'Fix']], rows: [
      [['Càng nhiều vàng khi giết quái', 'Gold per kill'], ['Dấn thân vào sâu', 'Push deeper'], ['Đứng ở cửa farm quái dễ', 'Farm easy mobs at the door'], ['Quái cũ cho ít vàng dần', 'Diminishing gold']],
      [['Hồi máu khi đứng yên', 'Heal when still'], ['Nghỉ chiến thuật', 'Tactical rest'], ['Sau mỗi trận đứng 60 giây', 'Wait 60 s after each fight'], ['Hồi ngay khi hết trận', 'Heal at fight end']],
      [['Thưởng cho người hạ gục', 'Reward the last hit'], ['Hăng hái', 'Aggression'], ['Giành mạng của đồng đội', 'Kill stealing'], ['Thưởng cả hỗ trợ', 'Reward assists too']],
    ] },
    { k: 'h', t: ['Phân tích một bản cập nhật bằng MDA', 'Reading a patch with MDA'] },
    { k: 'list', num: true, items: [
      ['Ghi đúng dòng luật đã đổi (M).', 'Note the exact rule that changed (M).'],
      ['Đoán ba hành vi có thể đổi theo (D), kể cả hành vi xấu.', 'Guess three behaviours that may follow (D), including bad ones.'],
      ['Đoán cảm xúc của **từng nhóm** người chơi (A): người mới, người cũ, người chơi ít.', 'Guess the feeling for **each group** (A): new, veteran, casual.'],
      ['Hai tuần sau mở diễn đàn và số liệu, đối chiếu.', 'Two weeks later compare with forums and data.'],
    ] },
    { k: 'p', t: ['Làm 5 lần, bạn sẽ có trực giác tốt hơn nhiều người đọc xong mười quyển sách.', 'Do it 5 times and your intuition will beat many people who read ten books.'] },
    { k: 'h', t: ['Câu hỏi phỏng vấn hay gặp', 'Common interview questions'] },
    { k: 'list', items: [
      ['**MDA dùng để làm gì trong việc thật?** Để dịch lời than của người chơi thành luật cần sửa.', '**What is MDA good for day to day?** Turning player complaints into rules to change.'],
      ['**Người thiết kế và người chơi nhìn game khác nhau thế nào?** Người thiết kế đi từ luật, người chơi gặp cảm xúc trước.', '**How do designers and players see a game differently?** Designers start from rules, players meet the feeling first.'],
      ['**Cho ví dụ đổi một số mà đổi cả game.** Kể một game bạn chơi thật: số nào, hành vi nào đổi, cảm xúc nào đổi.', '**One number that changed a game?** Use one you played: which number, which behaviour, which feeling.'],
      ['**Hạn chế của MDA?** Nó ít nói về câu chuyện, hình ảnh và bối cảnh xã hội. Dùng để chẩn đoán, không để thay mọi thứ.', '**Limits of MDA?** It says little about story, art and social context. Use it to diagnose, not for everything.'],
    ] },
  ] },
  { k: 'lam', h: ['Thực hành: đọc ngược một game', 'Practice: read a game backwards'], steps: [['Chọn một khoảnh khắc trong game làm bạn cảm thấy rất mạnh.', 'Pick a moment that made you feel something strong.'], ['Viết A: đó là cảm xúc gì trong 8 kiểu?', 'Write A: which of the 8 was it?'], ['Viết D: lúc đó bạn đang làm gì, người khác làm gì?', 'Write D: what were you and others doing?'], ['Viết M: luật nào khiến điều đó xảy ra? Thử bỏ luật ấy đi trong đầu, cảm xúc còn không?', 'Write M: which rule caused it? Remove it in your mind: does the feeling remain?']] },
];
export default lecture;
