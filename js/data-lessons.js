/* SubelJapan — Lộ trình bài học */
window.SJ = window.SJ || {};
(function (SJ) {
  const ch = s => Array.from(s);
  const K = s => ch(s).map(SJ.toKata).join('');
  const kyoon = arr => arr.map(SJ.toKata);
  const Y1 = ['きゃ','きゅ','きょ','しゃ','しゅ','しょ','ちゃ','ちゅ','ちょ','にゃ','にゅ','にょ','ひゃ','ひゅ','ひょ'];
  const Y2 = ['みゃ','みゅ','みょ','りゃ','りゅ','りょ','ぎゃ','ぎゅ','ぎょ','じゃ','じゅ','じょ','びゃ','びゅ','びょ','ぴゃ','ぴゅ','ぴょ'];

  const kanaRows = [
    ['あいうえお','5 nguyên âm','Năm nguyên âm là "xương sống" của mọi âm tiếng Nhật. Đọc là a – i – ư – ê – ô nhé!'],
    ['かきくけこ','Hàng K','Ghép "k" với 5 nguyên âm là ra ka – ki – ku – ke – ko. Dễ như ăn bánh!'],
    ['さしすせそ','Hàng S','Chú ý し đọc là "shi" (gần "si"), chứ không phải "xi" đâu nha~'],
    ['たちつてと','Hàng T','Hàng này có 2 bạn đặc biệt: ち (chi) và つ (tsu). Cố lên!'],
    ['なにぬねの','Hàng N','Hàng N toàn chữ dễ thương: ねこ (con mèo) có ở đây nè'],
    ['はひふへほ','Hàng H','ふ đọc là "fu" — thổi nhẹ như thổi nến'],
    ['まみむめも','Hàng M','Hàng M ngọt ngào như もも (quả đào)'],
    ['やゆよわをん','Hàng Y, W & N','Chỉ có や ゆ よ, わ を và chữ ん đặc biệt — chữ duy nhất không có nguyên âm!'],
    ['らりるれろ','Hàng R','Âm R tiếng Nhật nằm giữa "r" và "l" — búng lưỡi nhẹ thôi nha.'],
  ];
  const kanaLesson = (script, i, row) => ({
    id: (script ==='hira'?'h':'k') + (i + 1),
    title: ch(script ==='hira'? row[0]: K(row[0])).join(' '),
    sub: row[1], type:'kana', items: ch(script ==='hira'? row[0]: K(row[0])), intro: row[2],
  });

  SJ.UNITS = [
    {
      id:'start', title:'Khởi động', jp:'はじめ', icon:'sprout', color:'#ff835f', desc:'Làm quen với tiếng Nhật trong 5 phút',
      lessons: [{ id:'intro', title:'Tiếng Nhật là gì?', sub:'3 bộ chữ & phát âm', type:'text', content:'intro', icon:'flag_jp' }],
    },
    {
      id:'hira', title:'Hiragana', jp:'ひらがな', icon:'sakura', color:'#ff6b9a', desc:'Bộ chữ mềm mại — nền móng của tiếng Nhật',
      lessons: kanaRows.map((r, i) => kanaLesson('hira', i, r)).concat([
        { id:'h10', title:'が ざ', sub:'Âm đục (1)', type:'kana', items: ch('がぎぐげござじずぜぞ'), intro:'Thêm hai chấm ゛ (ten-ten) là âm trở nên "đục": か → が, さ → ざ. Siêu dễ!' },
        { id:'h11', title:'だ ば', sub:'Âm đục (2)', type:'kana', items: ch('だぢづでどばびぶべぼ'), intro:'た → だ, は → ば. ぢ và づ đọc giống じ và ず nhưng rất hiếm gặp.' },
        { id:'h12', title:'ぱ ぴ ぷ ぺ ぽ', sub:'Âm bán đục', type:'kana', items: ch('ぱぴぷぺぽ'), intro:'Vòng tròn nhỏ ゜ (maru) biến は thành ぱ — âm "p" bật hơi vui tai' },
        { id:'h13', title:'きゃ しゃ ちゃ', sub:'Âm ghép (1)', type:'kana', items: Y1, intro:'Chữ cột i + ゃゅょ viết nhỏ → đọc liền một hơi: き + ゃ = きゃ (kya).' },
        { id:'h14', title:'みゃ りゃ じゃ', sub:'Âm ghép (2)', type:'kana', items: Y2, intro:'Phần còn lại của âm ghép. Bạn đã biết quy tắc rồi, giờ chỉ cần luyện thôi!' },
        { id:'h15', title:'っ & trường âm', sub:'Quy tắc đặc biệt', type:'text', content:'special', icon:'music' },
        { id:'h16', title:'Trùm Hiragana', sub:'Bài kiểm tra tổng', type:'test', pool:'hira-all', count: 20, icon:'crown' },
      ]),
    },
    {
      id:'kata', title:'Katakana', jp:'カタカナ', icon:'bolt', color:'#45a3ff', desc:'Bộ chữ góc cạnh cho từ nước ngoài',
      lessons: kanaRows.map((r, i) => kanaLesson('kata', i, r)).concat([
        { id:'k10', title:'ガ ザ', sub:'Âm đục (1)', type:'kana', items: ch(K('がぎぐげござじずぜぞ')), intro:'Quy tắc y hệt Hiragana: カ → ガ, サ → ザ.' },
        { id:'k11', title:'ダ バ', sub:'Âm đục (2)', type:'kana', items: ch(K('だぢづでどばびぶべぼ')), intro:'Có ベトナム (Việt Nam) ở bài này nè' },
        { id:'k12', title:'パ ピ プ ペ ポ', sub:'Âm bán đục', type:'kana', items: ch(K('ぱぴぷぺぽ')), intro:'パンダ (gấu trúc) đang chờ bạn' },
        { id:'k13', title:'キャ シャ チャ', sub:'Âm ghép (1)', type:'kana', items: kyoon(Y1), intro:'Giống Hiragana: キ + ャ = キャ (kya).' },
        { id:'k14', title:'ミャ リャ ジャ', sub:'Âm ghép (2)', type:'kana', items: kyoon(Y2), intro:'Gần xong Katakana rồi! ジュース (nước ép) cho bạn nè' },
        { id:'k15', title:'ファ ティ ー', sub:'Âm ngoại lai', type:'kana', items: SJ.KANA.kata.ext.map(o => o.k), intro:'Âm mới cho từ nước ngoài — có cả フォー (phở) nữa đó! Dấu ー dùng để kéo dài âm.', pre:'kataext' },
        { id:'k16', title:'Trùm Katakana', sub:'Bài kiểm tra tổng', type:'test', pool:'kata-all', count: 20, icon:'crown' },
      ]),
    },
    {
      id:'vocab', title:'Từ vựng & Giao tiếp', jp:'ことば', icon:'speech', color:'#20bf8a', desc:'Những từ đầu tiên để nói chuyện',
      lessons: [
        { id:'v1', title:'Chào hỏi', sub:'あいさつ', type:'vocab', topic:'greet', icon:'wave_hand', intro:'Những câu chào bạn dùng mỗi ngày. Lưu ý: こんにちは đọc là "konnichiwa" nha!' },
        { id:'v2', title:'Số đếm', sub:'かず', type:'vocab', topic:'number', icon:'numbers', intro:'Đếm từ 1 đến 10 rồi tới 10.000. Số 4 và 7 có 2 cách đọc, ở đây dùng cách phổ biến nhất.' },
        { id:'v3', title:'Gia đình', sub:'かぞく', type:'vocab', topic:'family', icon:'family', intro:'Bố mẹ, anh chị em, ông bà — có さん là cách gọi lịch sự.' },
        { id:'v4', title:'Đồ ăn', sub:'たべもの', type:'vocab', topic:'food', icon:'sushi', intro:'Phần ngon nhất! Có cả phở フォー nữa' },
        { id:'v5', title:'Động vật', sub:'どうぶつ', type:'vocab', topic:'animal', icon:'paw', intro:'Sở thú dễ thương của Mochi' },
        { id:'v6', title:'Màu sắc', sub:'いろ', type:'vocab', topic:'color', icon:'palette', intro:'Thế giới đầy màu sắc! いろ nghĩa là màu.' },
        { id:'v7', title:'Thời gian', sub:'じかん', type:'vocab', topic:'time', icon:'alarm', intro:'Hôm nay, ngày mai và 4 mùa ở Nhật.' },
        { id:'v8', title:'Đồ vật', sub:'もの', type:'vocab', topic:'thing', icon:'backpack', intro:'Đồ dùng hằng ngày, trường lớp và thầy trò.' },
        { id:'v9', title:'Tính từ', sub:'けいようし', type:'vocab', topic:'adj', icon:'love', intro:'Để khen: かわいい! おいしい!' },
        { id:'v10', title:'Động từ', sub:'どうし', type:'vocab', topic:'verb', icon:'walk', intro:'Động từ dạng lịch sự ます — dùng được ngay!' },
        { id:'v11', title:'Cơ thể', sub:'からだ', type:'vocab', topic:'body', icon:'body', intro:'Từ đầu tới chân! はな (mũi) đọc giống はな (hoa) đó, nghe câu là đoán được nha. あし là cả chân lẫn bàn chân.' },
        { id:'v12', title:'Nghề nghiệp', sub:'しごと', type:'vocab', topic:'job', icon:'doctor', intro:'Giới thiệu nghề của mình thật dễ: わたしは かいしゃいんです。 Nói về người khác thì lịch sự hơn bằng おいしゃさん (bác sĩ), てんいんさん (nhân viên cửa hàng) nha.' },
        { id:'v13', title:'Thời tiết', sub:'てんき', type:'vocab', topic:'weather', icon:'cloudsun', intro:'Người Nhật hay mở lời bằng thời tiết: いい てんきですね! (Trời đẹp quá nhỉ!). Hôm nay mưa thì nói: きょうは あめです。 Nhớ nha: は ở đây đọc là wa.' },
        { id:'v14', title:'Phương tiện', sub:'のりもの', type:'vocab', topic:'vehicle', icon:'train', intro:'Muốn nói đi bằng gì thì thêm で (nghĩa là “bằng”): でんしゃで いきます。 (Tôi đi bằng tàu điện.) Đi bộ thì nói あるいて いきます。 Còn しんかんせん là tàu siêu tốc nổi tiếng của Nhật đó!' },
        { id:'v15', title:'Quần áo', sub:'ふく', type:'vocab', topic:'clothes', icon:'tshirt', intro:'Mặc đồ trong tiếng Nhật có nhiều động từ lắm: áo thì きます (Tシャツを きます), quần, váy, tất thì はきます (ズボンを はきます), mũ thì かぶります (ぼうしを かぶります). Nhớ nha: を ở đây đọc là o.' },
        { id:'v16', title:'Địa điểm', sub:'まち', type:'vocab', topic:'town', icon:'town', intro:'Muốn hỏi chỗ nào ở đâu thì nói: ぎんこうは どこですか。 (Ngân hàng ở đâu ạ?). Đi đến đâu thì thêm へ: こうえんへ いきます。 (Tôi đi công viên.) Nhớ nha: は đọc là wa, へ đọc là e.' },
      ],
    },
    {
      id:'kanji', title:'Kanji nhập môn', jp:'かんじ', icon:'torii', color:'#f08c00', desc:'Chữ Hán dễ ợt nhờ âm Hán Việt',
      lessons: [
        { id:'j1', title:'一 二 三', sub:'Số đếm', type:'kanji', items: ch('一二三四五六七八九十'), icon:'numbers', intro:'Kanji số đếm — mấy chữ đầu chỉ là… que tính! Dễ chưa nè' },
        { id:'j2', title:'日 月 火', sub:'Ngày trong tuần', type:'kanji', items: ch('日月火水木金土'), icon:'calendar', intro:'7 chữ này cũng là 7 ngày trong tuần: Nhật – Nguyệt – Hoả – Thuỷ – Mộc – Kim – Thổ!' },
        { id:'j3', title:'人 口 目', sub:'Con người', type:'kanji', items: ch('人口目耳手足力女男子'), icon:'person', intro:'Con người & cơ thể — chữ nào cũng giống hình thật luôn.' },
        { id:'j4', title:'上 下 中', sub:'Vị trí & kích thước', type:'kanji', items: ch('上下中大小左右本'), icon:'compass', intro:'Trên, dưới, trong, to, nhỏ… và chữ 本 trong 日本 (Nhật Bản).' },
        { id:'j5', title:'山 川 花', sub:'Thiên nhiên', type:'kanji', items: ch('山川田天気雨花空'), icon:'mountain', intro:'Núi sông, mưa hoa và bầu trời' },
        { id:'j6', title:'学 生 先', sub:'Trường học', type:'kanji', items: ch('学生先年名何今友'), icon:'school', intro:'先生 (TIÊN SINH) = giáo viên, 学生 (HỌC SINH) = học sinh. Hán Việt quá đỉnh!' },
        { id:'j7', title:'百 千 円', sub:'Tiền & giờ', type:'kanji', items: ch('百千万円時分半'), icon:'n10000', intro:'Đọc giá tiền và xem giờ như người Nhật' },
        { id:'j8', title:'東 西 南 北', sub:'Phương hướng & vị trí', type:'kanji', items: ch('東西南北外前後間'), icon:'map', intro:'Đông – Tây – Nam – Bắc, trong – ngoài, trước – sau. Nhìn biển ở nhà ga Nhật: 東口 là cửa đông, 西口 là cửa tây đó! Còn 午前 là buổi sáng, 午後 là buổi chiều.' },
        { id:'j9', title:'父 母 行 来', sub:'Gia đình & đi lại', type:'kanji', items: ch('父母行来出入休見'), icon:'family', intro:'父 (bố), 母 (mẹ) và các động từ đi lại: 行く đi, 来る đến, 出る ra, 入る vào. Nhìn biển nhà ga: 入口 là lối vào, 出口 là lối ra!' },
        { id:'j10', title:'食 飲 読 書', sub:'Hoạt động hằng ngày', type:'kanji', items: ch('食飲話語読書聞買'), icon:'book', intro:'Ăn 食べる, uống 飲む, nói 話す, đọc 読む, viết 書く, nghe 聞く, mua 買う — cả ngày của bạn trong 8 chữ! Và 日本語 là tiếng Nhật đó.' },
        { id:'j11', title:'高 安 新 古', sub:'Tính chất & thời gian', type:'kanji', items: ch('毎週午白高安新古長'), icon:'tag', intro:'Đi mua sắm cần ngay: 高い đắt, 安い rẻ, 新しい mới, 古い cũ, 長い dài. Thêm 毎日 mỗi ngày, 今週 tuần này nữa!' },
        { id:'j12', title:'店 駅 道 車', sub:'Nơi chốn & đi lại', type:'kanji', items: ch('店駅道社会電車校'), icon:'train', intro:'Ra phố là gặp ngay: 店 cửa hàng, 駅 nhà ga, 道 con đường. Đi 電車 tàu điện hay 車 ô tô tới 会社 công ty, 学校 trường học. Hán Việt: ĐIỆN XA = 電車 đó!' },
        { id:'j13', title:'朝 昼 春 冬', sub:'Thời gian trong ngày & bốn mùa', type:'kanji', items: ch('朝昼夜夕春夏秋冬'), icon:'sakura', intro:'Sáng 朝, trưa 昼, chiều tối 夕, đêm 夜 — và bốn mùa 春 xuân, 夏 hạ, 秋 thu, 冬 đông. Hán Việt y hệt tiếng Việt luôn! 七夕 (THẤT TỊCH) là lễ ngày 7/7 đó.' },
        { id:'j14', title:'魚 肉 犬 鳥', sub:'Đồ ăn, con vật & nơi ở', type:'kanji', items: ch('魚肉米茶牛犬鳥町'), icon:'fish', intro:'Đi chợ là gặp: 魚 cá, 肉 thịt, 米 gạo, お茶 trà. Con vật thân quen: 牛 bò, 犬 chó, 鳥 chim. Ghép lại: 牛肉 là thịt bò, 焼き鳥 là gà nướng xiên. Còn 町 là thị trấn nơi bạn ở đó!' },
        { id:'j15', title:'多 少 強 弱', sub:'Tính chất đối nghĩa', type:'kanji', items: ch('少多早近遠強弱明'), icon:'sun', intro:'Học theo cặp ngược nghĩa cho dễ nhớ: 多い nhiều ↔ 少ない ít, 近い gần ↔ 遠い xa, 強い mạnh ↔ 弱い yếu. Thêm 早い sớm và 明るい sáng sủa nữa. Mẹo nhỏ: 明 = 日 mặt trời + 月 mặt trăng, còn 明日 (ngày mai) đọc đặc biệt là あした đó!' },
        { id:'j16', title:'色 赤 音 歌', sub:'Màu sắc, âm nhạc & cơ thể', type:'kanji', items: ch('色赤青黒音楽歌体'), icon:'palette', intro:'色 là màu sắc: 赤い đỏ, 青い xanh, 黒い đen. Thêm 音 âm thanh, 楽しい vui, 歌 bài hát — ghép 音 + 楽 thành 音楽 âm nhạc! Cuối cùng là 体 cơ thể. Mẹo vui: em bé 赤ちゃん đỏ hỏn nên mới gọi là "bé đỏ" đó.' },
        { id:'j17', title:'立 待 言 思', sub:'Động từ hay dùng', type:'kanji', items: ch('立待作使言思持自'), icon:'hand', intro:'8 động từ dùng hằng ngày: 立つ đứng, 待つ chờ, 作る làm, 使う dùng, 言う nói, 思う nghĩ, 持つ cầm. Thêm 自分 chính mình nữa! Mẹo nhỏ: 待 và 持 cùng có 寺 (chùa) — chân đi (彳) tới chùa thì chờ, tay (扌) mang tới chùa thì cầm. Nhớ nhé: ちょっと 待って ください = Chờ một chút nhé!' },
      ],
    },
    {
      id:'grammar', title:'Ngữ pháp siêu dễ', jp:'ぶんぽう', icon:'puzzle', color:'#9b7bff', desc:'Ghép từ thành câu đầu tiên',
      lessons: [
        { id:'g1', title:'A は B です', sub:'Tôi là…', type:'text', content:'g1', icon:'sparkle' },
        { id:'g2', title:'Câu hỏi か', sub:'Hỏi & trả lời', type:'text', content:'g2', icon:'question' },
        { id:'g3', title:'これ それ あれ', sub:'Cái này, cái kia', type:'text', content:'g3', icon:'arrow_r' },
        { id:'g4', title:'Trợ từ の', sub:'Của ai?', type:'text', content:'g4', icon:'gift' },
        { id:'g5', title:'Tự giới thiệu', sub:'じこしょうかい', type:'text', content:'g5', icon:'wave_hand' },
        { id:'g6', title:'Động từ ます', sub:'Ăn, uống, đi…', type:'text', content:'g6', icon:'walk' },
      ],
    },
  ];

  SJ.LESSONS = [];
  SJ.LESSON_MAP = {};
  SJ.UNITS.forEach(u => u.lessons.forEach(l => { l.unit = u.id; SJ.LESSONS.push(l); SJ.LESSON_MAP[l.id] = l; }));

  /** Danh sách "khoá" (item key) mà bài học dạy */
  SJ.lessonKeys = function (l) {
    if (l.type ==='kana') return l.items.slice();
    if (l.type ==='vocab') return SJ.VOCAB[l.topic].map(o => o.key);
    if (l.type ==='kanji') return l.items.map(k =>'j:' + k);
    return [];
  };
})(window.SJ);
