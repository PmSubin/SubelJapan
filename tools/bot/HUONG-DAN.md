# Bot SubelJapan — hướng dẫn & danh sách việc

SubelJapan là web học tiếng Nhật cho người Việt mới bắt đầu. Trang web là JavaScript thuần chạy trên `window.SJ`, không có bước build. Đẩy lên nhánh `main` thì GitHub Actions tự đăng lên https://pmsubin.github.io/SubelJapan/.

## Bot kiểm tra tổng

```bash
npm ci
npx playwright install --with-deps chromium   # lần đầu
npm run bot          # tất cả: file + dữ liệu + vẽ thử mọi icon + mở mọi trang (máy tính & điện thoại) + bấm thử ngẫu nhiên + chơi hết các bài
npm run bot:nhanh    # bỏ phần chơi từng bài
```

Mỗi lần chạy, bot ghi báo cáo vào `tools/bot/BAO-CAO.md` (file này không đưa lên git). Báo cáo có 3 phần:
- **LỖI**: hiện sai hoặc hỏng chức năng. Phải sửa trước mọi việc khác. Có lỗi thì bot thoát với mã 1, GitHub hiện dấu đỏ.
- **Cảnh báo**: nên sửa.
- **Còn thiếu / chưa đủ**: việc cần bổ sung.

Bot cũng tự chạy trên GitHub Actions (`.github/workflows/bot.yml`) mỗi lần đẩy code và mỗi sáng 8 giờ giờ Việt Nam.

Phần soát dữ liệu nằm ở `tools/bot/audit.js` và chạy bên trong trang. Muốn bot kiểm thêm điều gì thì sửa file đó.

## Quy ước khi thêm / sửa nội dung

- **Phải đúng tiếng Nhật thật**:
  - Romaji theo Hepburn, chỉ dùng ký tự ASCII.
  - Trợ từ は đọc `wa`, を đọc `o`, へ đọc `e`.
  - Ngày tháng và số đếm đọc đúng biến âm (ついたち, はつか, さんびゃく, はっぴゃく…).
  - Không chắc thì đừng thêm.
- **Lời giải thích bằng tiếng Việt**: ngắn, thân thiện, dành cho người chưa biết gì. Giọng văn dễ thương giống các bài đang có.
- **Chữ Nhật trong câu mẫu viết cách theo cụm (分かち書き)**:
  - Có dấu cách sau mỗi cụm, ví dụ `わたしは がくせいです。`.
  - Không cách giữa の và です.
- **Phông chữ**:
  - Chữ Nhật hiển thị bằng Kiwi Maru (`--f-jp`) và Klee One (`--f-kana`). Hai phông này giữ nét tách như chữ viết tay: さ き り.
  - Không đổi sang phông gothic nối nét (Zen Maru Gothic, M PLUS, Noto Sans JP…).
- **Hình minh hoạ**:
  - Chỉ dùng tên icon đã có (`SJ.ICON_NAMES`), hoặc vẽ icon mới cùng phong cách bằng `SJ.addIcons({ ten: K => … })`.
  - Icon vẽ trên khung 48×48, nét viền `K.P(...)`, màu lấy từ `K.C.*`. Xem mẫu trong `js/icons.js` (apple, tomato, umbrella) và `js/ai.js`.
  - Không dùng emoji, không dùng ảnh ngoài.
- **Hình phải thật cute (kawaii)**: đồ ăn, đồ vật, thiên nhiên nên có mặt dễ thương (mắt có đốm sáng, miệng cười nhỏ, má hồng). Vẽ icon mới thì vẽ luôn mặt, hoặc thêm một dòng `[x, y, cỡ]` vào `FACES` trong `js/icons-kawaii.js` (đặt mặt vào phần thân trơn, tránh chi tiết).
- **Hình gợi nhớ cho mẹo nhớ** (`SJ.MNEMO_PIC` cuối `js/data-kana.js`): hình phải **khớp đúng câu mẹo nhớ** của chữ đó (mã hoá kép chữ + hình). Không có icon hợp thì vẽ icon mới theo câu mẹo, đừng ghép đại.
- **Phương pháp học**: giữ đúng các nguyên tắc ở trang #/how (`js/plan.js`): ôn ngắt quãng, tự kiểm tra, chữ + hình, học xen kẽ, viết tay, nói thành tiếng, ít mà đều, phản hồi ngay. Tính năng mới phải theo ít nhất một nguyên tắc.
- **Giao diện**: sáng, dễ thương, 2D, không làm menu tối hay 3D.
- **Màu theo giao diện**: có 14 giao diện (`SJ.THEMES` trong `js/app.js`, màu ở đầu `css/style.css`). Chỉ dùng biến màu (`var(--card)`, `var(--ink)`, `var(--pri)`…), không viết cứng màu nền. Quy tắc riêng cho giao diện tối viết bằng `[data-dark]` (không dùng `[data-theme="yoru"]`), vì có 4 giao diện tối. Đừng dùng `closest("[data-theme]")` hay `closest("[data-kfont]")` trong trình xử lý bấm: thẻ `<html>` cũng mang các thuộc tính này.
- **Đổi số phiên bản**: mỗi lần sửa file trong `js/` hoặc `css/`, tăng `?v=N` cho **mọi** file trong `index.html` (cùng một số). Thêm file js mới thì nhớ nạp nó trong `index.html`.
- **Không đổi cấu trúc dữ liệu đã lưu của người dùng** (`localStorage` `subeljapan_v1`) theo cách làm mất tiến độ học.
- **Commit**: lời nhắn bằng tiếng Việt, nói rõ đã thêm hay sửa gì. Không thêm dòng ghi công (Co-Authored-By…).

### Dữ liệu nằm ở đâu

| Nội dung | File | Dạng |
|---|---|---|
| Bảng chữ, từ ví dụ, chữ dễ nhầm | `js/data-kana.js` | `[chữ, romaji, đọc kiểu Việt, mẹo nhớ, từ, romaji từ, nghĩa, icon]`; `EXAMPLES`; `CONFUSE`, `CONFUSE_TIPS` |
| Từ vựng, Kanji, bài lý thuyết | `js/data-content.js` | `V.chủ_đề = [[từ, romaji, nghĩa, icon]]`; `KJ = [chữ, Hán Việt, nghĩa, On, Kun, mẹo, [[từ, đọc, romaji, nghĩa]]]`; `SJ.TEXT` |
| Lộ trình bài học | `js/data-lessons.js` | `SJ.UNITS` (bài kana / vocab / kanji / text / test) |
| Truyện, hội thoại, câu giao tiếp | `js/data-reading.js` | `SJ.STORIES` (cấp 1: chỉ Hiragana; cấp 2: thêm Katakana; cấp 3: Kanji có furigana `{漢字\|かな}`), `SJ.DIALOGUES`, `SJ.PHRASES` |
| Nói & Ngữ pháp (13 chặng, chặng 13 «Nâng cao» = N4) | `js/data-talk.js` (khung + `SJ.TALK_UNITS`), `js/data-talk-a…f.js` (các bài; bài N4 mới để ở `js/data-talk-f.js`) | Xem chú thích đầu `js/data-talk-e.js`. Mỗi bài cần ≥ 7 câu mẫu, ≥ 3 câu điền, ≥ 3 hội thoại. |

Thêm trò chơi mới: viết vào `js/games-more.js` theo mẫu 4 trò đang có, đăng ký bằng `SJ.games.add({ id, icon, name, desc, color }, root => ({ destroy }))` và dùng `SJ.games.kit` (setup, result, top, distinctBy, setKey). Giao diện để trong `css/games3.css`, chỉ dùng màu theo chủ đề (`var(--card)`, `var(--pri)`…) để giao diện tối cũng đẹp. Bot kiểm tra tự mở và bấm thử mọi trò có trong `SJ.games.list`.

Thêm một chủ đề từ vựng mới thì phải thêm cả bài học tương ứng trong `js/data-lessons.js` (`type: 'vocab'`, `topic: '…'`). Thêm Kanji mới thì phải xếp nó vào một bài `type: 'kanji'`.

## Danh sách việc dài hạn

Mỗi lần chạy, bot làm theo thứ tự ưu tiên:
1. Sửa LỖI.
2. Bổ sung mục trong "Còn thiếu" của báo cáo.
3. Làm mục chưa đánh dấu đầu tiên trong danh sách dưới đây, rồi đánh dấu `[x]` khi xong.

Có thể thêm việc mới vào cuối danh sách nếu thấy app còn thiếu.

- [x] Vẽ icon mới cho các từ ví dụ còn trống hình (đã xong ウール, はなぢ, ゾンビ, リャマ, ちょっと, ニョッキ, ヴェール, タトゥー — vẽ ở cuối `js/icons-mnemo.js`)
- [x] Thêm truyện đọc: mỗi cấp 1, 2, 3 có ít nhất 6 truyện (mỗi truyện ≥ 6 câu, ≥ 5 từ mới, 3 câu hỏi) — hiện: cấp 1 đủ 6, cấp 2 đủ 6 (thêm s17 ゆきだるま), cấp 3 đủ 6 (thêm s18 いっしゅうかん)
- [x] Thêm hội thoại tình huống cho đủ 12 bài (ở nhà ga, đi khám bệnh, hỏi đường, gọi điện, nhà hàng, khách sạn…) — đủ 12 (thêm d12 gửi đồ ở bưu điện, icon mới `letter`)
- [x] Chủ đề từ vựng mới: Cơ thể (からだ) — bài v11, 12 từ, 8 icon mới (body, head, kao, ear, nose, mouth, tummy, finger) ở cuối `js/icons-mnemo.js`
- [x] Chủ đề từ vựng mới: Nghề nghiệp (しごと) — bài v12, 12 từ, 4 icon mới (doctor, nurse, police, worker) ở cuối `js/icons-mnemo.js`
- [x] Chủ đề từ vựng mới: Thời tiết (てんき) — bài v13, 12 từ, 6 icon mới (cloudy, thunder, typhoon, sky, warm, uchiwa) ở cuối `js/icons-mnemo.js`
- [x] Chủ đề từ vựng mới: Phương tiện (のりもの) — bài v14, 12 từ, 8 icon mới (train, subway, shinkansen, bus, taxi, bicycle, motorbike, ticket) ở cuối `js/icons-mnemo.js`
- [x] Chủ đề từ vựng mới: Quần áo (ふく) — bài v15, 12 từ, 9 icon mới (tshirt, sweater, coat, skirt, dress, hat, socks, mitten, kimono) ở cuối `js/icons-mnemo.js`
- [x] Chủ đề từ vựng mới: Địa điểm trong thành phố (まち) — bài v16, 12 từ, 8 icon mới (town, konbini, bank, hospital, postoffice, library, park, cinema) ở cuối `js/icons-mnemo.js`
- [x] Kanji N5 bài mới: 東 西 南 北 外 前 後 間 — bài j8 (Phương hướng & vị trí)
- [x] Kanji N5 bài mới: 父 母 行 来 出 入 休 見 — bài j9
- [x] Kanji N5 bài mới: 食 飲 話 語 読 書 聞 買 — bài j10
- [x] Kanji N5 bài mới: 毎 週 午 白 高 安 新 古 長 — bài j11
- [x] Nói & Ngữ pháp: mỗi chặng có ít nhất 5 bài, bắt đầu từ chặng ít bài nhất — đã đủ 5: tq1 (thêm g50 Lời chúc mừng), tq2, tq3 (thêm g51 Màu gì?), tq4 (thêm g52 Đếm đồ vật ひとつ・ふたつ), tq5 (thêm g53 Ở tầng mấy? なんがい), tq6 (thêm g54 Mất bao lâu? 〜じかん・〜ふん), tq7 (thêm g55 Có hay làm không? よく・ときどき・あまり), tq8 (thêm g56 Đi để làm gì? 〜に いきます), tq9 (thêm g57 Người thế nào? どんな・〜くて・〜で), tq10 (thêm g58 Thích cái nào hơn? どちら・〜の ほうが・より・いちばん), tq11 (thêm g59 Xin đừng… 〜ないで ください), tq12 (thêm g60 Mình nghĩ là… 〜と おもいます). Bài mới để ở `js/data-talk-e.js`, id tiếp theo g61
- [x] Câu giao tiếp: mỗi nhóm có ít nhất 8 câu (đủ 6 nhóm × 8 câu)
- [x] Bài lý thuyết ngữ pháp (g1–g6): mỗi bài có ít nhất 5 câu bài tập nhỏ (mỗi bài đã có 6 câu)
- [x] Vẽ icon hình gợi nhớ cho các chữ còn thiếu (đủ 91 chữ cơ bản, hình vẽ riêng nằm ở `js/icons-mnemo.js`)
- [ ] Hình gợi nhớ cho âm đục / âm ghép nếu có mẹo nhớ riêng (hiện dùng chung mẹo của chữ gốc) — ghi chú 22/11: bảng DAKU/YOON trong `js/data-kana.js` chưa có câu mẹo riêng nào, nên mục này chờ khi có mẹo riêng
- [ ] Thêm mặt kawaii cho các icon đồ ăn / đồ vật còn lại nếu đặt được mặt gọn gàng (đã có: bánh kem, cốc nước, cốc bia, chồng sách, cái ghế, mảnh ghép; kem, pizza, dưa lưới, cốc trà, quà có nhiều chi tiết nên chưa gắn; ghi chú 23/11: đã thử tôm, hòm thư, rương, máy ảnh, cốc cà phê, cốc trà, ô, bắp cải — đều có vân/hoa văn ở giữa, mặt quá nhỏ hoặc đè chi tiết nên chưa gắn)
- [x] Thêm hội thoại tình huống nâng cao: ngân hàng, cắt tóc, mất đồ ở đồn cảnh sát (mỗi bài ≥ 10 câu) — d13 Mở tài khoản ở ngân hàng (12 câu), d14 Cắt tóc ở tiệm (13 câu, icon mới `scissors`), d15 Báo mất đồ ở đồn cảnh sát (13 câu); id tiếp theo d16
- [x] Kanji N5 bài mới: 店 駅 道 社 会 電 車 校 — bài j12 (Nơi chốn & đi lại)
- [x] Kanji N5 bài mới: 朝 昼 夜 夕 春 夏 秋 冬 — bài j13 (Thời gian trong ngày & bốn mùa)
- [x] Nói & Ngữ pháp: thêm bài thứ 6 cho các chặng (ví dụ: 〜たり〜たり, 〜ことが できます, 〜まえに / 〜てから), bài mới ở `js/data-talk-e.js` — đã có: tq8 (g61 〜たり 〜たり します), tq7 (g62 Trước & sau khi… 〜の まえに・〜の あとで), tq9 (g63 Trở nên… 〜く なります・〜に なります), tq10 (g64 Mình có thể… 〜ことが できます), tq11 (g65 Nhờ lịch sự hơn 〜て くださいませんか), tq12 (g66 Đã từng… chưa? 〜た ことが あります), tq6 (g67 Tuần trước, tháng này, năm sau せんしゅう・こんげつ・らいねん), tq5 (g68 Bạn sống ở đâu? 〜に すんで います・ちかい・とおい), tq4 (g69 Chọn đồ & thử đồ 〜を みせて ください・〜に します), tq3 (g70 Sách gì? Hàng nước nào? なんの・どこの), tq2 (g71 Bao nhiêu tuổi? なんさい・おいくつ・なんねんせい), tq1 (g72 Đến nhà người khác chơi おじゃまします・いらっしゃい・しつれいします) — đủ 12 chặng × 6 bài; id tiếp theo g73
- [x] Câu giao tiếp: thêm nhóm mới (ở khách sạn, ở bệnh viện, nói chuyện điện thoại), mỗi nhóm 8 câu — đã thêm 3 nhóm (icon key, hospital, phone), nay có 9 nhóm × 8 câu
- [x] Thêm hội thoại tình huống nâng cao khác: ở hiệu thuốc, thuê nhà, phỏng vấn làm thêm (mỗi bài ≥ 10 câu) — đã có: d16 Mua thuốc ở hiệu thuốc (13 câu, icon mới `medicine`), d17 Tìm thuê nhà ở văn phòng nhà đất (14 câu, icon `house`), d18 Phỏng vấn làm thêm ở cửa hàng tiện lợi (16 câu, icon `konbini`); id tiếp theo d19
- [x] Kanji N5 bài mới: 魚 肉 米 茶 牛 犬 鳥 町 — bài j14 (Đồ ăn, con vật & nơi ở)
- [x] Kanji N5 bài mới: 少 多 早 近 遠 強 弱 明 — bài j15 (Tính chất đối nghĩa)
- [x] Nói & Ngữ pháp: thêm bài thứ 7 cho các chặng (ví dụ: 〜て も いいですか, 〜なければ なりません, 〜ながら), bài mới ở `js/data-talk-e.js` — đã có: tq7 (g73 Vừa… vừa… 〜ながら), tq11 (g74 Phải làm… 〜なければ なりません・〜なくても いいです), tq8 (g75 Làm xong… rồi mới… 〜てから), tq10 (g76 Sở thích của bạn là gì? しゅみは 〜ことです), tq9 (g77 Quá… rồi! 〜すぎます), tq12 (g78 Khi… thì… 〜とき), tq6 (g79 Đã… chưa? もう 〜ましたか・まだです), tq5 (g80 Bên phải, bên trái, ở giữa みぎ・ひだり・あいだ・むかい), tq3 (g81 Cái nào? どれ・どの), tq4 (g82 Đếm tờ, cây, quyển 〜まい・〜ほん・〜さつ), tq1 (g83 Chào ở lớp học & chỗ làm thêm おつかれさまです・おさきに しつれいします), tq2 (g84 Gia đình tôi かぞくは なんにん？・ちち・おとうさん) — đủ 12 chặng × 7 bài; 〜ても いいですか đã có sẵn ở `js/data-talk-d.js` nên đừng làm lại; id tiếp theo g85
- [x] Câu giao tiếp: thêm nhóm mới (ở nhà ga / mua vé tàu, ở bưu điện, làm quen bạn mới), mỗi nhóm 8 câu — đã thêm 3 nhóm (icon ticket, postoffice, friends), nay có 12 nhóm × 8 câu
- [x] Thêm hội thoại tình huống đời sống khác: ở tiệm giặt là, đăng ký ở phường (しやくしょ), làm thẻ thành viên ở cửa hàng (mỗi bài ≥ 10 câu) — đã có: d19 Gửi đồ ở tiệm giặt khô (13 câu, icon `coat`), d20 Đăng ký cư trú ở しやくしょ (15 câu, icon `town`), d21 Làm thẻ tích điểm ポイントカード (16 câu, icon mới `pointcard` cuối `js/icons-mnemo.js`); id tiếp theo d22
- [x] Kanji bài mới: 色 赤 青 黒 音 楽 歌 体 — bài j16 (Màu sắc, âm nhạc & cơ thể, icon `palette`)
- [x] Nói & Ngữ pháp: thêm bài thứ 8 cho các chặng, bắt đầu từ chặng ít bài nhất (ý tưởng: 〜でしょう, 〜て みます, 〜ほうが いいです), bài mới ở `js/data-talk-e.js` — đã có: tq10 (g85 Mình định… 〜つもりです), tq11 (g86 Nên… thì hơn 〜た ほうが いいです・〜ない ほうが いいです), tq12 (g87 Chắc là… 〜でしょう), tq9 (g88 Trông có vẻ… 〜そうです), tq8 (g89 Thử làm xem… 〜て みます), tq7 (g90 Rồi… rồi… 〜て、〜て、〜ます), tq6 (g97 Trước hạn… 〜までに, xếp ở bậc b3), tq5 (g98 Có…, có… 〜や 〜など・なにも・だれも, bậc b4), tq4 (g99 Ba cái 500 yên, mỗi thứ một cái 〜で・〜ずつ・〜だけ, bậc b3), tq1 (g100 Nói lại giúp tôi もう いちど・ゆっくり おねがいします, bậc b1), tq2 (g101 Hãy gọi tôi là… 〜と いいます・〜と よんで ください, bậc b1), tq3 (g102 Làm bằng cái gì? 〜で・なにで, bậc b5) — đủ 12 chặng × 8 bài; id tiếp theo g103 (g91–g96 là bài N4 ở `js/data-talk-f.js`)
- [x] Câu giao tiếp: thêm nhóm mới (ở tiệm cắt tóc, ở trường học / lớp học, ở chỗ làm thêm), mỗi nhóm 8 câu — đã thêm 3 nhóm (icon scissors, school, worker), nay có 15 nhóm × 8 câu
- [x] Thêm hội thoại tình huống: mua điện thoại / làm SIM, mở thẻ thư viện, hẹn khám răng (mỗi bài ≥ 10 câu) — đã có: d22 Làm thẻ thư viện (16 câu, icon `library`), d23 Làm SIM điện thoại (18 câu, icon `phone`), d24 Gọi điện hẹn khám răng (17 câu, icon mới `tooth` cuối `js/icons-mnemo.js`); id tiếp theo d25
- [x] Kanji bài mới: 立 待 作 使 言 思 持 自 (động từ hay dùng) — bài j17 (icon `hand`)
- [x] Sửa câu điền chỗ trống trỏ lệch vị trí cụm (g56, g74, g85, g88 ×2: `tok` lệch 1 nên ô trống rơi vào trợ từ) và thêm kiểm tra trong `tools/bot/audit.js` (báo LỖI khi đáp án đúng là trợ từ mà đáp án sai đều là từ dài, hoặc ngược lại). Lưu ý khi viết `fill.tok`: đếm cụm từ 0 theo dấu `|` trong `j`
- **Lộ trình ngữ pháp từ cơ bản đến nâng cao** (`#/talk/levels`, dữ liệu `js/data-grammar.js` → `SJ.TALK_LEVELS`): 10 bậc xếp mọi bài Nói theo độ khó. Thêm bài Nói mới thì **phải** thêm id vào đúng một bậc hợp độ khó (bot báo "Còn thiếu" nếu sót). Bài N4 mới: thêm vào chặng `tq13` (cuối `js/data-talk-f.js`) và bậc `b10`.
- [ ] Ngữ pháp nâng cao (N4), mỗi lần 1 bài, id tiếp theo g158, đưa vào chặng tq13 và bậc b10 — đã xong: g103 〜ば・〜なら (điều kiện, icon `key`), g104 〜て おきます (làm sẵn, icon `suitcase`), g105 〜そうです nghe nói + 〜に よると (icon `ear`, có phân biệt với g88 «trông có vẻ»), g106 〜ようです・〜みたいです hình như (icon `magnifier`, có so sánh まるで〜の ようです), g107 〜のに vậy mà (icon `umbrella`, có phân biệt với ても và から/ので), g108 〜し、〜し liệt kê lý do (icon `note`, có phân biệt với 〜くて・〜で), g109 thể bị động 〜られます (icon `teacher`, có bị động vào đồ của mình あしを ふまれました và あめに ふられました), g110 thể sai khiến 〜させます (icon `family`, có 〜させて ください xin phép, phân biệt với bị động, người làm đi với に / を), g111 nhờ giúp & cảm ơn 〜て くれませんか・〜て もらえませんか・〜て いただけませんか (icon `friends`, đào sâu làm giúp: 3 mức nhờ vả, 〜て くれて ありがとう, tránh 〜て あげます với người trên → 〜ましょうか), g112 〜ために・〜ように để mà (icon `target`, có N の ために, なんの ために, phân biệt với 〜に いきます), g113 〜はずです chắc chắn là (icon `bulb`, có 〜た はずです, そんな はずは ありません, phân biệt với でしょう・そうです), g114 〜ところです sắp / đang / vừa mới (icon `clock`, có 〜る・〜て いる・〜た ところです và ところでした), g115 〜ことに します・〜ことに なります quyết định (icon `calendar`, có 〜ことに して います thói quen, 〜ことに なって います quy định, so với N に します), g116 kính ngữ cơ bản いらっしゃいます・めしあがります・おります (icon `teacher`, nâng người trên / hạ mình, めしあがって ください vs いただきます, bỏ さん khi nói về đồng nghiệp với khách), g117 khiêm nhường ngữ まいります・もうします・いたします (icon `worker`, xưng tên 〜と もうします không thêm さん, おねがい いたします・しつれい いたします, người nhà cũng hạ xuống, thông báo ở ga でんしゃが まいります), g118 kính ngữ おっしゃいます・ごらんに なります・なさいます (icon `speech`, có bảng đối chiếu với もうします・はいけん します・いたします, どう なさいましたか, なにに なさいますか), g119 kính ngữ dạng お〜に なります・お〜ください (icon `chair`, có ご〜ください với từ gốc Hán ごりよう・ごちゅうい, động từ có kính ngữ riêng thì không dùng công thức), g120 khiêm nhường お〜します・ご〜します (icon `suitcase`, có ngoại lệ おでんわ します, đề nghị giúp お〜しましょうか, おまち して おります, so sánh với お〜に なります), g121 câu hỏi lồng 〜か・〜か どうか (icon `question`, có bỏ だ với danh từ / tính từ な, không thêm どうか khi đã có từ để hỏi, 〜たら いいか), g122 〜かもしれません có lẽ (icon `cloudy`, danh từ / tính từ な bỏ だ, もしかしたら, かも thân mật, so độ chắc chắn với はずです・でしょう, từ chối khéo ちょっと むずかしい かもしれません), g123 〜ても かまいません … cũng không sao (icon `thumb`, có 〜なくても・〜でも・〜じゃ なくても かまいません, trả lời ええ、かまいませんよ / すみません、ちょっと…, いつでも かまいません), g124 〜て ほしいです mong ai đó làm (icon `star`, có 〜ないで ほしいです, phân biệt với 〜たい và N が ほしい, dùng cho thời tiết はれて ほしい, nhờ người trên thì đổi sang 〜て いただけませんか, 〜て ほしいんですけど… nói mềm), g125 〜やすい・〜にくい dễ / khó làm (icon `pen`, chia như tính từ い かきやすくて・わかりやすかった, dễ xảy ra われやすい・かぜを ひきやすい, にくい khác thể khả năng, phân biệt やすい = rẻ), g126 〜ば よかった giá mà… thì tốt rồi (icon `sorry`, có 〜なければ よかった tiếc vì đã lỡ làm, 〜ば よかったのに nói về người khác, không nói 〜ば いいでした, どう すれば よかったんですか), g127 〜ように なります đã làm được rồi (icon `sprout`, thể khả năng + ように なりました, thói quen mới たべる ように なりました, không làm được nữa 〜なく なりました, phân biệt với 〜く・〜に なります của g63), g128 〜らしいです nghe đồn / đúng chất (icon `tv`, danh từ / tính từ な ghép thẳng không thêm だ, so sánh そうです・ようです・らしい, N らしい ra dáng はるらしい てんき → はるらしく なりました, 〜らしいよ thân mật), g129 〜ように して います cố gắng giữ thói quen (icon `apple`, có 〜ない ように して います, hứa 〜ように します, dặn 〜ように して ください, so với ように なります và ことに して います), g130 〜ずに・〜ないで không… mà… (icon `walk`, ngoại lệ する → せずに・くる → こずに, ないで = thay vào đó, phân biệt 〜なくて lý do và 〜ないで ください), g131 〜はじめます・〜おわります・〜つづけます bắt đầu / xong / liên tục (icon `flag`, luôn dùng はじめる khi ghép, mưa tạnh = やみます không nói ふりおわりました, はじまる が / はじめる を, 〜だします bỗng), g132 〜まま cứ để nguyên (icon `tv`, 〜た まま không dùng thể từ điển / thể て, 〜ない まま việc còn dở, N の まま・なまの まま・むかしの まま, そのままで いいです・このまま まっすぐ, so với 〜ずに・〜ないで), g133 〜ば 〜ほど càng… càng… (icon `muscle`, động từ すれば するほど, tính từ い ければ〜い ほど, tính từ な なら〜な ほど, はやければ はやいほど いい, lỗi hay gặp よむと よむほど / よめば よめば), g134 〜たがって います ai đó đang muốn (icon `kid`, người thứ ba, N を ほしがって います luôn dùng を, thói quen 〜たがりません, cách nói khác 〜たいと いって いました), g135 〜ようと します định / cố làm (icon `sleep`, cố mà không được 〜ようと しましたが, đúng lúc sắp làm 〜ようと した とき, không chịu 〜ようと しません, phân biệt với 〜ようと おもいます・〜て みます), g136 〜ばかり toàn là / vừa mới (icon `game`, N ばかり bỏ を・が, 〜て ばかり います than phiền, 〜た ばかりです・〜た ばかりの N, 〜た ばかりなので, phân biệt với 〜た ところです của g114), g137 〜る ことが あります đôi khi có lúc (icon `bus`, 〜ない ことが あります, tính từ な + な / danh từ + の, ことも あります, phân biệt với 〜た ことが あります của g66), g138 〜って trích dẫn thân mật (icon `phone`, 〜って いって いました, danh từ / tính từ な thêm だ → あめだって, cuối câu = nghe nói, N って = … là gì, なんて いいましたか khác なんで), g139 〜と いう N tên là… (icon `book`, tự giới thiệu 〜と いう ものです, なんと いう N hỏi tên khác どんな, 〜だと いう はなし・メール・うわさ, 〜って いう N thân mật, どういう いみですか), g140 〜の ような N・〜みたいな N giống như… (icon `cat`, N の ように・N みたいに trước động từ / tính từ, nêu ví dụ すしや てんぷらの ような, まるで, どの ような・この ような, phân biệt với ようです hình như của g106 và ように để của g112), g141 〜く します・〜に します làm cho… (icon `scissors`, いい → よく します, きれい là tính từ な → きれいに, nhờ 〜く / 〜に して ください ở tiệm cắt tóc / mặc cả, phân biệt N が 〜く なります với N を 〜く します của g63), g142 〜て いきます・〜て きます đi rồi về / dần dần (icon `walk`, いって きます・かって きます, もって いく / もって くる, hướng chuyển động とんで いきました・はしって きました, 〜て きました thay đổi đến giờ / bắt đầu ふって きました, 〜て いきます từ nay về sau), g143 〜なさい bảo nhẹ (icon `family`, bỏ ます + なさい, bố mẹ / thầy cô bảo, lời dặn trong đề thi こたえなさい・えらびなさい, おかえりなさい・おやすみなさい, nhờ người trên thì dùng 〜て くださいませんか), g144 〜ば いいですか・〜たら いいですか hỏi nên làm thế nào (icon `map`, từ để hỏi + 〜ば いいですか, không có từ để hỏi = kiểm tra lại おせば いいですか, 〜たら いいですか thân mật, trả lời 〜ば いいですよ, phân biệt với 〜ば よかったですか), g145 Bao lâu một lần? 〜に 〜かい・〜おきに・〜ごとに (icon `train`, しゅうに いっかい・いちにちに さんかい, biến âm いっかい・ろっかい・はっかい・じゅっかい, じゅっぷん おきに, いちにち おきに = cách ngày khác いちにち ごとに = mỗi ngày, きせつ ごとに, hỏi なんかい・なんぷん おきに), g146 〜て あります đã được làm sẵn (icon `window`, kết quả của hành động cố ý, N が / N は + tha động từ thể て + あります, phân biệt まどが あいて います (tự động từ) với まどが あけて あります, so với 〜て おきます của g104, なんと かいて ありますか, もう よやくして あります), g147 〜と hễ… là… (icon `sakura`, thể từ điển / thể ない + と, chỉ máy móc ボタンを おすと, chỉ đường まっすぐ いくと, phát hiện 〜と、〜ました, tính từ な / danh từ + だと, vế sau không nhờ vả / rủ → dùng たら), g148 〜かた cách làm (icon `onigiri`, động từ bỏ ます + かた, を đổi thành の, する → しかた, えきへの いきかた, どう やって), g149 〜のは・〜のが・〜のを danh từ hoá động từ (icon `music`, thể từ điển / thể ない + の, のが すき・じょうず・はやい, のは むずかしい, のを わすれる・てつだう, みる・きく・きこえる chỉ dùng の, しゅみは 〜ことです chỉ dùng こと), g150 〜て よかったです mừng vì đã / may mà (icon `happy`, thể て + よかったです, 〜なくて よかった, tính từ よくて / しずかで, 〜て よかったですね mừng cho người khác, thân mật 〜て くれて よかった！, phân biệt với 〜ば よかった ở g126), g151 〜ないと いけません phải… cách nói hằng ngày (icon `alarm`, thể ない + と いけません, mềm hơn 〜なければ なりません của g74, 〜ないと だめです, thân mật bỏ いけません はやく ねないと。, hỏi 〜ないと いけませんか → 〜なくても いいですよ, phân biệt với 〜ては いけません = cấm), g152 〜ことは 〜が thì có… nhưng… (icon `sorry`, lặp lại cùng từ thể từ điển + ことは + thể lịch sự + が, quá khứ よんだ ことは よみましたが, tính từ い ghép thẳng / tính từ な giữ な, ある ことは ありますが, thân mật けど, trả lời khiêm tốn できる ことは できますけど, phân biệt với 〜た ことが あります và ある ことが あります), g153 〜ので vì… nên… lịch sự (icon `rain`, thể thường + ので, danh từ / tính từ な + なので không nói だので, quá khứ あめだったので, xin phép / xin nghỉ, bỏ lửng 〜ので… để từ chối khéo, 〜ですので ở thông báo, lý do cuối câu chỉ dùng 〜からです), g154 〜うちに trong lúc còn… / nhân lúc… (icon `ramen`, tính từ い ghép thẳng / tính từ な giữ な / danh từ + の / 〜て いる うちに, thể ない + うちに = kẻo… わすれない うちに・さめない うちに どうぞ, 〜て いる うちに = đang… thì lúc nào không hay, phân biệt với 〜まえに của g62); còn lần lượt (gợi ý): 〜て しまいました đã có ở g95 nên đừng làm lại; 〜ても 〜ても; 〜おきに / 〜ごとに đã có ở g145 nên đừng làm lại; 〜でしょうか đã có ở g87 nên đừng làm lại; 〜て いただけますか đã có ở g111 nên đừng làm lại; 〜て あります đã có ở g146 nên đừng làm lại; 〜と (điều kiện hễ… là…) đã có ở g147 nên đừng làm lại; 〜かた đã có ở g148 nên đừng làm lại; 〜のは / 〜のが / 〜のを đã có ở g149 nên đừng làm lại; 〜ながら đã có ở g73 nên đừng làm lại; 〜て よかったです đã có ở g150 nên đừng làm lại; 〜ないと いけません đã có ở g151 nên đừng làm lại; 〜ことは 〜が đã có ở g152 nên đừng làm lại; 〜ので đã có ở g153 nên đừng làm lại; 〜うちに đã có ở g154 nên đừng làm lại; 〜あいだ・〜あいだに đã có ở g155 (icon `house`) nên đừng làm lại; 〜ばあいは đã có ở g156 (icon `fire`, N の / động từ / tính từ い ghép thẳng / tính từ な + な, khác とき, N の ばあいは = còn với…) nên đừng làm lại; 〜しか 〜ません đã có ở g157 (icon `cake`, が・を biến mất, に・まで giữ lại trước しか, phân biệt với だけ) nên đừng làm lại; gợi ý tiếp: 〜ところに・〜ところへ (đúng lúc…), 〜て いる ところ を (đang… thì bị…)
- [ ] Viết từ (chính tả, tab «Viết từ» ở #/write): mỗi chủ đề từ vựng nên có ≥ 8 từ viết được bằng kana (không dấu ー) để luyện viết đủ nhiều
- [ ] Câu giao tiếp: thêm nhóm mới (ở hiệu thuốc, ở ngân hàng, mời & hẹn bạn đi chơi), mỗi nhóm 8 câu
- [ ] Thêm hội thoại tình huống: đi cắt kính / mua kính, gọi taxi, đổi hàng / trả hàng ở cửa hàng (mỗi bài ≥ 10 câu), id tiếp theo d25
- [ ] Kanji bài mới: 起 帰 売 歩 走 止 開 閉 (động từ chuyển động, bài j18) — kiểm tra trước xem chữ nào đã có trong KJ
