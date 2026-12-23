// Every text of the page, one block per language, and the choice of language. English terms follow the game's own
// table (Resources/Localization/en.json). In titles, "|" starts the golden part and "~" is a break without a space
// (Chinese, Japanese, Thai).
// el: the nine elements in page order; parts: ears / tail / mane / horns / wings of each element.
const TEXT = {
  vi: {
    own: 'Tiếng Việt', lang: 'Ngôn ngữ', sound: 'Âm thanh',
    title: 'UniPet – Đánh thức thần thú | Game nuôi thú cưng 3D', home: 'UniPet, về đầu trang', nav: ['Chín hệ', 'Tiến hóa', 'Trò chơi'],
    kicker: 'Nuôi thú cưng 3D trên điện thoại', h1: 'Đánh thức |thần thú',
    intro: 'Rất lâu về trước, mọi sinh vật vừa sinh ra đã được định sẵn số phận. Chỉ bé nhỏ này là không có trong lời tiên tri nào.',
    desc: 'Đón một bé mèo hay cún, chọn hệ tiến hóa và cùng bé giải cứu Thung lũng Hoa Đào.',
    seal: 'Giải ấn', cue: 'Cuộn để khám phá', s2: 'Kẻ mang lửa, kẻ gọi bão. Số phận ai cũng đã định sẵn.', s3: 'Cho đến một ngày, một sinh vật kỳ lạ xuất hiện.', explore: 'Khám phá chín hệ',
    which: 'Không ai biết bé thuộc hệ nào', scroll: 'Cuộn để đổi hệ', swipe: 'Vuốt để đổi hệ', then: 'Tiếp theo · Tiến hóa',
    slots: ['Tai', 'Đuôi', 'Bờm', 'Sừng', 'Cánh'], note: 'Hình vẽ đủ năm bộ phận của hệ. Mỗi bé mọc ba hoặc bốn, tùy nhánh bạn chọn.',
    el: ['Lửa', 'Nước', 'Cỏ', 'Gió', 'Đất', 'Băng', 'Sét', 'Ánh sáng', 'Bóng tối'],
    parts: ['Tai ngọn lửa|Đuôi lửa|Bờm lửa|Sừng than hồng|Cánh lông vũ lửa', 'Tai vây|Đuôi vây cá|Bờm sóng|Sừng san hô|Cánh vây', 'Tai lá|Đuôi dây leo|Bờm hoa|Gạc cây|Cánh lá', 'Tai lông vũ|Đuôi mây|Khăn gió|Sừng xoáy|Cánh lông vũ trắng', 'Tai đá|Đuôi chùy đá|Bờm pha lê|Sừng đá|Cánh hổ phách', 'Tai băng|Đuôi băng|Khăn tuyết|Sừng băng|Cánh pha lê', 'Tai tia sét|Đuôi tia sét|Bờm điện|Sừng tia sét|Cánh bão sét', 'Tai sáng|Đuôi tiên|Bờm mây sáng|Vương miện sáng|Cánh thiên thần', 'Tai bóng đêm|Đuôi khói|Bờm đêm|Sừng cong|Cánh dơi'],
    grow: 'Đến các vị thần cũng không thấy trước bé sẽ thành ai', level: 'Cấp',
    ages: [['Ấu thể', 'Cấp 5, quay để biết bé hợp hệ nào. Bé này hợp Lửa.'], ['Thiếu niên', 'Cấp 15, chọn Tai hoặc Đuôi.'], ['Trưởng thành', 'Cấp 25, chọn Bờm, Sừng, hoặc bộ phận đã để dành.'], ['Thăng hoa', 'Cấp 40, mọc Cánh, hoặc nhận cả hai bộ phận chưa chọn. Mọi bộ phận đã có đều lớn lên.']],
    four: 'Mỗi ngày bên bạn, bé lớn thêm một chút',
    games: [['Thung lũng Hoa Đào', 'Né bầy Hồ Bụi, chọn một ân huệ mỗi lần lên cấp, rồi giải ấn cho từng thần thú.'], ['Hành Trình Lên Mây', 'Canh nhịp đung đưa, thả từng tầng nhà cho thẳng và xây tới tận mây.'], ['Chạy Đi Bé Ơi', 'Chạm để nhảy qua thùng gỗ, bụi gai và gom sao dọc đường.'], ['Ngọc Hệ', 'Vuốt nối từ ba viên ngọc cùng hệ để chúng bừng sáng.']],
    bye: 'Câu trả lời nằm trong tay bạn', tag: 'Nuôi dưỡng bé cưng độc nhất của riêng bạn', foot: 'UniPet đang được phát triển và chưa phát hành. Hình trên trang là tranh minh họa, bản chơi thật có thể khác.',
    prev: 'Trang trước', next: 'Trang sau' },

  en: {
    own: 'English', lang: 'Language', sound: 'Sound',
    title: 'UniPet – Wake the Guardian Beasts | 3D pet game', home: 'UniPet, back to the start', nav: ['Elements', 'Evolution', 'Games'],
    kicker: 'Raise a 3D pet on your phone', h1: 'Wake the |Guardian Beasts',
    intro: 'Long ago, every creature was born with its fate already written. Only this little one appears in no prophecy.',
    desc: 'Adopt a kitten or a puppy, choose its element and free Peach Blossom Valley together.',
    seal: 'Break the seal', cue: 'Scroll to explore', s2: 'One held fire, one called storms. Every fate was written.', s3: 'Until one day, a strange little creature appeared.', explore: 'Meet the elements',
    which: 'Nobody knows its element', scroll: 'Scroll to change', swipe: 'Swipe to change', then: 'Next · Evolution',
    slots: ['Ears', 'Tail', 'Mane', 'Horns', 'Wings'], note: 'Shown with all five parts of its element. Each pet grows three or four, by the branch you choose.',
    el: ['Fire', 'Water', 'Grass', 'Wind', 'Earth', 'Ice', 'Thunder', 'Light', 'Dark'],
    parts: ['Flame Ears|Flame Tail|Flame Mane|Ember Horns|Flame Feather Wings', 'Fin Ears|Fin Tail|Wave Mane|Coral Horns|Fin Wings', 'Leaf Ears|Vine Tail|Flower Mane|Branch Antlers|Leaf Wings', 'Feather Ears|Cloud Tail|Wind Scarf|Spiral Horns|White Feather Wings', 'Stone Ears|Stone Mace Tail|Crystal Mane|Stone Horns|Amber Wings', 'Ice Ears|Ice Tail|Snow Scarf|Ice Horns|Crystal Wings', 'Bolt Ears|Bolt Tail|Electric Mane|Bolt Horns|Storm Wings', 'Shining Ears|Fairy Tail|Bright Cloud Mane|Shining Crown|Angel Wings', 'Night Ears|Smoke Tail|Night Mane|Curved Horns|Bat Wings'],
    grow: 'Not even the gods can see what it will become', level: 'Level',
    ages: [['Kid', 'At level 5, spin to find its element. This one found Fire.'], ['Teen', 'At level 15, choose Ears or Tail.'], ['Adult', 'At level 25, choose Mane, Horns or the part you saved.'], ['Ascended', 'At level 40, grow Wings or take both parts you passed up. Every part you have grows bigger.']],
    four: 'A little bigger with every day together',
    games: [['Peach Blossom Valley', 'Dodge the Dust Sprites, pick a boon at every level, and free each guardian beast.'], ['Into the Clouds', 'Watch the swing, drop each floor straight and build up to the clouds.'], ['Run, Pet, Run!', 'Tap to jump over crates and brambles, and gather stars on the way.'], ['Element Gems', 'Link three or more gems of one element and watch them light up.']],
    bye: 'The answer is in your hands', tag: 'Raise a one-of-a-kind pet of your very own', foot: 'UniPet is in development and not released yet. Pictures are illustrations; the real game may differ.',
    prev: 'Previous page', next: 'Next page' },

  'zh-Hans': {
    own: '简体中文', lang: '语言', sound: '声音',
    title: 'UniPet – 唤醒神兽 | 3D 宠物养成游戏', home: 'UniPet，返回开头', nav: ['九大属性', '进化', '玩法'],
    kicker: '手机上的 3D 宠物养成', h1: '唤醒~|神兽',
    intro: '很久以前，万物一出生，命运便已注定。唯独这个小家伙，不在任何预言之中。',
    desc: '领养一只小猫或小狗，选择进化属性，和它一起拯救桃花谷。',
    seal: '解除封印', cue: '滚动探索', s2: '有的身怀烈火，有的呼唤风暴，命运早已注定。', s3: '直到有一天，一个奇异的小生命出现了。', explore: '认识九大属性',
    which: '没人知道它是什么属性', scroll: '滚动切换属性', swipe: '滑动切换属性', then: '接下来 · 进化',
    slots: ['耳朵', '尾巴', '鬃毛', '角', '翅膀'], note: '图中展示该属性的全部五个部位。每只宠物会长出三到四个，由你选择的分支决定。',
    el: ['火', '水', '草', '风', '土', '冰', '雷', '光', '暗'],
    parts: ['火焰耳|火焰尾|火焰鬃|炭火角|火羽翼', '鳍耳|鱼鳍尾|浪花鬃|珊瑚角|鳍翼', '叶耳|藤蔓尾|花鬃|树枝角|叶翼', '羽耳|云尾|风之围巾|螺旋角|白羽翼', '岩耳|石锤尾|水晶鬃|岩角|琥珀翼', '冰耳|冰尾|雪围巾|冰角|水晶翼', '闪电耳|闪电尾|电光鬃|闪电角|雷暴翼', '光耳|仙灵尾|光云鬃|光之冠|天使翼', '夜影耳|烟尾|夜鬃|弯角|蝙蝠翼'],
    grow: '连众神也看不见它长大后的模样', level: '等级',
    ages: [['幼年', '5 级时转动转盘，看它与哪个属性相合。这只是火。'], ['少年', '15 级时，选择耳朵或尾巴。'], ['成年', '25 级时，选择鬃毛、角，或之前留下的部位。'], ['升华', '40 级时，长出翅膀，或获得两个未选的部位。已有的部位都会变大。']],
    four: '每天有你相伴，它都会长大一点',
    games: [['桃花谷', '躲开尘灵群，每次升级选择一个恩赐，逐一为神兽解除封印。'], ['云端之旅', '看准摆动的节奏，把每层小屋放正，一直盖到云端。'], ['快跑吧，~宝贝', '点击跳过木箱和荆棘，沿途收集星星。'], ['属性宝石', '滑动连接三颗以上同属性的宝石，让它们绽放光芒。']],
    bye: '答案就在你手中', tag: '养育独属于你的宠物', foot: 'UniPet 正在开发中，尚未发行。页面图片为插画，实际游戏可能有所不同。',
    prev: '上一页', next: '下一页' },

  'zh-Hant': {
    own: '繁體中文', lang: '語言', sound: '聲音',
    title: 'UniPet – 喚醒神獸 | 3D 寵物養成遊戲', home: 'UniPet，返回開頭', nav: ['九大屬性', '進化', '玩法'],
    kicker: '手機上的 3D 寵物養成', h1: '喚醒~|神獸',
    intro: '很久以前，萬物一出生，命運便已注定。唯獨這個小傢伙，不在任何預言之中。',
    desc: '領養一隻小貓或小狗，選擇進化屬性，和牠一起拯救桃花谷。',
    seal: '解除封印', cue: '捲動探索', s2: '有的身懷烈火，有的呼喚風暴，命運早已注定。', s3: '直到有一天，一個奇異的小生命出現了。', explore: '認識九大屬性',
    which: '沒人知道牠是什麼屬性', scroll: '捲動切換屬性', swipe: '滑動切換屬性', then: '接下來 · 進化',
    slots: ['耳朵', '尾巴', '鬃毛', '角', '翅膀'], note: '圖中展示該屬性的全部五個部位。每隻寵物會長出三到四個，由你選擇的分支決定。',
    el: ['火', '水', '草', '風', '土', '冰', '雷', '光', '暗'],
    parts: ['火焰耳|火焰尾|火焰鬃|炭火角|火羽翼', '鰭耳|魚鰭尾|浪花鬃|珊瑚角|鰭翼', '葉耳|藤蔓尾|花鬃|樹枝角|葉翼', '羽耳|雲尾|風之圍巾|螺旋角|白羽翼', '岩耳|石錘尾|水晶鬃|岩角|琥珀翼', '冰耳|冰尾|雪圍巾|冰角|水晶翼', '閃電耳|閃電尾|電光鬃|閃電角|雷暴翼', '光耳|仙靈尾|光雲鬃|光之冠|天使翼', '夜影耳|煙尾|夜鬃|彎角|蝙蝠翼'],
    grow: '連眾神也看不見牠長大後的模樣', level: '等級',
    ages: [['幼年', '5 級時轉動轉盤，看牠與哪個屬性相合。這隻是火。'], ['少年', '15 級時，選擇耳朵或尾巴。'], ['成年', '25 級時，選擇鬃毛、角，或之前留下的部位。'], ['昇華', '40 級時，長出翅膀，或獲得兩個未選的部位。已有的部位都會變大。']],
    four: '每天有你相伴，牠都會長大一點',
    games: [['桃花谷', '躲開塵靈群，每次升級選擇一個恩賜，逐一為神獸解除封印。'], ['雲端之旅', '看準擺動的節奏，把每層小屋放正，一直蓋到雲端。'], ['快跑吧，~寶貝', '點擊跳過木箱和荊棘，沿途收集星星。'], ['屬性寶石', '滑動連接三顆以上同屬性的寶石，讓它們綻放光芒。']],
    bye: '答案就在你手中', tag: '養育獨屬於你的寵物', foot: 'UniPet 正在開發中，尚未發行。頁面圖片為插畫，實際遊戲可能有所不同。',
    prev: '上一頁', next: '下一頁' },

  ja: {
    own: '日本語', lang: '言語', sound: 'サウンド',
    title: 'UniPet – 神獣を目覚めさせよう | 3Dペット育成ゲーム', home: 'UniPet、最初に戻る', nav: ['九つの属性', '進化', 'ゲーム'],
    kicker: 'スマホで楽しむ3Dペット育成', h1: '神獣を~|目覚めさせよう',
    intro: 'はるか昔、すべての生き物は生まれたときから運命が決まっていた。けれど、この子だけはどの予言にもいない。',
    desc: '子猫か子犬を迎えて属性を選び、いっしょに桃花の谷を救おう。',
    seal: '封印を解く', cue: 'スクロールして進む', s2: '炎を宿す者、嵐を呼ぶ者。運命はみな決まっていた。', s3: 'ある日、不思議な生き物が現れるまでは。', explore: '九つの属性を見る',
    which: 'この子の属性は、だれも知らない', scroll: 'スクロールで切り替え', swipe: 'スワイプで切り替え', then: '次へ・進化',
    slots: ['耳', 'しっぽ', 'たてがみ', '角', '翼'], note: '絵は属性の五つのパーツをすべて付けた姿です。実際に生えるのは、選んだ分岐により三つか四つです。',
    el: ['火', '水', '草', '風', '土', '氷', '雷', '光', '闇'],
    parts: ['炎の耳|炎のしっぽ|炎のたてがみ|残り火の角|炎の羽の翼', 'ヒレの耳|ヒレのしっぽ|波のたてがみ|珊瑚の角|ヒレの翼', '葉の耳|つるのしっぽ|花のたてがみ|枝の角|葉の翼', '羽の耳|雲のしっぽ|風のマフラー|らせんの角|白い羽の翼', '岩の耳|石槌のしっぽ|水晶のたてがみ|岩の角|琥珀の翼', '氷の耳|氷のしっぽ|雪のマフラー|氷の角|水晶の翼', '稲妻の耳|稲妻のしっぽ|電気のたてがみ|稲妻の角|雷雨の翼', '輝く耳|妖精のしっぽ|光雲のたてがみ|輝く冠|天使の翼', '夜の耳|煙のしっぽ|夜のたてがみ|曲がった角|コウモリの翼'],
    grow: '神々にも、この子の未来は見えない', level: 'レベル',
    ages: [['幼年期', 'レベル5でルーレットを回して属性を見つける。この子は火だった。'], ['少年期', 'レベル15で耳かしっぽを選ぶ。'], ['成年期', 'レベル25でたてがみ、角、または取っておいたパーツを選ぶ。'], ['昇華', 'レベル40で翼か、選ばなかった二つのパーツを得る。今あるパーツもすべて大きくなる。']],
    four: 'いっしょに過ごすたび、少しずつ大きく',
    games: [['桃花の谷', 'ホコリの精の群れをかわし、レベルアップごとに恩恵を選んで、神獣の封印を解こう。'], ['雲の上へ', '揺れに合わせて家をまっすぐ積み上げ、雲の上まで建てよう。'], ['走れ、~ペット！', 'タップで木箱や茨を飛び越え、星を集めよう。'], ['属性ジェム', '同じ属性のジェムを三つ以上なぞってつなぎ、輝かせよう。']],
    bye: '答えは、あなたの手の中に', tag: 'あなただけのペットを育てよう', foot: 'UniPetは開発中で、まだ配信していません。画像はイラストで、実際のゲームとは異なる場合があります。',
    prev: '前のページ', next: '次のページ' },

  ko: {
    own: '한국어', lang: '언어', sound: '사운드',
    title: 'UniPet – 신수를 깨워라 | 3D 펫 육성 게임', home: 'UniPet, 처음으로', nav: ['아홉 속성', '진화', '게임'],
    kicker: '스마트폰에서 즐기는 3D 펫 육성', h1: '신수를 |깨워라',
    intro: '아주 먼 옛날, 모든 생명은 태어날 때부터 운명이 정해져 있었어요. 이 작은 아이만은 어떤 예언에도 없었죠.',
    desc: '아기 고양이나 강아지를 데려와 속성을 고르고, 함께 복사꽃 골짜기를 구해 주세요.',
    seal: '봉인 풀기', cue: '스크롤해서 보기', s2: '불을 품은 자, 폭풍을 부르는 자. 운명은 모두 정해져 있었다.', s3: '어느 날, 신비한 생명이 나타나기 전까지는.', explore: '아홉 속성 보기',
    which: '이 아이의 속성은 아무도 몰라요', scroll: '스크롤해서 바꾸기', swipe: '밀어서 바꾸기', then: '다음 · 진화',
    slots: ['귀', '꼬리', '갈기', '뿔', '날개'], note: '그림은 속성의 다섯 부위를 모두 보여 줍니다. 실제로는 고른 갈래에 따라 셋이나 넷이 자랍니다.',
    el: ['불', '물', '풀', '바람', '땅', '얼음', '번개', '빛', '어둠'],
    parts: ['불꽃 귀|불꽃 꼬리|불꽃 갈기|잉걸불 뿔|불꽃 깃 날개', '지느러미 귀|지느러미 꼬리|물결 갈기|산호 뿔|지느러미 날개', '잎사귀 귀|덩굴 꼬리|꽃 갈기|나뭇가지 뿔|잎사귀 날개', '깃털 귀|구름 꼬리|바람 목도리|나선 뿔|하얀 깃 날개', '바위 귀|돌망치 꼬리|수정 갈기|바위 뿔|호박 날개', '얼음 귀|얼음 꼬리|눈 목도리|얼음 뿔|수정 날개', '번개 귀|번개 꼬리|전기 갈기|번개 뿔|폭풍 날개', '빛나는 귀|요정 꼬리|빛구름 갈기|빛의 왕관|천사 날개', '밤의 귀|연기 꼬리|밤의 갈기|굽은 뿔|박쥐 날개'],
    grow: '신들조차 이 아이의 미래를 볼 수 없어요', level: '레벨',
    ages: [['유년기', '레벨 5에 룰렛을 돌려 속성을 찾아요. 이 아이는 불이에요.'], ['소년기', '레벨 15에 귀나 꼬리를 골라요.'], ['성년기', '레벨 25에 갈기, 뿔, 또는 남겨 둔 부위를 골라요.'], ['승화', '레벨 40에 날개를 얻거나, 고르지 않은 두 부위를 모두 얻어요. 있던 부위도 모두 커져요.']],
    four: '함께하는 하루하루, 조금씩 자라요',
    games: [['복사꽃 골짜기', '먼지 정령 떼를 피하고, 레벨이 오를 때마다 은혜를 골라 신수의 봉인을 풀어 주세요.'], ['구름 위로', '흔들리는 박자에 맞춰 집을 반듯하게 쌓아 구름까지 올라가요.'], ['달려라, 아가야!', '탭해서 나무 상자와 가시덤불을 뛰어넘고 별을 모아요.'], ['속성 보석', '같은 속성의 보석을 셋 이상 이어 환하게 빛내 보세요.']],
    bye: '답은 당신의 손안에 있어요', tag: '세상에 하나뿐인 나만의 펫을 키워 보세요', foot: 'UniPet은 개발 중이며 아직 출시되지 않았습니다. 이미지는 일러스트이며 실제 게임과 다를 수 있습니다.',
    prev: '이전 페이지', next: '다음 페이지' },

  fr: {
    own: 'Français', lang: 'Langue', sound: 'Son',
    title: 'UniPet – Réveillez les bêtes sacrées | Jeu d’animal 3D', home: 'UniPet, retour au début', nav: ['Éléments', 'Évolution', 'Jeux'],
    kicker: 'Un compagnon 3D sur votre téléphone', h1: 'Réveillez |les bêtes |sacrées',
    intro: 'Il y a bien longtemps, chaque créature naissait avec un destin déjà écrit. Seul ce petit être n’apparaît dans aucune prophétie.',
    desc: 'Adoptez un chaton ou un chiot, choisissez son élément et libérez ensemble la vallée des Pêchers.',
    seal: 'Briser le sceau', cue: 'Faites défiler', s2: 'L’un portait le feu, l’autre appelait l’orage. Tout destin était écrit.', s3: 'Jusqu’au jour où une étrange créature apparut.', explore: 'Voir les éléments',
    which: 'Nul ne connaît son élément', scroll: 'Défilez pour changer', swipe: 'Glissez pour changer', then: 'Ensuite · Évolution',
    slots: ['Oreilles', 'Queue', 'Crinière', 'Cornes', 'Ailes'], note: 'L’image montre les cinq attributs de l’élément. Chaque animal en gagne trois ou quatre, selon vos choix.',
    el: ['Feu', 'Eau', 'Plante', 'Vent', 'Terre', 'Glace', 'Foudre', 'Lumière', 'Ombre'],
    parts: ['de flamme|de feu|de feu|de braise|de feu', 'nageoires|de poisson|de vagues|de corail|nageoires', 'feuilles|de liane|de fleurs|de branches|de feuilles', 'de plumes|de nuage|écharpe de vent|en spirale|blanches', 'de pierre|massue de pierre|de cristal|de pierre|d’ambre', 'de glace|de glace|écharpe de neige|de glace|de cristal', 'éclair|éclair|électrique|éclair|d’orage', 'de lumière|de fée|de nuées|couronne|d’ange', 'de nuit|de fumée|de nuit|courbées|de chauve-souris'],
    grow: 'Même les dieux ne voient pas ce qu’il deviendra', level: 'Niveau', otherParts: ['Queue de feu', 'Cornes de braise'],
    ages: [['Enfant', 'Au niveau 5, tournez la roue pour trouver son élément. Ici, le Feu.'], ['Ado', 'Au niveau 15, choisissez Oreilles ou Queue.'], ['Adulte', 'Au niveau 25, choisissez Crinière, Cornes ou l’attribut mis de côté.'], ['Sublimé', 'Au niveau 40, des Ailes ou les deux attributs non choisis. Tous les autres grandissent.']],
    four: 'Chaque jour ensemble le fait grandir',
    games: [['Vallée des Pêchers', 'Esquivez les Esprits de poussière, choisissez un bienfait à chaque niveau et libérez les bêtes sacrées.'], ['Vers les nuages', 'Suivez le balancier, posez chaque étage bien droit et montez jusqu’aux nuages.'], ['Cours, petit !', 'Touchez pour sauter caisses et ronces, et ramassez des étoiles.'], ['Gemmes élémentaires', 'Reliez au moins trois gemmes du même élément pour les illuminer.']],
    bye: 'La réponse est entre vos mains', tag: 'Élevez un compagnon unique, rien qu’à vous', foot: 'UniPet est en développement et n’est pas encore sorti. Images d’illustration ; le jeu final peut différer.',
    prev: 'Page précédente', next: 'Page suivante' },

  de: {
    own: 'Deutsch', lang: 'Sprache', sound: 'Ton',
    title: 'UniPet – Wecke die Wächtertiere | 3D-Haustierspiel', home: 'UniPet, zum Anfang', nav: ['Elemente', 'Evolution', 'Spiele'],
    kicker: 'Dein 3D-Haustier auf dem Handy', h1: 'Wecke die |Wächtertiere',
    intro: 'Vor langer Zeit stand das Schicksal jedes Wesens schon bei der Geburt fest. Nur dieses Kleine kommt in keiner Prophezeiung vor.',
    desc: 'Nimm ein Kätzchen oder einen Welpen auf, wähle sein Element und rettet gemeinsam das Pfirsichblütental.',
    seal: 'Siegel brechen', cue: 'Scrollen und entdecken', s2: 'Eines trug Feuer, eines rief Stürme. Jedes Schicksal stand fest.', s3: 'Bis eines Tages ein seltsames Wesen erschien.', explore: 'Zu den Elementen',
    which: 'Niemand kennt sein Element', scroll: 'Scrollen zum Wechseln', swipe: 'Wischen zum Wechseln', then: 'Weiter · Evolution',
    slots: ['Ohren', 'Schweif', 'Mähne', 'Hörner', 'Flügel'], note: 'Das Bild zeigt alle fünf Merkmale des Elements. Je nach Zweig wachsen deinem Tier drei oder vier.',
    el: ['Feuer', 'Wasser', 'Gras', 'Wind', 'Erde', 'Eis', 'Donner', 'Licht', 'Dunkel'],
    parts: ['Flammenohren|Feuerschweif|Feuermähne|Gluthörner|Feuerflügel', 'Flossenohren|Fischschweif|Wellenmähne|Korallenhörner|Flossenflügel', 'Blattohren|Rankenschweif|Blütenmähne|Astgeweih|Blattflügel', 'Federohren|Wolkenschweif|Windschal|Spiralhörner|Weiße Flügel', 'Steinohren|Keulenschweif|Kristallmähne|Steinhörner|Bernsteinflügel', 'Eisohren|Eisschweif|Schneeschal|Eishörner|Kristallflügel', 'Blitzohren|Blitzschweif|Elektromähne|Blitzhörner|Sturmflügel', 'Lichtohren|Feenschweif|Wolkenmähne|Lichtkrone|Engelsflügel', 'Nachtohren|Rauchschweif|Nachtmähne|Krummhörner|Fledermausflügel'],
    grow: 'Selbst die Götter sehen nicht, was aus ihm wird', level: 'Stufe',
    ages: [['Jungtier', 'Auf Stufe 5 zeigt das Glücksrad sein Element. Hier ist es Feuer.'], ['Teenager', 'Auf Stufe 15 wählst du Ohren oder Schweif.'], ['Erwachsen', 'Auf Stufe 25 wählst du Mähne, Hörner oder das aufgehobene Merkmal.'], ['Vollendet', 'Auf Stufe 40 kommen Flügel oder beide übrigen Merkmale. Alle vorhandenen wachsen.']],
    four: 'Jeder Tag mit dir lässt es wachsen',
    games: [['Pfirsichblütental', 'Weiche den Staubgeistern aus, wähle auf jeder Stufe eine Gabe und befreie die Wächtertiere.'], ['Bis in die Wolken', 'Achte auf den Schwung, setze jedes Stockwerk gerade und baue bis in die Wolken.'], ['Lauf, Kleines!', 'Tippe, um über Kisten und Dornen zu springen, und sammle Sterne.'], ['Elementjuwelen', 'Verbinde mindestens drei Juwelen eines Elements und bring sie zum Leuchten.']],
    bye: 'Die Antwort liegt in deiner Hand', tag: 'Zieh ein einzigartiges Tier auf, das nur dir gehört', foot: 'UniPet ist in Entwicklung und noch nicht erschienen. Bilder sind Illustrationen; das fertige Spiel kann abweichen.',
    prev: 'Vorherige Seite', next: 'Nächste Seite' },

  es: {
    own: 'Español', lang: 'Idioma', sound: 'Sonido',
    title: 'UniPet – Despierta a las bestias sagradas | Juego de mascotas 3D', home: 'UniPet, volver al inicio', nav: ['Elementos', 'Evolución', 'Juegos'],
    kicker: 'Cría una mascota 3D en tu móvil', h1: 'Despierta a |las bestias |sagradas',
    intro: 'Hace mucho tiempo, toda criatura nacía con el destino ya escrito. Solo esta pequeña no aparece en ninguna profecía.',
    desc: 'Adopta un gatito o un cachorro, elige su elemento y salvad juntos el Valle de los Melocotoneros.',
    seal: 'Romper el sello', cue: 'Desliza para explorar', s2: 'Una llevaba el fuego, otra llamaba tormentas. Todo estaba escrito.', s3: 'Hasta que un día apareció una extraña criatura.', explore: 'Ver los elementos',
    which: 'Nadie sabe cuál es su elemento', scroll: 'Desplázate para cambiar', swipe: 'Desliza para cambiar', then: 'Después · Evolución',
    slots: ['Orejas', 'Cola', 'Melena', 'Cuernos', 'Alas'], note: 'La imagen muestra las cinco partes del elemento. A cada mascota le crecen tres o cuatro, según la rama que elijas.',
    el: ['Fuego', 'Agua', 'Planta', 'Viento', 'Tierra', 'Hielo', 'Rayo', 'Luz', 'Sombra'],
    parts: ['de llama|de fuego|de fuego|de brasa|de fuego', 'de aleta|de pez|de olas|de coral|de aleta', 'de hoja|de enredadera|de flores|de ramas|de hojas', 'de plumas|de nube|bufanda de viento|en espiral|blancas', 'de piedra|maza de piedra|de cristal|de piedra|de ámbar', 'de hielo|de hielo|bufanda de nieve|de hielo|de cristal', 'de rayo|de rayo|eléctrica|de rayo|de tormenta', 'de luz|de hada|de nubes|corona de luz|de ángel', 'de noche|de humo|de noche|curvos|de murciélago'],
    grow: 'Ni los dioses pueden ver en qué se convertirá', level: 'Nivel', otherParts: ['Cola de fuego', 'Cuernos de brasa'],
    ages: [['Cría', 'Al nivel 5, gira la ruleta para hallar su elemento. Esta halló Fuego.'], ['Joven', 'Al nivel 15, elige Orejas o Cola.'], ['Adulta', 'Al nivel 25, elige Melena, Cuernos o la parte que guardaste.'], ['Sublime', 'Al nivel 40, consigue Alas o las dos partes no elegidas. Todas las demás crecen.']],
    four: 'Cada día contigo crece un poco más',
    games: [['Valle de los Melocotoneros', 'Esquiva a los Duendes de polvo, elige una bendición en cada nivel y libera a las bestias.'], ['Hacia las nubes', 'Sigue el balanceo, coloca recto cada piso y construye hasta las nubes.'], ['¡Corre, peque!', 'Toca para saltar cajas y zarzas, y recoge estrellas por el camino.'], ['Gemas elementales', 'Une tres o más gemas del mismo elemento para que brillen.']],
    bye: 'La respuesta está en tus manos', tag: 'Cría una mascota única y solo tuya', foot: 'UniPet está en desarrollo y aún no se ha lanzado. Las imágenes son ilustraciones; el juego final puede variar.',
    prev: 'Página anterior', next: 'Página siguiente' },

  pt: {
    own: 'Português (Brasil)', lang: 'Idioma', sound: 'Som',
    title: 'UniPet – Desperte as feras sagradas | Jogo de pet 3D', home: 'UniPet, voltar ao início', nav: ['Elementos', 'Evolução', 'Jogos'],
    kicker: 'Crie um pet 3D no celular', h1: 'Desperte |as feras |sagradas',
    intro: 'Há muito tempo, toda criatura nascia com o destino já escrito. Só esta pequenina não aparece em nenhuma profecia.',
    desc: 'Adote um gatinho ou um cãozinho, escolha o elemento dele e salvem juntos o Vale dos Pessegueiros.',
    seal: 'Romper o selo', cue: 'Role para explorar', s2: 'Uma trazia o fogo, outra chamava tempestades. Tudo estava escrito.', s3: 'Até que um dia surgiu uma estranha criatura.', explore: 'Ver os elementos',
    which: 'Ninguém sabe qual é o elemento dela', scroll: 'Role para trocar', swipe: 'Deslize para trocar', then: 'A seguir · Evolução',
    slots: ['Orelhas', 'Cauda', 'Juba', 'Chifres', 'Asas'], note: 'A imagem mostra as cinco partes do elemento. Cada pet ganha três ou quatro, conforme o caminho escolhido.',
    el: ['Fogo', 'Água', 'Planta', 'Vento', 'Terra', 'Gelo', 'Raio', 'Luz', 'Sombra'],
    parts: ['de chama|de fogo|de fogo|de brasa|de fogo', 'de barbatana|de peixe|de ondas|de coral|de barbatana', 'de folha|de cipó|de flores|de galhos|de folhas', 'de penas|de nuvem|cachecol de vento|em espiral|brancas', 'de pedra|clava de pedra|de cristal|de pedra|de âmbar', 'de gelo|de gelo|cachecol de neve|de gelo|de cristal', 'de raio|de raio|elétrica|de raio|de tempestade', 'de luz|de fada|de nuvens|coroa de luz|de anjo', 'da noite|de fumaça|da noite|curvos|de morcego'],
    grow: 'Nem os deuses conseguem ver o que ela será', level: 'Nível', otherParts: ['Cauda de fogo', 'Chifres de brasa'],
    ages: [['Filhote', 'No nível 5, gire a roleta para achar o elemento. Aqui, deu Fogo.'], ['Jovem', 'No nível 15, escolha Orelhas ou Cauda.'], ['Adulto', 'No nível 25, escolha Juba, Chifres ou a parte guardada.'], ['Sublime', 'No nível 40, ganhe Asas ou as duas partes não escolhidas. Todas as outras crescem.']],
    four: 'A cada dia com você, ela cresce um pouco',
    games: [['Vale dos Pessegueiros', 'Desvie dos Espíritos de Poeira, escolha uma bênção a cada nível e liberte as feras sagradas.'], ['Rumo às nuvens', 'Acompanhe o balanço, encaixe cada andar e construa até as nuvens.'], ['Corre, filhote!', 'Toque para pular caixas e espinhos e pegue estrelas pelo caminho.'], ['Joias elementais', 'Ligue três ou mais joias do mesmo elemento para fazê-las brilhar.']],
    bye: 'A resposta está em suas mãos', tag: 'Crie um pet único e só seu', foot: 'UniPet está em desenvolvimento e ainda não foi lançado. As imagens são ilustrações; o jogo final pode ser diferente.',
    prev: 'Página anterior', next: 'Próxima página' },

  ru: {
    own: 'Русский', lang: 'Язык', sound: 'Звук',
    title: 'UniPet – Разбуди священных зверей | 3D-игра о питомцах', home: 'UniPet, в начало', nav: ['Стихии', 'Эволюция', 'Игры'],
    kicker: '3D-питомец в твоём телефоне', h1: 'Разбуди |священных |зверей',
    intro: 'Давным-давно судьба каждого существа была предрешена с рождения. Лишь этого малыша нет ни в одном пророчестве.',
    desc: 'Возьми котёнка или щенка, выбери его стихию и вместе спасите Персиковую долину.',
    seal: 'Снять печать', cue: 'Листай дальше', s2: 'Один нёс огонь, другой звал бури. Все судьбы были предрешены.', s3: 'Но однажды появилось странное существо.', explore: 'Девять стихий',
    which: 'Никто не знает его стихию', scroll: 'Прокрути, чтобы сменить', swipe: 'Смахни, чтобы сменить', then: 'Дальше · Эволюция',
    slots: ['Уши', 'Хвост', 'Грива', 'Рога', 'Крылья'], note: 'На рисунке все пять частей стихии. У питомца вырастут три или четыре: зависит от выбранной ветви.',
    el: ['Огонь', 'Вода', 'Трава', 'Ветер', 'Земля', 'Лёд', 'Гроза', 'Свет', 'Тьма'],
    parts: ['из пламени|огненный|огненная|из углей|огненные', 'плавники|рыбий|из волн|из коралла|плавники', 'из листьев|из лозы|из цветов|из веток|из листьев', 'из перьев|облачный|шарф ветра|витые|белые', 'каменные|булава|хрустальная|каменные|янтарные', 'ледяные|ледяной|снежный шарф|ледяные|хрустальные', 'молнии|молния|электрическая|молнии|грозовые', 'сияющие|как у феи|из облаков|корона света|ангельские', 'ночные|дымный|ночная|изогнутые|летучей мыши'],
    grow: 'Даже боги не видят, кем он станет', level: 'Уровень', otherParts: ['Огненный хвост', 'Рога из углей'],
    ages: [['Малыш', 'На уровне 5 крути колесо и узнай его стихию. Здесь выпал Огонь.'], ['Подросток', 'На уровне 15 выбери уши или хвост.'], ['Взрослый', 'На уровне 25 выбери гриву, рога или отложенную часть.'], ['Возвышение', 'На уровне 40: крылья или обе невыбранные части. Все остальные становятся больше.']],
    four: 'С каждым днём рядом с тобой он растёт',
    games: [['Персиковая долина', 'Уклоняйся от пылевых духов, выбирай дар на каждом уровне и освобождай священных зверей.'], ['К облакам', 'Поймай ритм, ставь этажи ровно и строй до самых облаков.'], ['Беги, малыш!', 'Нажимай, чтобы прыгать через ящики и колючки, и собирай звёзды.'], ['Камни стихий', 'Соединяй от трёх камней одной стихии, чтобы они засияли.']],
    bye: 'Ответ в твоих руках', tag: 'Вырасти питомца, который будет только твоим', foot: 'UniPet ещё в разработке и пока не вышла. Изображения являются иллюстрациями; игра может отличаться.',
    prev: 'Предыдущая страница', next: 'Следующая страница' },

  id: {
    own: 'Bahasa Indonesia', lang: 'Bahasa', sound: 'Suara',
    title: 'UniPet – Bangunkan hewan suci | Game peliharaan 3D', home: 'UniPet, kembali ke awal', nav: ['Elemen', 'Evolusi', 'Game'],
    kicker: 'Rawat peliharaan 3D di ponselmu', h1: 'Bangunkan |hewan suci',
    intro: 'Dahulu kala, takdir setiap makhluk sudah ditentukan sejak lahir. Hanya si kecil ini yang tidak ada dalam ramalan mana pun.',
    desc: 'Adopsi anak kucing atau anjing, pilih elemennya, dan selamatkan Lembah Bunga Persik bersama.',
    seal: 'Buka segel', cue: 'Gulir untuk menjelajah', s2: 'Ada yang membawa api, ada yang memanggil badai. Semua sudah ditakdirkan.', s3: 'Hingga suatu hari, muncul makhluk kecil yang aneh.', explore: 'Lihat semua elemen',
    which: 'Tak ada yang tahu elemennya', scroll: 'Gulir untuk mengganti', swipe: 'Geser untuk mengganti', then: 'Berikutnya · Evolusi',
    slots: ['Telinga', 'Ekor', 'Surai', 'Tanduk', 'Sayap'], note: 'Gambar menampilkan kelima bagian elemen. Tiap peliharaan menumbuhkan tiga atau empat, sesuai cabang pilihanmu.',
    el: ['Api', 'Air', 'Rumput', 'Angin', 'Tanah', 'Es', 'Petir', 'Cahaya', 'Gelap'],
    parts: ['Lidah api|Api|Api|Bara|Bulu api', 'Sirip|Sirip ikan|Ombak|Karang|Sirip', 'Daun|Sulur|Bunga|Ranting|Daun', 'Bulu|Awan|Syal angin|Spiral|Bulu putih', 'Batu|Gada batu|Kristal|Batu|Ambar', 'Es|Es|Syal salju|Es|Kristal', 'Kilat|Kilat|Listrik|Kilat|Badai', 'Cahaya|Peri|Awan terang|Mahkota|Malaikat', 'Malam|Asap|Malam|Lengkung|Kelelawar'],
    grow: 'Para dewa pun tak bisa melihat akan jadi apa ia nanti', level: 'Level', otherParts: ['Ekor api', 'Tanduk bara'],
    ages: [['Kecil', 'Di level 5, putar roda untuk tahu elemennya. Yang ini mendapat Api.'], ['Remaja', 'Di level 15, pilih Telinga atau Ekor.'], ['Dewasa', 'Di level 25, pilih Surai, Tanduk, atau bagian yang disimpan.'], ['Agung', 'Di level 40, dapatkan Sayap atau kedua bagian yang belum dipilih. Semua bagian lain membesar.']],
    four: 'Setiap hari bersamamu, ia tumbuh sedikit',
    games: [['Lembah Bunga Persik', 'Hindari kawanan Roh Debu, pilih berkah tiap naik level, dan bebaskan hewan suci.'], ['Menuju Awan', 'Ikuti ayunan, jatuhkan tiap lantai dengan lurus, dan bangun sampai ke awan.'], ['Lari, Sayang!', 'Ketuk untuk melompati peti dan semak duri, lalu kumpulkan bintang.'], ['Permata Elemen', 'Hubungkan tiga atau lebih permata seelemen agar bersinar.']],
    bye: 'Jawabannya ada di tanganmu', tag: 'Rawat peliharaan unik milikmu sendiri', foot: 'UniPet masih dikembangkan dan belum dirilis. Gambar hanya ilustrasi; game sebenarnya bisa berbeda.',
    prev: 'Halaman sebelumnya', next: 'Halaman berikutnya' },

  th: {
    own: 'ไทย', lang: 'ภาษา', sound: 'เสียง',
    title: 'UniPet – ปลุกสัตว์เทพ | เกมเลี้ยงสัตว์ 3D', home: 'UniPet กลับไปหน้าแรก', nav: ['เก้าธาตุ', 'วิวัฒนาการ', 'เกม'],
    kicker: 'เลี้ยงสัตว์ 3D บนมือถือ', h1: 'ปลุก~|สัตว์เทพ',
    intro: 'นานมาแล้ว สิ่งมีชีวิตทุกตัวเกิดมาพร้อมชะตาที่ถูกกำหนดไว้ มีเพียงเจ้าตัวน้อยนี้ที่ไม่อยู่ในคำทำนายใดเลย',
    desc: 'รับลูกแมวหรือลูกหมามาเลี้ยง เลือกธาตุ แล้วช่วยกันกอบกู้หุบเขาดอกท้อ',
    seal: 'ปลดผนึก', cue: 'เลื่อนเพื่อสำรวจ', s2: 'บ้างครองไฟ บ้างเรียกพายุ ทุกชะตาถูกกำหนดไว้แล้ว', s3: 'จนวันหนึ่ง สิ่งมีชีวิตแสนประหลาดก็ปรากฏตัว', explore: 'ดูทั้งเก้าธาตุ',
    which: 'ไม่มีใครรู้ว่าน้องเป็นธาตุอะไร', scroll: 'เลื่อนเพื่อเปลี่ยนธาตุ', swipe: 'ปัดเพื่อเปลี่ยนธาตุ', then: 'ต่อไป · วิวัฒนาการ',
    slots: ['หู', 'หาง', 'แผงคอ', 'เขา', 'ปีก'], note: 'ภาพแสดงครบทั้งห้าส่วนของธาตุ แต่ละตัวจะงอกสามหรือสี่ส่วนตามสายที่คุณเลือก',
    el: ['ไฟ', 'น้ำ', 'หญ้า', 'ลม', 'ดิน', 'น้ำแข็ง', 'สายฟ้า', 'แสง', 'ความมืด'],
    parts: ['หูเปลวไฟ|หางไฟ|แผงคอไฟ|เขาถ่านไฟ|ปีกขนไฟ', 'หูครีบ|หางครีบปลา|แผงคอคลื่น|เขาปะการัง|ปีกครีบ', 'หูใบไม้|หางเถาวัลย์|แผงคอดอกไม้|เขากิ่งไม้|ปีกใบไม้', 'หูขนนก|หางเมฆ|ผ้าพันคอลม|เขาเกลียว|ปีกขนขาว', 'หูหิน|หางค้อนหิน|แผงคอคริสตัล|เขาหิน|ปีกอำพัน', 'หูน้ำแข็ง|หางน้ำแข็ง|ผ้าพันคอหิมะ|เขาน้ำแข็ง|ปีกคริสตัล', 'หูสายฟ้า|หางสายฟ้า|แผงคอไฟฟ้า|เขาสายฟ้า|ปีกพายุ', 'หูแสง|หางนางฟ้า|แผงคอเมฆแสง|มงกุฎแสง|ปีกเทวดา', 'หูราตรี|หางควัน|แผงคอราตรี|เขาโค้ง|ปีกค้างคาว'],
    grow: 'แม้แต่เทพเจ้าก็มองไม่เห็นว่าน้องจะเป็นอะไร', level: 'เลเวล',
    ages: [['วัยเด็ก', 'เลเวล 5 หมุนวงล้อเพื่อหาธาตุของน้อง ตัวนี้ได้ไฟ'], ['วัยรุ่น', 'เลเวล 15 เลือกหูหรือหาง'], ['โตเต็มวัย', 'เลเวล 25 เลือกแผงคอ เขา หรือส่วนที่เก็บไว้'], ['เลื่อนขั้น', 'เลเวล 40 งอกปีก หรือรับสองส่วนที่ยังไม่ได้เลือก ทุกส่วนที่มีจะใหญ่ขึ้น']],
    four: 'ทุกวันที่อยู่ด้วยกัน น้องโตขึ้นทีละนิด',
    games: [['หุบเขา~ดอกท้อ', 'หลบฝูงภูตฝุ่น เลือกพรทุกครั้งที่เลเวลอัป แล้วปลดผนึกให้สัตว์เทพ'], ['สู่ปุยเมฆ', 'จับจังหวะแกว่ง วางบ้านแต่ละชั้นให้ตรง แล้วสร้างไปให้ถึงเมฆ'], ['วิ่งเลย~เจ้าตัวน้อย', 'แตะเพื่อกระโดดข้ามลังไม้และพุ่มหนาม พร้อมเก็บดาวระหว่างทาง'], ['อัญมณีธาตุ', 'ลากเชื่อมอัญมณีธาตุเดียวกันสามเม็ดขึ้นไปให้เปล่งแสง']],
    bye: 'คำตอบอยู่ในมือคุณ', tag: 'เลี้ยงน้องหนึ่งเดียวที่เป็นของคุณ', foot: 'UniPet อยู่ระหว่างการพัฒนาและยังไม่วางจำหน่าย ภาพในหน้านี้เป็นภาพประกอบ เกมจริงอาจแตกต่าง',
    prev: 'หน้าก่อนหน้า', next: 'หน้าถัดไป' },
};

// Baloo 2 and Be Vietnam Pro only have Latin letters: other scripts bring their own pair, loaded when needed.
const FONTS = {
  'zh-Hans': ['Noto Sans SC', '500;900'], 'zh-Hant': ['Noto Sans TC', '500;900'], ja: ['M PLUS Rounded 1c', '500;800'],
  ko: ['Jua', '', 'Noto Sans KR', '400;600'], ru: ['Nunito', '500;700;900'], th: ['Mitr', '400;600'] };

// What the visitor picked before, else the first language of the device that the page has, else English.
const Lang = {
  now: 'vi',
  match(tag) {
    const t = String(tag).toLowerCase();
    if (/^(zh|yue)/.test(t)) return /hant|tw|hk|mo|yue/.test(t) && !/hans/.test(t) ? 'zh-Hant' : 'zh-Hans';
    const code = t.split(/[-_]/)[0];
    return code === 'in' ? 'id' : TEXT[code] ? code : null;
  },
  first() {
    let saved; try { saved = localStorage.getItem('unipet-lang'); } catch { }
    if (TEXT[saved]) return saved;
    for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) { const m = this.match(tag); if (m) return m; }
    return 'en';
  },
  use(code) {
    this.now = code;
    const f = FONTS[code], style = document.documentElement.style;
    document.documentElement.lang = code === 'pt' ? 'pt-BR' : code;
    if (!f) { style.removeProperty('--display'); style.removeProperty('--body'); return; }
    if (!document.getElementById('font-' + code)) {
      const l = document.createElement('link'), fam = (n, w) => 'family=' + n.replace(/ /g, '+') + (w ? ':wght@' + w : '');
      l.id = 'font-' + code; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?' + fam(f[0], f[1]) + (f[2] ? '&' + fam(f[2], f[3]) : '') + '&display=swap';
      document.head.append(l);
    }
    style.setProperty('--display', `"${f[0]}","Baloo 2",system-ui,sans-serif`);
    style.setProperty('--body', `"${f[2] || f[0]}","Be Vietnam Pro",system-ui,sans-serif`);
  },
};
Lang.use(Lang.first());
