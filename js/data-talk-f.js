/* SubelJapan — Nói & Ngữ pháp: chặng 13 «Nâng cao» (ngữ pháp N4, sau khi đã vững thể て / ない / た)
 *  - g91: Nếu… thì… 〜たら
 *  - g92: Dù… vẫn… 〜ても
 *  - g93: Làm được… thể khả năng 〜えます・〜られます
 *  - g94: Mình định… thể ý chí 〜ようと おもいます
 *  - g95: Lỡ… mất rồi 〜て しまいました
 *  - g96: Cho & nhận あげます・くれます・もらいます
 * Quy ước như các file data-talk-*.js: j tách cụm bằng "|", cách sau mỗi cụm (分かち書き), r cùng số cụm với j,
 * k là câu có Kanji; fill.tok là cụm cần điền; talk.a là số thứ tự câu mẫu hoặc [chữ, romaji, nghĩa].
 * Bài mới của chặng này nhớ thêm vào SJ.TALK_LEVELS (js/data-grammar.js) để hiện trong Lộ trình ngữ pháp.
 */
window.SJ = window.SJ || {};
(function (SJ) {
  SJ.TALK_L = SJ.TALK_L || {};
  Object.assign(SJ.TALK_L, {
    g91: {
      title: 'Nếu… thì…', jp: '〜たら', icon: 'rain',
      goal: 'Nói "nếu… thì…" và "khi… xong thì…" bằng 〜たら: nếu mưa thì không đi, về đến nhà thì gọi điện',
      pattern: { parts: [['Động từ / tính từ / danh từ ở thể た', 'v'], ['ら、', 'p', 'ra'], ['Việc sẽ làm / kết quả', 'n']], mean: 'Nếu (khi) … thì …' },
      points: [
        'Cách tạo cực dễ: lấy <b>thể た</b> rồi thêm <b class="jp">ら</b>. <span class="jp">ふった → ふった<b>ら</b></span>, <span class="jp">かえった → かえった<b>ら</b></span>, <span class="jp">たべた → たべた<b>ら</b></span>, <span class="jp">した → した<b>ら</b></span>.',
        'Tính từ い: bỏ い thêm <b class="jp">かったら</b> (<span class="jp">やすい → やす<b>かったら</b></span>). Tính từ な và danh từ: thêm <b class="jp">だったら</b> (<span class="jp">ひま → ひま<b>だったら</b></span>, <span class="jp">あめ → あめ<b>だったら</b></span>). Phủ định: <span class="jp">わからない → わから<b>なかったら</b></span>.',
        'Nghĩa 1 — <b>giả định "nếu"</b>: <span class="jp">あめが ふったら、いきません</span> = nếu trời mưa thì mình không đi.',
        'Nghĩa 2 — <b>"khi… xong thì…"</b> với việc chắc chắn sẽ xảy ra: <span class="jp">うちに かえったら、でんわします</span> = về đến nhà rồi mình gọi. Vế sau dùng được cả rủ rê, nhờ vả, mong muốn (<span class="jp">〜ませんか</span>, <span class="jp">〜て ください</span>, <span class="jp">〜たいです</span>).',
      ],
      tip: 'Người Nhật hay hẹn kiểu <span class="jp">ついたら、れんらくして ね</span> (đến nơi thì nhắn mình nha). Câu này dùng mỗi ngày với bạn bè và gia đình đó!',
      ex: [
        { j: 'あめが |ふったら、|いきません。', r: 'ame ga|futtara,|ikimasen', v: 'Nếu trời mưa thì mình không đi.', k: '雨が降ったら、行きません。' },
        { j: 'じかんが |あったら、|あそびに |きて ください。', r: 'jikan ga|attara,|asobi ni|kite kudasai', v: 'Nếu có thời gian thì đến nhà mình chơi nhé.', k: '時間があったら、遊びに来てください。' },
        { j: 'うちに |かえったら、|でんわします。', r: 'uchi ni|kaettara,|denwa shimasu', v: 'Về đến nhà rồi mình sẽ gọi điện.', k: '家に帰ったら、電話します。' },
        { j: 'やすかったら、|かいます。', r: 'yasukattara,|kaimasu', v: 'Nếu rẻ thì mình mua.', k: '安かったら、買います。' },
        { j: 'ひまだったら、|いっしょに |えいがを |みませんか。', r: 'hima dattara,|issho ni|eiga o|mimasen ka', v: 'Nếu rảnh thì cùng đi xem phim không?', k: '暇だったら、一緒に映画を見ませんか。' },
        { j: 'おかねが |あったら、|にほんへ |いきたいです。', r: 'okane ga|attara,|nihon e|ikitai desu', v: 'Nếu có tiền, mình muốn đi Nhật.', k: 'お金があったら、日本へ行きたいです。' },
        { j: 'わからなかったら、|せんせいに |きいて ください。', r: 'wakaranakattara,|sensei ni|kiite kudasai', v: 'Nếu không hiểu thì hãy hỏi thầy cô nhé.', k: '分からなかったら、先生に聞いてください。' },
        { j: 'えきに |ついたら、|おしえて ください。', r: 'eki ni|tsuitara,|oshiete kudasai', v: 'Đến ga rồi thì báo cho mình nhé.', k: '駅に着いたら、教えてください。' },
        { j: 'しゅくだいが |おわったら、|ゲームを |しても いいですよ。', r: 'shukudai ga|owattara,|geemu o|shite mo ii desu yo', v: 'Làm bài tập xong thì chơi game cũng được đó.', k: '宿題が終わったら、ゲームをしてもいいですよ。' },
        { j: 'あした |はれだったら、|ピクニックに |いきましょう。', r: 'ashita|hare dattara,|pikunikku ni|ikimashou', v: 'Nếu mai trời nắng thì mình đi dã ngoại nhé.', k: '明日晴れだったら、ピクニックに行きましょう。' },
      ],
      fill: [
        { ex: 0, tok: 1, wrong: ['ふるたら、', 'ふって、'], why: 'Thể た của <span class="jp">ふります</span> là <span class="jp">ふった</span>, thêm ら → <b class="jp">ふったら</b>. Không gắn ら vào thể từ điển (ふる).' },
        { ex: 3, tok: 0, wrong: ['やすいだったら、', 'やすいたら、'], why: 'Tính từ い: bỏ い rồi thêm <b class="jp">かったら</b>: <span class="jp">やすい → やすかったら</span>.' },
        { ex: 4, tok: 0, wrong: ['ひまかったら、', 'ひまたら、'], why: 'Tính từ な (ひま) và danh từ thêm <b class="jp">だったら</b>: <span class="jp">ひまだったら</span>.' },
        { ex: 6, tok: 0, wrong: ['わからないたら、', 'わかりませんたら、'], why: 'Phủ định: <span class="jp">わからない → わからなかった → <b>わからなかったら</b></span>.' },
        { ex: 2, tok: 1, wrong: ['かえりたら、', 'かえるたら、'], why: '<span class="jp">かえります</span> có thể た là <span class="jp">かえった</span> → <b class="jp">かえったら</b>.' },
      ],
      talk: [
        { q: 'あした あめが ふったら、どう しますか。', qr: 'ashita ame ga futtara, dou shimasu ka?', qv: 'Mai mà mưa thì bạn làm sao? — Bạn trả lời: nếu mưa thì không đi.', a: 0, wrong: [['あめが ふるたら、いきません。', 'ame ga furutara, ikimasen.'], ['あめが ふったら、いきました。', 'ame ga futtara, ikimashita.']] },
        { sit: 'Bạn rủ bạn Nhật: nếu rảnh thì cùng đi xem phim không?', a: 4, wrong: [['ひまかったら、いっしょに えいがを みませんか。', 'himakattara, issho ni eiga o mimasen ka?'], ['ひまだったら、いっしょに えいがを みましたか。', 'hima dattara, issho ni eiga o mimashita ka?']] },
        { sit: 'Bạn dặn bạn học mới: không hiểu thì cứ hỏi thầy cô nhé.', a: 6, wrong: [['わからないたら、せんせいに きいて ください。', 'wakaranaitara, sensei ni kiite kudasai.'], ['わかったら、せんせいに きいて ください。', 'wakattara, sensei ni kiite kudasai.']] },
        { sit: 'Bạn nhờ bạn Nhật đi cùng tàu: đến ga thì báo cho mình nhé.', a: 7, wrong: [['えきに つくたら、おしえて ください。', 'eki ni tsukutara, oshiete kudasai.'], ['えきに ついて、おしえましたか。', 'eki ni tsuite, oshiemashita ka?']] },
      ],
    },
    g92: {
      title: 'Dù… vẫn…', jp: '〜ても', icon: 'muscle',
      goal: 'Nói "dù… vẫn…", "dù… cũng không…" bằng 〜ても: dù mưa vẫn đi, dù khó cũng không bỏ cuộc',
      pattern: { parts: [['Động từ thể て / tính từ / danh từ', 'v'], ['も、', 'p', 'mo'], ['Vẫn… / cũng không…', 'n']], mean: 'Dù … thì vẫn …' },
      points: [
        'Động từ: <b>thể て + も</b>. <span class="jp">ふって → ふって<b>も</b></span>, <span class="jp">たべて → たべて<b>も</b></span>, <span class="jp">きいて → きいて<b>も</b></span>.',
        'Tính từ い: bỏ い thêm <b class="jp">くても</b> (<span class="jp">たかい → たか<b>くても</b></span>). Tính từ な và danh từ: thêm <b class="jp">でも</b> (<span class="jp">にちようび<b>でも</b></span>). Phủ định: <span class="jp">わからない → わから<b>なくても</b></span> (dù không hiểu).',
        '<b class="jp">いくら</b> / <b class="jp">なんかい</b> + 〜ても = "dù bao nhiêu / dù mấy lần cũng…": <span class="jp">いくら たべても、ふとりません</span>.',
        'Đối lập với <span class="jp">〜たら</span> (nếu… thì): <span class="jp">あめが ふったら、いきません</span> (mưa thì không đi) ↔ <span class="jp">あめが ふっても、いきます</span> (mưa vẫn đi).',
      ],
      tip: 'Câu động viên hay nhất khi học tiếng Nhật: <span class="jp">むずかしくても、あきらめないで！</span> — dù khó cũng đừng bỏ cuộc nha. Mỗi ngày một chút là sẽ giỏi thôi!',
      ex: [
        { j: 'あめが |ふっても、|いきます。', r: 'ame ga|futte mo,|ikimasu', v: 'Dù trời mưa mình vẫn đi.', k: '雨が降っても、行きます。' },
        { j: 'たかくても、|かいたいです。', r: 'takakute mo,|kaitai desu', v: 'Dù đắt mình vẫn muốn mua.', k: '高くても、買いたいです。' },
        { j: 'いくら |たべても、|ふとりません。', r: 'ikura|tabete mo,|futorimasen', v: 'Ăn bao nhiêu cũng không béo.', k: 'いくら食べても、太りません。' },
        { j: 'ねつが |あっても、|がっこうへ |いきました。', r: 'netsu ga|atte mo,|gakkou e|ikimashita', v: 'Dù bị sốt mình vẫn đi học.', k: '熱があっても、学校へ行きました。' },
        { j: 'にちようびでも、|はたらきます。', r: 'nichiyoubi demo,|hatarakimasu', v: 'Dù là chủ nhật mình vẫn đi làm.', k: '日曜日でも、働きます。' },
        { j: 'むずかしくても、|あきらめません。', r: 'muzukashikute mo,|akiramemasen', v: 'Dù khó mình cũng không bỏ cuộc.', k: '難しくても、あきらめません。' },
        { j: 'わからなくても、|だいじょうぶです。', r: 'wakaranakute mo,|daijoubu desu', v: 'Dù không hiểu cũng không sao đâu.', k: '分からなくても、大丈夫です。' },
        { j: 'なんかい |きいても、|わかりません。', r: 'nankai|kiite mo,|wakarimasen', v: 'Nghe mấy lần cũng không hiểu.', k: '何回聞いても、分かりません。' },
        { j: 'さむくても、|まいあさ |はしります。', r: 'samukute mo,|maiasa|hashirimasu', v: 'Dù lạnh mình vẫn chạy bộ mỗi sáng.', k: '寒くても、毎朝走ります。' },
        { j: 'こどもでも、|わかります。', r: 'kodomo demo,|wakarimasu', v: 'Ngay cả trẻ con cũng hiểu.', k: '子どもでも、分かります。' },
      ],
      fill: [
        { ex: 0, tok: 1, wrong: ['ふるても、', 'ふったら、'], why: 'Động từ thể て + も: <span class="jp">ふります → ふって → <b>ふっても</b></span> (dù mưa). <span class="jp">ふったら</span> lại là "nếu mưa".' },
        { ex: 1, tok: 0, wrong: ['たかいても、', 'たかいでも、'], why: 'Tính từ い: bỏ い thêm <b class="jp">くても</b>: <span class="jp">たかい → たかくても</span>.' },
        { ex: 4, tok: 0, wrong: ['にちようびても、', 'にちようびだっても、'], why: 'Danh từ (và tính từ な) thêm <b class="jp">でも</b>: <span class="jp">にちようびでも</span> = dù là chủ nhật.' },
        { ex: 6, tok: 0, wrong: ['わからないても、', 'わかりませんても、'], why: 'Phủ định: <span class="jp">わからない → <b>わからなくても</b></span> (bỏ い thêm くても như tính từ い).' },
      ],
      talk: [
        { sit: 'Bạn Nhật hỏi mai mưa thì bạn có đi không. Bạn nói: dù mưa mình vẫn đi.', a: 0, wrong: [['あめが ふるても、いきます。', 'ame ga furute mo, ikimasu.'], ['あめが ふっても、いきません。', 'ame ga futte mo, ikimasen.']] },
        { q: 'この かばん、たかいですよ。', qr: 'kono kaban, takai desu yo.', qv: 'Cái túi này đắt lắm đó. — Bạn nói: dù đắt mình vẫn muốn mua.', a: 1, wrong: [['たかいても、かいたいです。', 'takaite mo, kaitai desu.'], ['たかくて、かいたいです。', 'takakute, kaitai desu.']] },
        { sit: 'Bạn cùng học than tiếng Nhật khó quá. Bạn động viên: dù khó mình cũng không bỏ cuộc!', a: 5, wrong: [['むずかしいでも、あきらめません。', 'muzukashii demo, akiramemasen.'], ['むずかしくても、あきらめました。', 'muzukashikute mo, akiramemashita.']] },
        { sit: 'Bạn mới học lo vì chưa hiểu hết bài. Bạn trấn an: không hiểu cũng không sao đâu.', a: 6, wrong: [['わからないでも、だいじょうぶです。', 'wakaranai demo, daijoubu desu.'], ['わかっても、だいじょうぶですか。', 'wakatte mo, daijoubu desu ka?']] },
      ],
    },
    g93: {
      title: 'Làm được…', jp: '〜えます・〜られます', icon: 'star',
      goal: 'Nói mình làm được / không làm được gì bằng thể khả năng: nói được tiếng Nhật, không ăn được sashimi',
      pattern: { parts: [['Việc / thứ', 'n'], ['が', 'p', 'ga'], ['Động từ thể khả năng', 'v']], mean: 'Làm được … / không làm được …' },
      points: [
        '<b>Nhóm 1</b> (ます đứng sau âm "i"): đổi âm đó sang hàng "e": <span class="jp">はなします → はな<b>せ</b>ます</span>, <span class="jp">よみます → よ<b>め</b>ます</span>, <span class="jp">かきます → か<b>け</b>ます</span>, <span class="jp">とります → と<b>れ</b>ます</span>, <span class="jp">およぎます → およ<b>げ</b>ます</span>.',
        '<b>Nhóm 2</b> (たべます, みます, おきます…): bỏ ます thêm <b class="jp">られます</b>: <span class="jp">たべ<b>られます</b></span>, <span class="jp">おき<b>られます</b></span>. <b>Nhóm 3</b>: <span class="jp">します → <b>できます</b></span>, <span class="jp">きます → <b>こられます</b></span>.',
        'Thứ "làm được" thường đi với trợ từ <b class="jp">が</b> thay cho を: <span class="jp">にほんご<b>が</b> はなせます</span>. Phủ định: đổi ます → ません (<span class="jp">たべられません</span> = không ăn được).',
        'Cùng nghĩa với <span class="jp">〜ことが できます</span> đã học, nhưng ngắn và tự nhiên hơn khi nói chuyện.',
      ],
      tip: 'Hỏi <span class="jp">にほんごが はなせますか</span> thì người Nhật khiêm tốn hay đáp <span class="jp">すこしだけ…</span> (chỉ một chút thôi…) dù nói rất giỏi. Bạn cũng đáp vậy là rất "Nhật" luôn!',
      ex: [
        { j: 'にほんごが |すこし |はなせます。', r: 'nihongo ga|sukoshi|hanasemasu', v: 'Mình nói được một chút tiếng Nhật.', k: '日本語が少し話せます。' },
        { j: 'かんじが |よめますか。', r: 'kanji ga|yomemasu ka', v: 'Bạn đọc được Kanji không?', k: '漢字が読めますか。' },
        { j: 'さしみが |たべられません。', r: 'sashimi ga|taberaremasen', v: 'Mình không ăn được sashimi.', k: '刺身が食べられません。' },
        { j: 'ひらがなが |ぜんぶ |かけます。', r: 'hiragana ga|zenbu|kakemasu', v: 'Mình viết được hết Hiragana rồi.', k: 'ひらがなが全部書けます。' },
        { j: 'あした |こられますか。', r: 'ashita|koraremasu ka', v: 'Ngày mai bạn đến được không?', k: '明日来られますか。' },
        { j: 'わたしは |およげません。', r: 'watashi wa|oyogemasen', v: 'Mình không biết bơi.', k: '私は泳げません。' },
        { j: 'ここで |しゃしんが |とれます。', r: 'koko de|shashin ga|toremasu', v: 'Ở đây chụp ảnh được.', k: 'ここで写真が撮れます。' },
        { j: 'あさ |はやく |おきられません。', r: 'asa|hayaku|okiraremasen', v: 'Buổi sáng mình không dậy sớm được.', k: '朝早く起きられません。' },
        { j: 'ピアノが |ひけます。', r: 'piano ga|hikemasu', v: 'Mình chơi được đàn piano.', k: 'ピアノが弾けます。' },
        { j: 'うんてんが |できますか。', r: 'unten ga|dekimasu ka', v: 'Bạn lái xe được không?', k: '運転ができますか。' },
      ],
      fill: [
        { ex: 0, tok: 2, wrong: ['はなします。', 'はなられます。'], why: 'Nhóm 1: <span class="jp">はな<b>し</b>ます → はな<b>せ</b>ます</span> (đổi "i" sang "e"). <span class="jp">はなします</span> chỉ là "nói", chưa có nghĩa "nói được".' },
        { ex: 2, tok: 1, wrong: ['たべけません。', 'たべりません。'], why: 'Nhóm 2: bỏ ます thêm られます: <span class="jp">たべます → <b>たべられます</b></span>, phủ định <b class="jp">たべられません</b>.' },
        { ex: 3, tok: 2, wrong: ['かきられます。', 'かくます。'], why: 'Nhóm 1: <span class="jp">か<b>き</b>ます → か<b>け</b>ます</span> = viết được.' },
        { ex: 4, tok: 1, wrong: ['きられますか。', 'くられますか。'], why: 'Nhóm 3 đặc biệt: <span class="jp">きます → <b>こられます</b></span> (đến được). Nhớ riêng chữ này nha.' },
      ],
      talk: [
        { q: 'にほんごが はなせますか。', qr: 'nihongo ga hanasemasu ka?', qv: 'Bạn nói được tiếng Nhật không? — Bạn trả lời khiêm tốn: được một chút.', a: 0, wrong: [['にほんごが すこし はなされます。', 'nihongo ga sukoshi hanasaremasu.'], ['にほんごが すこし はなしません。', 'nihongo ga sukoshi hanashimasen.']] },
        { sit: 'Bạn Nhật mời bạn ăn sashimi nhưng bạn không ăn được đồ sống. Bạn nói:', a: 2, wrong: [['さしみが たべられます。', 'sashimi ga taberaremasu.'], ['さしみが たべりません。', 'sashimi ga taberimasen.']] },
        { sit: 'Bạn rủ bạn học mai đến nhà chơi và hỏi bạn ấy có đến được không:', a: 4, wrong: [['あした きられますか。', 'ashita kiraremasu ka?'], ['あした きませんでしたか。', 'ashita kimasen deshita ka?']] },
        { sit: 'Bạn khoe với Mochi: giờ mình viết được hết Hiragana rồi!', a: 3, wrong: [['ひらがなが ぜんぶ かきます。', 'hiragana ga zenbu kakimasu.'], ['ひらがなが ぜんぶ かかれます。', 'hiragana ga zenbu kakaremasu.']] },
      ],
    },
    g94: {
      title: 'Mình định…', jp: '〜ようと おもいます', icon: 'calendar',
      goal: 'Nói dự định bằng thể ý chí: mình định đi Nhật, định học mỗi ngày; và rủ thân mật "đi thôi!"',
      pattern: { parts: [['Việc định làm (động từ thể ý chí)', 'v'], ['と おもいます', 'e', 'to omoimasu']], mean: 'Mình định … / mình tính sẽ …' },
      points: [
        '<b>Nhóm 1</b>: đổi âm cuối thể từ điển sang hàng "o" rồi thêm う: <span class="jp">いく → い<b>こう</b></span>, <span class="jp">かう → か<b>おう</b></span>, <span class="jp">かく → か<b>こう</b></span>, <span class="jp">やすむ → やす<b>もう</b></span>, <span class="jp">かえる → かえ<b>ろう</b></span>.',
        '<b>Nhóm 2</b>: bỏ る thêm <b class="jp">よう</b>: <span class="jp">ねる → ね<b>よう</b></span>, <span class="jp">うける → うけ<b>よう</b></span>. <b>Nhóm 3</b>: <span class="jp">する → <b>しよう</b></span>, <span class="jp">くる → <b>こよう</b></span>.',
        '<b class="jp">〜ようと おもいます</b> = "mình định…" (ý định nói ra lúc này). <b class="jp">〜ようと おもって います</b> = đã định từ trước, vẫn đang ấp ủ. So với <span class="jp">〜つもりです</span>: つもり là quyết định chắc chắn hơn.',
        'Đứng một mình, thể ý chí là cách rủ <b>thân mật</b> của <span class="jp">〜ましょう</span>: <span class="jp">かえろう！</span> = về thôi!, <span class="jp">やすもう</span> = nghỉ chút nào. Chỉ dùng với bạn bè, người thân.',
      ],
      tip: 'Đầu năm người Nhật hay viết <span class="jp">ことしの もくひょう</span> (mục tiêu năm nay) bằng câu 〜ようと おもいます. Thử viết mục tiêu học tiếng Nhật của bạn xem: <span class="jp">まいにち すこし べんきょうしようと おもいます</span>!',
      ex: [
        { j: 'なつやすみに |にほんへ |いこうと |おもいます。', r: 'natsuyasumi ni|nihon e|ikou to|omoimasu', v: 'Nghỉ hè mình định đi Nhật.', k: '夏休みに日本へ行こうと思います。' },
        { j: 'あしたから |まいにち |べんきょうしようと |おもいます。', r: 'ashita kara|mainichi|benkyou shiyou to|omoimasu', v: 'Từ mai mình định học mỗi ngày.', k: '明日から毎日勉強しようと思います。' },
        { j: 'こんばん |はやく |ねようと |おもいます。', r: 'konban|hayaku|neyou to|omoimasu', v: 'Tối nay mình định ngủ sớm.', k: '今晩早く寝ようと思います。' },
        { j: 'あたらしい |パソコンを |かおうと |おもって います。', r: 'atarashii|pasokon o|kaou to|omotte imasu', v: 'Mình đang định mua máy tính mới.', k: '新しいパソコンを買おうと思っています。' },
        { j: 'いっしょに |かえろう！', r: 'issho ni|kaerou!', v: 'Cùng về thôi!', k: '一緒に帰ろう！' },
        { j: 'ちょっと |やすもう。', r: 'chotto|yasumou', v: 'Nghỉ một chút nào.', k: 'ちょっと休もう。' },
        { j: 'らいねん |にほんごの |しけんを |うけようと |おもいます。', r: 'rainen|nihongo no|shiken o|ukeyou to|omoimasu', v: 'Năm sau mình định thi tiếng Nhật.', k: '来年日本語の試験を受けようと思います。' },
        { j: 'ははに |てがみを |かこうと |おもいます。', r: 'haha ni|tegami o|kakou to|omoimasu', v: 'Mình định viết thư cho mẹ.', k: '母に手紙を書こうと思います。' },
        { j: 'じゃあ、|そろそろ |かえろうか。', r: 'jaa,|sorosoro|kaerou ka', v: 'Thôi, chắc mình về thôi nhỉ.', k: 'じゃあ、そろそろ帰ろうか。' },
        { j: 'にほんごで |にっきを |かこうと |おもって います。', r: 'nihongo de|nikki o|kakou to|omotte imasu', v: 'Mình đang định viết nhật ký bằng tiếng Nhật.', k: '日本語で日記を書こうと思っています。' },
      ],
      fill: [
        { ex: 0, tok: 2, wrong: ['いきようと ', 'いくと '], why: 'Nhóm 1: <span class="jp">いく → い<b>こう</b></span> (ku → kou). Thêm と おもいます → <b class="jp">いこうと おもいます</b>.' },
        { ex: 2, tok: 2, wrong: ['ねろうと ', 'ねるようと '], why: 'Nhóm 2: bỏ る thêm よう: <span class="jp">ねる → <b>ねよう</b></span>.' },
        { ex: 1, tok: 2, wrong: ['べんきょうしろうと ', 'べんきょうするようと '], why: 'Nhóm 3: <span class="jp">する → <b>しよう</b></span>, nên <span class="jp">べんきょうする → べんきょうしよう</span>.' },
        { ex: 3, tok: 2, wrong: ['かいようと ', 'かうと '], why: 'Nhóm 1 đuôi う: <span class="jp">かう → か<b>おう</b></span> (u → ou).' },
      ],
      talk: [
        { q: 'なつやすみは なにを しますか。', qr: 'natsuyasumi wa nani o shimasu ka?', qv: 'Nghỉ hè bạn làm gì? — Bạn nói: mình định đi Nhật.', a: 0, wrong: [['なつやすみに にほんへ いきようと おもいます。', 'natsuyasumi ni nihon e ikiyou to omoimasu.'], ['なつやすみに にほんへ いこうと おもいました か。', 'natsuyasumi ni nihon e ikou to omoimashita ka?']] },
        { sit: 'Học xong buổi tối, bạn rủ bạn thân thân mật: cùng về thôi!', a: 4, wrong: [['いっしょに かえりよう！', 'issho ni kaeriyou!'], ['いっしょに かえった！', 'issho ni kaetta!']] },
        { sit: 'Bạn kể dự định năm sau: định đi thi tiếng Nhật.', a: 6, wrong: [['らいねん にほんごの しけんを うけろうと おもいます。', 'rainen nihongo no shiken o ukerou to omoimasu.'], ['らいねん にほんごの しけんを うけようと おもいましたか。', 'rainen nihongo no shiken o ukeyou to omoimashita ka?']] },
        { sit: 'Đã khuya, bạn nói với bạn cùng phòng: tối nay mình định ngủ sớm.', a: 2, wrong: [['こんばん はやく ねろうと おもいます。', 'konban hayaku nerou to omoimasu.'], ['こんばん はやく ねましょうと おもいます。', 'konban hayaku nemashou to omoimasu.']] },
      ],
    },
    g95: {
      title: 'Lỡ… mất rồi', jp: '〜て しまいました', icon: 'teary',
      goal: 'Nói chuyện lỡ xảy ra, tiếc nuối (quên, làm mất, làm vỡ…) và việc đã làm xong hết bằng 〜て しまいました',
      pattern: { parts: [['Động từ thể て', 'v'], ['しまいました', 'e', 'shimaimashita']], mean: 'Lỡ … mất rồi / đã … xong hết' },
      points: [
        'Cách tạo: <b>thể て + しまいました</b>: <span class="jp">わすれて しまいました</span>, <span class="jp">なくして しまいました</span>, <span class="jp">わって しまいました</span>.',
        'Nghĩa 1 — <b>lỡ, tiếc nuối</b>: chuyện không mong muốn đã xảy ra. <span class="jp">さいふを なくして しまいました</span> = mình lỡ làm mất ví rồi (buồn ghê).',
        'Nghĩa 2 — <b>làm xong hết, trọn vẹn</b>: <span class="jp">ケーキを ぜんぶ たべて しまいました</span> = ăn sạch cả cái bánh rồi.',
        'Khi nói chuyện thân mật, người Nhật rút gọn: <span class="jp">〜て しまった → <b>〜ちゃった</b></span>, <span class="jp">〜で しまった → <b>〜じゃった</b></span>: <span class="jp">こぼしちゃった！</span>, <span class="jp">のんじゃった</span>.',
      ],
      tip: 'Làm mất đồ ở Nhật thì đến <span class="jp">こうばん</span> (đồn cảnh sát nhỏ) hỏi nha: người Nhật nhặt được ví, ô, điện thoại thường mang đến nộp, nên rất hay tìm lại được đó!',
      ex: [
        { j: 'さいふを |なくして |しまいました。', r: 'saifu o|nakushite|shimaimashita', v: 'Mình lỡ làm mất ví rồi.', k: '財布をなくしてしまいました。' },
        { j: 'しゅくだいを |わすれて |しまいました。', r: 'shukudai o|wasurete|shimaimashita', v: 'Mình lỡ quên bài tập mất rồi.', k: '宿題を忘れてしまいました。' },
        { j: 'ケーキを |ぜんぶ |たべて |しまいました。', r: 'keeki o|zenbu|tabete|shimaimashita', v: 'Mình lỡ ăn hết sạch cái bánh rồi.', k: 'ケーキを全部食べてしまいました。' },
        { j: 'でんしゃに |かさを |わすれて |しまいました。', r: 'densha ni|kasa o|wasurete|shimaimashita', v: 'Mình để quên ô trên tàu mất rồi.', k: '電車に傘を忘れてしまいました。' },
        { j: 'コップを |わって |しまいました。', r: 'koppu o|watte|shimaimashita', v: 'Mình lỡ làm vỡ cái cốc rồi.', k: 'コップを割ってしまいました。' },
        { j: 'ねぼうして |しまいました。', r: 'nebou shite|shimaimashita', v: 'Mình ngủ quên mất rồi.', k: '寝坊してしまいました。' },
        { j: 'この |ほんは |もう |よんで |しまいました。', r: 'kono|hon wa|mou|yonde|shimaimashita', v: 'Cuốn sách này mình đọc xong hết rồi.', k: 'この本はもう読んでしまいました。' },
        { j: 'かぜを |ひいて |しまいました。', r: 'kaze o|hiite|shimaimashita', v: 'Mình bị cảm mất rồi.', k: '風邪をひいてしまいました。' },
        { j: 'でんしゃに |のりおくれて |しまいました。', r: 'densha ni|noriokurete|shimaimashita', v: 'Mình lỡ chuyến tàu mất rồi.', k: '電車に乗り遅れてしまいました。' },
        { j: 'あ、|ジュースを |こぼしちゃった！', r: 'a,|juusu o|koboshichatta!', v: 'Á, lỡ làm đổ nước ép rồi!', k: 'あ、ジュースをこぼしちゃった！' },
      ],
      fill: [
        { ex: 0, tok: 1, wrong: ['なくしって ', 'なくて '], why: '<span class="jp">なくします → <b>なくして</b></span> (đuôi し đổi thành して). Rồi thêm しまいました.' },
        { ex: 4, tok: 1, wrong: ['わりて ', 'わいて '], why: '<span class="jp">わります</span> (làm vỡ) là nhóm 1 đuôi り → <b class="jp">わって</b>.' },
        { ex: 5, tok: 0, wrong: ['ねぼうしって ', 'ねぼうすて '], why: 'Nhóm 3: <span class="jp">ねぼうします → <b>ねぼうして</b></span>.' },
        { ex: 1, tok: 2, wrong: ['しまいましょう。', 'しまって。'], why: 'Kể chuyện đã lỡ xảy ra thì dùng quá khứ lịch sự <b class="jp">しまいました</b>.' },
      ],
      talk: [
        { q: 'どう したんですか。', qr: 'dou shita n desu ka?', qv: 'Có chuyện gì vậy? — Bạn trả lời: mình lỡ làm mất ví rồi.', a: 0, wrong: [['さいふを なくて しまいました。', 'saifu o nakute shimaimashita.'], ['さいふを なくして しまいましょう。', 'saifu o nakushite shimaimashou.']] },
        { sit: 'Đến lớp bạn mới nhớ ra để quên bài tập ở nhà. Bạn nói với thầy:', a: 1, wrong: [['しゅくだいを わすれて しまいます。', 'shukudai o wasurete shimaimasu.'], ['しゅくだいを わすれりて しまいました。', 'shukudai o wasurerite shimaimashita.']] },
        { sit: 'Bạn đến muộn vì ngủ quên. Bạn xin lỗi và giải thích:', a: 5, wrong: [['ねぼうして しまいましょう。', 'nebou shite shimaimashou.'], ['ねぼうしって しまいました。', 'nebou shitte shimaimashita.']] },
        { sit: 'Bạn lỡ tay làm vỡ cốc của bạn cùng phòng. Bạn nói:', a: 4, wrong: [['コップを わりて しまいました。', 'koppu o warite shimaimashita.'], ['コップを わって しまいたいです。', 'koppu o watte shimaitai desu.']] },
      ],
    },
    g96: {
      title: 'Cho & nhận', jp: 'あげます・くれます・もらいます', icon: 'gift',
      goal: 'Nói tặng ai cái gì, ai cho mình cái gì, mình nhận được gì — và nhờ người khác làm giúp bằng 〜て くれます・〜て もらいます',
      pattern: { parts: [['Người', 'n'], ['に', 'p', 'ni'], ['Món đồ', 't'], ['を', 'p', 'o'], ['あげます / もらいます', 'v']], mean: 'Cho (tặng) ai … / nhận từ ai …' },
      points: [
        '<b class="jp">あげます</b> = mình (hoặc ai đó) <b>cho người khác</b>, hướng ra ngoài: <span class="jp">ともだちに はなを あげました</span> = mình tặng hoa cho bạn.',
        '<b class="jp">くれます</b> = người khác <b>cho mình</b> (hoặc người nhà mình): <span class="jp">たなかさんが ほんを くれました</span> = anh Tanaka cho mình sách. Không bao giờ dùng くれます khi mình cho người khác.',
        '<b class="jp">もらいます</b> = mình <b>nhận</b> từ ai: <span class="jp">ははに とけいを もらいました</span> = mình được mẹ cho đồng hồ. Người cho đi với <b class="jp">に</b> (hoặc から).',
        'Thêm thể て để nói được giúp / giúp ai: <span class="jp">かって くれました</span> (mua cho mình), <span class="jp">おしえて もらいました</span> (được dạy cho), <span class="jp">てつだって あげました</span> (giúp người khác).',
      ],
      tip: 'Ở Nhật có lệ <span class="jp">おかえし</span>: nhận quà thì thường tặng lại một món nhỏ. Ngày 14/3 (White Day), con trai tặng lại quà cho người đã tặng sô-cô-la mình ngày Valentine đó!',
      ex: [
        { j: 'ともだちに |はなを |あげました。', r: 'tomodachi ni|hana o|agemashita', v: 'Mình đã tặng hoa cho bạn.', k: '友達に花をあげました。' },
        { j: 'ははに |とけいを |もらいました。', r: 'haha ni|tokei o|moraimashita', v: 'Mình được mẹ cho đồng hồ.', k: '母に時計をもらいました。' },
        { j: 'たなかさんが |ほんを |くれました。', r: 'tanaka-san ga|hon o|kuremashita', v: 'Anh Tanaka đã cho mình cuốn sách.', k: '田中さんが本をくれました。' },
        { j: 'たんじょうびに |なにを |もらいましたか。', r: 'tanjoubi ni|nani o|moraimashita ka', v: 'Sinh nhật bạn được tặng gì?', k: '誕生日に何をもらいましたか。' },
        { j: 'ちちが |じてんしゃを |かって |くれました。', r: 'chichi ga|jitensha o|katte|kuremashita', v: 'Bố đã mua xe đạp cho mình.', k: '父が自転車を買ってくれました。' },
        { j: 'ともだちに |にほんごを |おしえて |もらいました。', r: 'tomodachi ni|nihongo o|oshiete|moraimashita', v: 'Mình được bạn dạy tiếng Nhật cho.', k: '友達に日本語を教えてもらいました。' },
        { j: 'いもうとに |チョコレートを |あげます。', r: 'imouto ni|chokoreeto o|agemasu', v: 'Mình cho em gái sô-cô-la.', k: '妹にチョコレートをあげます。' },
        { j: 'せんせいが |じしょを |かして |くれました。', r: 'sensei ga|jisho o|kashite|kuremashita', v: 'Thầy giáo đã cho mình mượn từ điển.', k: '先生が辞書を貸してくれました。' },
        { j: 'この |ペンは |だれに |もらいましたか。', r: 'kono|pen wa|dare ni|moraimashita ka', v: 'Cây bút này bạn được ai cho vậy?', k: 'このペンは誰にもらいましたか。' },
        { j: 'ともだちの |しゅくだいを |てつだって |あげました。', r: 'tomodachi no|shukudai o|tetsudatte|agemashita', v: 'Mình đã giúp bạn làm bài tập.', k: '友達の宿題を手伝ってあげました。' },
      ],
      fill: [
        { ex: 1, tok: 2, wrong: ['くれました。', 'あげました。'], why: '<span class="jp">ははに</span> = từ mẹ, mình là người nhận → <b class="jp">もらいました</b>.' },
        { ex: 2, tok: 2, wrong: ['もらいました。', 'あげました。'], why: 'Người khác (たなかさん<b>が</b>) cho mình → <b class="jp">くれました</b>.' },
        { ex: 0, tok: 2, wrong: ['くれました。', 'もらいました。'], why: 'Mình cho người khác (ともだち<b>に</b>) → <b class="jp">あげました</b>.' },
        { ex: 4, tok: 2, wrong: ['かいて ', 'かりて '], why: '<span class="jp">かいます</span> (mua) → <b class="jp">かって</b>. (かいて là "viết", かりて là "mượn".)' },
      ],
      talk: [
        { q: 'たんじょうびに なにを もらいましたか。', qr: 'tanjoubi ni nani o moraimashita ka?', qv: 'Sinh nhật bạn được tặng gì? — Bạn trả lời: được mẹ cho đồng hồ.', a: 1, wrong: [['ははに とけいを くれました。', 'haha ni tokei o kuremashita.'], ['ははに とけいを あげました。', 'haha ni tokei o agemashita.']] },
        { sit: 'Bạn khoe với bạn Nhật: bố đã mua xe đạp cho mình.', a: 4, wrong: [['ちちが じてんしゃを かって もらいました。', 'chichi ga jitensha o katte moraimashita.'], ['ちちが じてんしゃを かって あげました。', 'chichi ga jitensha o katte agemashita.']] },
        { sit: 'Bạn kể: mình được bạn dạy tiếng Nhật cho.', a: 5, wrong: [['ともだちに にほんごを おしえて くれました。', 'tomodachi ni nihongo o oshiete kuremashita.'], ['ともだちに にほんごを おしえて あげました。', 'tomodachi ni nihongo o oshiete agemashita.']] },
        { sit: 'Bạn kể chuyện đã tặng hoa cho bạn thân hôm qua:', a: 0, wrong: [['ともだちに はなを くれました。', 'tomodachi ni hana o kuremashita.'], ['ともだちに はなを もらいました。', 'tomodachi ni hana o moraimashita.']] },
      ],
    },
  });
  SJ.TALK_UNITS && SJ.TALK_UNITS.push({
    id: 'tq13', title: 'Nâng cao', jp: 'もっと じょうずに', icon: 'gradcap', color: '#f2546b',
    desc: 'Ngữ pháp N4 khi đã vững thể て · ない · た: nếu… thì (たら), dù… vẫn (ても), làm được (thể khả năng), định làm (thể ý chí), lỡ… mất rồi (てしまう), cho & nhận',
    lessons: ['g91', 'g92', 'g93', 'g94', 'g95', 'g96'],
  });
})(window.SJ);
