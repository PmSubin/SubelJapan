/* SubelJapan — Lộ trình ngữ pháp từ cơ bản đến nâng cao (#/talk/levels)
 * Xếp mọi bài Nói & Ngữ pháp (SJ.TALK_L) theo độ khó, không theo chủ đề: bậc 1 là câu "A là B",
 * bậc cuối là ngữ pháp N4. Mỗi bài phải nằm trong đúng MỘT bậc (bot kiểm tra báo "Còn thiếu" nếu sót).
 * Thêm bài Nói mới thì thêm id của nó vào bậc hợp với độ khó.
 */
window.SJ = window.SJ || {};
(function (SJ) {
  SJ.TALK_LEVELS = [
    { id: 'b1', jlpt: 'N5', icon: 'wave_hand', title: 'Câu đầu tiên', jp: 'はじめの いっぽ',
      desc: 'Chào hỏi, "A là B", hỏi "phải không?", nói "không phải", giới thiệu bản thân và gia đình, tên là… 〜と いいます.',
      lessons: ['g1', 'g17', 'g18', 'g19', 'g50', 'g2', 'g3', 'g4', 'g20', 'g21', 'g71', 'g84', 'g72', 'g83', 'g100', 'g101'] },
    { id: 'b2', jlpt: 'N5', icon: 'gift', title: 'Đồ vật & chỉ trỏ', jp: 'これ・それ・あれ',
      desc: 'Cái này / cái đó, của ai, cái nào, màu gì, tiếng Nhật gọi là gì.',
      lessons: ['g5', 'g22', 'g6', 'g81', 'g70', 'g23', 'g51'] },
    { id: 'b3', jlpt: 'N5', icon: 'shop', title: 'Số, giờ & mua sắm', jp: 'かず・じかん',
      desc: 'Đếm số, hỏi giá, đếm đồ vật, mấy giờ, thứ mấy, ngày tháng, từ… đến…, trước hạn… までに, giá theo gói 〜で, mỗi thứ 〜ずつ, chỉ 〜だけ.',
      lessons: ['g24', 'g8', 'g52', 'g82', 'g99', 'g25', 'g26', 'g69', 'g30', 'g31', 'g32', 'g49', 'g67', 'g53', 'g97'] },
    { id: 'b4', jlpt: 'N5', icon: 'map', title: 'Có gì, ở đâu', jp: 'あります・います',
      desc: 'Ở đâu, có… không (あります / います), trên dưới trong ngoài, bên phải bên trái, kể vài thứ 〜や 〜など.',
      lessons: ['g7', 'g27', 'g29', 'g28', 'g80', 'g98'] },
    { id: 'b5', jlpt: 'N5', icon: 'run_happy', title: 'Động từ ます', jp: '〜ます・〜ました',
      desc: 'Ăn uống, đi đâu, đi bằng gì, làm bằng dụng cụ gì, đã làm gì, rủ nhau, hẹn gặp, hay làm gì, mất bao lâu.',
      lessons: ['g9', 'g10', 'g34', 'g35', 'g33', 'g11', 'g12', 'g36', 'g102', 'g56', 'g55', 'g79', 'g54'] },
    { id: 'b6', jlpt: 'N5', icon: 'heart', title: 'Tính từ, thích & muốn', jp: 'おいしい・すき',
      desc: 'Ngon, đẹp, thế nào; trở nên…, quá…; thích, giỏi, muốn làm, muốn có, so sánh.',
      lessons: ['g13', 'g37', 'g38', 'g39', 'g57', 'g63', 'g77', 'g45', 'g47', 'g48', 'g16', 'g40', 'g14', 'g41', 'g58'] },
    { id: 'b7', jlpt: 'N5', icon: 'hand', title: 'Thể て', jp: '〜て ください',
      desc: 'Xin hãy…, đang làm, xin phép, nhờ lịch sự, làm xong rồi mới…, thử làm, kể việc liên tiếp.',
      lessons: ['g15', 'g42', 'g44', 'g43', 'g65', 'g68', 'g75', 'g89', 'g90'] },
    { id: 'b8', jlpt: 'N5', icon: 'books', title: 'Thể ない · từ điển · た', jp: '〜ない・〜る・〜た',
      desc: 'Xin đừng, phải làm, nên làm; có thể làm, sở thích; trước & sau khi; đã từng; lúc thì… lúc thì…; vì sao.',
      lessons: ['g59', 'g74', 'g86', 'g64', 'g76', 'g62', 'g66', 'g61', 'g73', 'g46'] },
    { id: 'b9', jlpt: 'N4', icon: 'speech', title: 'Câu dài & ý kiến', jp: '〜と おもいます',
      desc: 'Nói ý kiến, khi… thì…, dự định, phỏng đoán, trông có vẻ — nối nhiều ý thành câu dài.',
      lessons: ['g60', 'g78', 'g85', 'g87', 'g88'] },
    { id: 'b10', jlpt: 'N4', icon: 'gradcap', title: 'Nâng cao', jp: 'もっと じょうずに',
      desc: 'Nếu… thì, dù… vẫn, thể khả năng, thể ý chí, lỡ… mất rồi, cho & nhận, điều kiện ば・なら, làm sẵn ておく, nghe nói そうです, hình như ようです・みたいです, vậy mà のに, vừa… lại còn し, thể bị động られます, thể sai khiến させます, nhờ giúp てくれませんか・てもらえませんか, để mà ために・ように, chắc chắn là はずです, sắp / đang / vừa mới ところです, quyết định làm ことに します・ことに なります, có lẽ かもしれません, … cũng không sao ても かまいません, mong ai đó làm て ほしいです, dễ / khó やすい・にくい, giá mà ば よかった, đã làm được ように なります, nghe đồn らしい, cố gắng ように して います, định / cố làm ようと します, toàn là / vừa mới ばかり, may mà / mừng vì đã て よかった, trong lúc còn… うちに, bảo / nhắn ai làm gì ように いいます.',
      lessons: ['g91', 'g92', 'g93', 'g94', 'g95', 'g96', 'g103', 'g104', 'g105', 'g106', 'g107', 'g108', 'g109', 'g110', 'g111', 'g112', 'g113', 'g114', 'g115', 'g116', 'g117', 'g118', 'g119', 'g120', 'g121', 'g122', 'g123', 'g124', 'g125', 'g126', 'g127', 'g128', 'g129', 'g130', 'g131', 'g132', 'g133', 'g134', 'g135', 'g136', 'g137', 'g138', 'g139', 'g140', 'g141', 'g142', 'g143', 'g144', 'g145', 'g146', 'g147', 'g148', 'g149', 'g150', 'g151', 'g152', 'g153', 'g154', 'g155', 'g156', 'g157', 'g158', 'g159', 'g160', 'g161', 'g162', 'g163', 'g164', 'g165', 'g166', 'g167', 'g168', 'g169', 'g170', 'g171', 'g172'] },
  ];
})(window.SJ);
