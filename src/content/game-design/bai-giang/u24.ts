// Bài giảng: Kể qua không gian và hệ thống.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Bạn đọc được căn phòng này không?', 'Can you read this room?'] },
  { k: 'p', t: ['Bàn ăn bày bốn cái bát. Ba cái sạch. Cái thứ tư úp ngược, phủ bụi. Trên tường có vết sáng hình chữ nhật, nơi một khung ảnh từng treo. Không ai nói gì với bạn, nhưng bạn đã có một câu chuyện trong đầu.', 'Four bowls on a table. Three are clean. The fourth is upside down and dusty. On the wall is a pale rectangle where a frame once hung. Nobody told you anything, yet you already have a story.'] },
  { k: 'p', t: ['Nhà nghiên cứu Henry Jenkins đề nghị nhìn nhà thiết kế game “ít như người kể chuyện, nhiều hơn như **kiến trúc sư của truyện**”. Bạn dựng một nơi chốn, còn người chơi đi qua và làm cho truyện xảy ra.', 'Scholar Henry Jenkins suggests seeing game designers “less as storytellers than as **narrative architects**”. You build a place; players walk through it and make the story happen.'] },

  { k: 'h', t: ['Bốn cách không gian mang truyện', 'Four ways space carries story'] },
  { k: 'bang', head: [['Cách', 'Way'], ['Nghĩa', 'Meaning'], ['Ví dụ của Jenkins', 'Jenkins’s example'], ['Game khác', 'Another game']], rows: [
    [['Gợi nhớ (evoked)', 'Evoked'], ['Mượn điều người chơi đã biết', 'Draws on stories players know'], ['American McGee’s Alice', 'American McGee’s Alice'], ['Hades: thần Zeus, Styx, Cerberus, ai cũng nghe qua', 'Hades: Zeus, the Styx, Cerberus, known to most']],
    [['Diễn ra (enacted)', 'Enacted'], ['Người chơi tự làm hoặc chứng kiến sự kiện', 'Players perform or witness events'], ['Cầm kiếm ánh sáng đấu Darth Maul', 'Fighting Darth Maul with a lightsabre'], ['Celeste: tự tay leo từng mét lên đỉnh', 'Celeste: climbing every metre yourself']],
    [['Cài sẵn (embedded)', 'Embedded'], ['Truyện đã xảy ra, để lại dấu vết để tìm', 'It already happened and left traces'], ['Myst', 'Myst'], ['Gone Home: mỗi ngăn kéo là một mảnh chuyện gia đình', 'Gone Home: every drawer holds a piece of the family']],
    [['Tự nảy sinh (emergent)', 'Emergent'], ['Luật chơi cho đồ nghề, người chơi tự có chuyện', 'Rules give the parts, players get stories'], ['The Sims', 'The Sims'], ['RimWorld: một người khủng hoảng vì thiếu thốn, rồi đi đốt đồ', 'RimWorld: a colonist with unmet needs snaps and starts fires']],
  ] },
  { k: 'p', t: ['Bốn cách này dùng chung được. Truyện **cài sẵn** còn giải được một bài toán khó: tác giả vẫn viết trước mọi thứ, còn người chơi tự do tìm theo thứ tự của mình.', 'They combine well. **Embedded** story also solves a hard problem: the author still writes everything in advance while players discover it in their own order.'] },

  { k: 'h', t: ['Đồ vật kể một chuỗi việc', 'Props that tell a sequence'] },
  { k: 'p', t: ['Trong bài nói ở GDC 2010, Matthias Worch và Harvey Smith định nghĩa kể chuyện qua môi trường là sắp đặt không gian bằng những thứ mà người chơi “có thể hiểu thành **một tổng thể có nghĩa**”. Một cái xác cạnh khẩu súng chưa phải truyện. Muốn thành truyện, đồ vật phải cho thấy **việc gì xảy ra trước, việc gì sau**.', 'At GDC 2010, Matthias Worch and Harvey Smith defined environmental storytelling as staging space with properties “that can be interpreted as **a meaningful whole**”. A body beside a gun is not yet a story. The props must show **what came first and what came next**.'] },
  { k: 'so', badH: ['Đồ trang trí', 'Set dressing'], goodH: ['Chuỗi sự việc', 'A sequence'], bad: ['Nhà thuốc bỏ hoang: vết máu, sọ người, ngọn nến, chữ “CỨU TÔI” trên tường.', 'Abandoned pharmacy: blood, a skull, a candle, “HELP ME” on the wall.'], good: ['Nhà thuốc bỏ hoang: kệ thuốc hạ sốt trống trơn, kệ mỹ phẩm còn nguyên. Trên quầy, một xấp tiền xếp ngay ngắn. Cửa cuốn khóa **từ bên trong**. Sau quầy có tấm đệm và 11 ống tiêm xếp thẳng hàng.', 'Abandoned pharmacy: the fever medicine shelf is bare, the cosmetics untouched. A neat stack of cash on the counter. The shutter is locked **from inside**. Behind the counter, a mattress and 11 syringes in a straight row.'] },
  { k: 'p', t: ['Đọc bản sau: có dịch sốt, người ta lấy thuốc chứ không cướp, vì tiền vẫn để lại. Rồi có người tự nhốt mình ở đây, nhiều ngày, mỗi ngày một mũi. Người đó ngăn nắp tới tận cuối. Không có chữ nào, mà bạn biết cả tính người.', 'Read the second: there was a fever, and people took medicine without looting, since they paid. Then someone shut themselves in for days, one injection a day, tidy to the end. No text, yet you even know their character.'] },
  { k: 'vd', h: ['Hai game làm rất giỏi việc này', 'Two games that do this well'], t: [
    ['**Gone Home** (2013): năm 1995, Katie về nhà lúc nửa đêm và không thấy ai. Không có kẻ địch, không gặp một người nào. Bạn mở ngăn kéo, đọc mẩu giấy, và ghép ra chuyện của em gái, của cha, của mẹ. Đồ vật quan trọng nằm trên đường đi, nên bỏ sót vài món vẫn hiểu.', '**Gone Home** (2013): in 1995 Katie comes home at night to an empty house. No enemies, nobody to meet. You open drawers, read notes and piece together your sister’s, father’s and mother’s stories. Key items lie on the path, so missing some is fine.'],
    ['**Portal** (2007): phòng thử nào cũng trắng tinh. Rồi bạn lách qua một tấm tường hở và thấy vết vẽ nguệch ngoạc, vỏ đồ hộp, dòng chữ “chiếc bánh là lời nói dối”. Chỉ một góc bẩn đã lật ngược mọi lời GLaDOS nói.', '**Portal** (2007): every chamber is spotless. Then you slip behind a loose panel and find scrawls, empty tins and “the cake is a lie”. One dirty corner overturns everything GLaDOS has said.'],
  ] },
  { k: 'hoi', q: ['Bạn muốn người chơi hiểu “chủ nhà rời đi rất vội”. Bộ đồ vật nào kể tốt nhất?', 'You want players to see that “the owner left in a hurry”. Which set of props works best?'], o: [['Tờ giấy ghi “Tôi phải đi gấp”', 'A note saying “I must hurry”'], ['Ấm trà còn đầy, một chiếc dép ngoài cửa, đài vẫn bật', 'A full teapot, one sandal at the door, the radio still on'], ['Căn phòng trống trơn', 'An empty room']], a: 1, e: ['Ba dấu vết của việc đang làm dở. Tờ giấy nói thẳng ra nên người chơi không còn gì để suy.', 'Three traces of interrupted actions. The note leaves nothing to work out.'] },

  { k: 'h', t: ['Khi luật chơi nói ngược lời kể', 'When the rules contradict the story'] },
  { k: 'p', t: ['Bài trước đã nhắc **ludonarrative dissonance**. Từ này do Clint Hocking đặt ra trong bài viết năm 2007 về BioShock. Lập luận của ông: luật chơi mời bạn sống ích kỷ, “tìm kiếm quyền lực và bạn sẽ tiến lên”. Cốt truyện lại bắt bạn quên mình, “giúp Atlas và bạn sẽ tiến lên”, mà không cho từ chối. Hai bản giao kèo ngược nhau.', 'An earlier lesson mentioned **ludonarrative dissonance**. Clint Hocking coined it in a 2007 essay on BioShock. His argument: the rules invite self-interest, “seek power and you will progress”, while the plot demands selflessness, “help Atlas and you will progress”, with no way to refuse. The two contracts clash.'] },
  { k: 'p', t: ['Cách kiểm tra game của bạn: viết ra **luật chơi thưởng cho điều gì**, rồi **cốt truyện khen điều gì**. Đặt hai dòng cạnh nhau.', 'To test your own game, write **what the rules reward** and **what the plot praises**, side by side.'] },
  { k: 'bang', head: [['Game', 'Game'], ['Luật thưởng', 'Rules reward'], ['Truyện khen', 'Plot praises'], ['Khớp?', 'Match?']], rows: [
    [['BioShock (theo Hocking)', 'BioShock (per Hocking)'], ['Lo cho sức mạnh của mình', 'Looking after your own power'], ['Quên mình giúp Atlas', 'Selflessly helping Atlas'], ['Ngược', 'Clash']],
    [['Celeste', 'Celeste'], ['Ngã thì thử lại ngay, không bị phạt', 'Fall and retry at once, no penalty'], ['Tha thứ cho mình và đi tiếp', 'Forgive yourself and go on'], ['Khớp', 'Match']],
    [['Papers, Please', 'Papers, Please'], ['Làm đúng quy định để có tiền', 'Following the rules for pay'], ['Giữ được lòng người dưới chế độ hà khắc', 'Staying human under a harsh regime'], ['Khớp, vì chọn bên nào cũng đau', 'Match, as either side hurts']],
    [['Undertale', 'Undertale'], ['Giết thì lên cấp, tha thì mở được kết tốt nhất', 'Killing raises your level, sparing opens the best ending'], ['Lòng thương', 'Mercy'], ['Khớp, và dùng chính cấp độ để hỏi lại bạn', 'Match, and it turns levels against you']],
  ] },
  { k: 'p', t: ['Chú ý dòng Undertale. Nhân vật giải thích rằng LV không phải “level” mà là “LOVE”, viết tắt của mức độ bạo lực. Con số bạn quen mừng khi tăng bỗng thành lời buộc tội.', 'Look at Undertale. A character explains that LV is not “level” but “LOVE”, short for level of violence. The number you used to celebrate becomes an accusation.'] },
  { k: 'vd', h: ['Khi một nút bấm kể cả câu chuyện', 'When one button tells the story'], t: [
    ['Trong **Brothers: A Tale of Two Sons** (2013), mỗi cần điều khiển là một người anh em. Suốt game, người em sợ nước nên phải bám vào anh để bơi.', 'In **Brothers: A Tale of Two Sons** (2013), each stick controls one brother. The younger fears water, so he always clings to the elder to swim.'],
    ['Cuối game người anh đã mất. Người em đứng trước con sông. Bấm nút của em thì em chùn lại. Chỉ khi bạn bấm **nút của người anh**, em mới bơi được.', 'Near the end the elder is dead. The younger stands at a river. His own button makes him shy away. Only when you press **the elder brother’s button** does he swim.'],
    ['Không lời thoại, không phim cắt cảnh. Ngón tay của bạn hiểu trước cả đầu óc.', 'No dialogue, no cutscene. Your finger understands before your mind does.'],
  ] },

  { k: 'them', b: [
    { k: 'h', t: ['Truyện nảy sinh: trò chơi diễn ra trong đầu', 'Emergent stories happen in the mind'] },
    { k: 'p', t: ['Tynan Sylvester, tác giả RimWorld, viết năm 2013 rằng giá trị của game nằm ở **mô hình mà nó dựng lên trong đầu người chơi**. Mô phỏng chạy bên trong mà người chơi không nhận ra thì gần như vô giá trị.', 'Tynan Sylvester, creator of RimWorld, wrote in 2013 that a game’s whole value lies in **the mental model it projects into the player’s mind**. Simulation that players never notice is nearly worthless.'] },
    { k: 'p', t: ['Ông nhắc đến **apophenia**, thói quen thấy ý nghĩa trong những thứ rời rạc. Người chơi The Sims kể chuyện ghen tuông và trả thù, dù game không hề mô phỏng cảm xúc đó. Bộ não người chơi là đồng tác giả miễn phí của bạn.', 'He points to **apophenia**, our habit of seeing meaning in scattered data. Sims players tell tales of jealousy and revenge that the game never modelled. The player’s brain is your free co-writer.'] },
    { k: 'bang', head: [['Muốn truyện nảy sinh thì', 'For emergent stories'], ['Ví dụ', 'Example']], rows: [
      [['Đặt tên và cho nhớ', 'Give names and memories'], ['Con mèo tên Muối, đi khập khiễng từ trận cháy năm ngoái', 'A cat called Salt, limping since last year’s fire']],
      [['Cho thấy nguyên nhân', 'Show causes'], ['“Muối không tới: hôm qua bạn quên cho ăn”', '“Salt did not come: you forgot to feed her”']],
      [['Để chi tiết vô hại', 'Add harmless detail'], ['Muối thích nằm trên máy giặt', 'Salt likes the washing machine']],
      [['Cho hệ thống va nhau', 'Let systems collide'], ['Mất điện, hết thuốc và Muối đẻ con cùng một đêm', 'A blackout, no medicine and Salt’s kittens on one night']],
    ] },
    { k: 'p', t: ['Dòng thứ ba Sylvester gọi là **hair complexity**: chi tiết không ảnh hưởng tới hệ thống nào khác nên rẻ, mà vẫn thêm màu sắc.', 'Sylvester calls the third row **hair complexity**: detail that affects no other system, so it is cheap yet adds flavour.'] },
    { k: 'h', t: ['Danh sách kiểm tra một không gian kể chuyện', 'A checklist for story spaces'] },
    { k: 'p', t: ['Rút từ các kỹ thuật trong bài nói của Worch và Smith, viết lại thành câu hỏi:', 'Drawn from techniques in Worch and Smith’s talk, rewritten as questions:'] },
    { k: 'list', items: [
      ['Người chơi có đoán được **thứ tự** các việc đã xảy ra không?', 'Can players work out the **order** of events?'],
      ['Căn phòng có nhắc lại **chủ đề lớn** của game không?', 'Does the room echo the game’s **larger theme**?'],
      ['Nó cho biết thêm gì về **một con người cụ thể**?', 'What does it reveal about **a specific person**?'],
      ['Người chơi có làm được điều căn phòng **gợi ý** không? Vẽ cái cửa thì mở được, hoặc cho thấy rõ là không.', 'Can players do what the room **suggests**? A door should open or clearly not.'],
      ['Thế giới có ghi lại **việc người chơi làm** không? Vết đạn, đồ vỡ, dấu chân.', 'Does the world record **what the player did**? Bullet holes, broken things, footprints.'],
      ['Người chơi có dịp **quay lại** và thấy nơi đó đã đổi không?', 'Will players **return** and see it changed?'],
    ] },
    { k: 'h', t: ['Đặt manh mối cho người chơi vội', 'Placing clues for players in a hurry'] },
    { k: 'p', t: ['Người chơi không nhìn hết căn phòng. Chia manh mối thành ba lớp, để ai cũng hiểu đủ mà người tìm kỹ được nhiều hơn:', 'Players never see everything. Layer your clues so everyone gets enough and careful players get more:'] },
    { k: 'list', num: true, items: [
      ['**Không thể bỏ lỡ:** nằm trên đường đi, có ánh sáng. Cửa cuốn khóa từ bên trong, tấm đệm sau quầy.', '**Unmissable:** on the path, lit. The shutter locked from inside, the mattress.'],
      ['**Nhìn quanh là thấy:** kệ thuốc trống, xấp tiền trên quầy.', '**Seen by looking around:** the bare shelf, the cash on the counter.'],
      ['**Dành cho người tò mò:** đếm được 11 ống tiêm, còn tấm lịch treo tường bị gạch đúng 11 ngày.', '**For the curious:** 11 syringes, and a wall calendar with exactly 11 days crossed out.'],
    ] },
    { k: 'p', t: ['Truyện chính chỉ được phụ thuộc vào lớp 1. Thử bằng cách cho người chơi đi qua một lần, rồi hỏi: “Ở đây đã xảy ra chuyện gì?”.', 'The main plot may rely only on layer 1. Test it: let someone walk through once, then ask “What happened here?”.'] },
    { k: 'hoi', q: ['Đội bạn mô phỏng tâm trạng của 200 dân làng bằng 30 chỉ số ẩn. Người chơi thử nói “dân làng đi lung tung”. Theo Sylvester, vấn đề là gì?', 'You simulate 200 villagers with 30 hidden mood stats. Testers say “they wander randomly”. What is wrong, per Sylvester?'], o: [['Cần thêm chỉ số', 'Needs more stats'], ['Mô phỏng không đi vào mô hình trong đầu người chơi', 'The simulation never reaches the player’s mental model'], ['Cần nhiều dân làng hơn', 'Needs more villagers']], a: 1, e: ['Bớt chỉ số, và cho thấy nguyên nhân: “Cô Ba đóng cửa vì giận bạn”.', 'Cut stats and show causes: “Ba shut her door because she is angry with you”.'] },
  ] },
  { k: 'lam', h: ['Thực hành: căn phòng không chữ', 'Practice: a room without words'], steps: [
    ['Viết một câu: ở đây đã xảy ra chuyện gì, theo thứ tự ba việc.', 'Write one sentence: what happened here, as three events in order.'],
    ['Chọn năm đồ vật. Mỗi món phải chứng minh một trong ba việc đó. Không dùng chữ viết.', 'Choose five props. Each must prove one of the events. No written text.'],
    ['Vẽ sơ đồ hoặc dựng bằng khối, chia manh mối thành ba lớp.', 'Sketch it or block it out, with clues in three layers.'],
    ['Cho ba người xem 60 giây, hỏi chuyện gì đã xảy ra. Hai người đúng thứ tự là đạt.', 'Show three people for 60 seconds and ask what happened. Two correct orders is a pass.'],
  ] },
];
export default lecture;
