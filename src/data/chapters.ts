export interface Chapter {
  chapter: number;
  title: string;
  title_en: string;
  content_cn: string;
  pinyin: string;
  translation_en: string;
  interpretation: string;
  ai_comment: string;
}

export interface Quote {
  text_cn: string;
  text_en: string;
  chapter: number;
}

export const chapters: Chapter[] = [
  {
    chapter: 1,
    title: "第一章",
    title_en: "Chapter 1",
    content_cn: "道可道，非常道；名可名，非常名。无名天地之始，有名万物之母。故常无欲，以观其妙；常有欲，以观其徼。此两者同出而异名，同谓之玄，玄之又玄，众妙之门。",
    pinyin: "Dào kě dào, fēi cháng dào; míng kě míng, fēi cháng míng. Wú míng tiāndì zhī shǐ, yǒu míng wànwù zhī mǔ. Gù cháng wú yù, yǐ guān qí miào; cháng yǒu yù, yǐ guān qí jiào. Cǐ liǎng zhě tóng chū ér yì míng, tóng wèi zhī xuán, xuán zhī yòu xuán, zhòng miào zhī mén.",
    translation_en: "The Tao that can be spoken is not the eternal Tao; the name that can be named is not the eternal name. The nameless is the origin of heaven and earth; the named is the mother of all things. Therefore, always without desire, one observes its essence; always with desire, one observes its manifestations. These two emerge together but differ in name. Together they are called the mystery. Mystery upon mystery, the gateway to all wonders.",
    interpretation: "可以用言语表达的道，就不是永恒的道；可以用名称来称呼的名，就不是永恒的名。无名是天地的本始，有名是万物的根源。所以常从无欲的角度来观察道的奥妙；常从有欲的角度来观察道的端倪。这两者同出一源而名称不同，都可以称之为玄妙深远。玄妙之中又有玄妙，这是一切奥妙的总门。",
    ai_comment: "老子开篇即揭示了道的不可言说性，提醒我们语言文字只是指向月亮的手指，而非月亮本身。无与有、名与无名的辩证统一，是理解整部《道德经》的钥匙。真正的智慧，往往在概念的边界之外。"
  },
  {
    chapter: 2,
    title: "第二章",
    title_en: "Chapter 2",
    content_cn: "天下皆知美之为美，斯恶已；皆知善之为善，斯不善已。故有无相生，难易相成，长短相较，高下相倾，音声相和，前后相随。是以圣人处无为之事，行不言之教，万物作焉而不辞，生而不有，为而不恃，功成而弗居。夫唯弗居，是以不去。",
    pinyin: "Tiānxià jiē zhī měi zhī wéi měi, sī è yǐ; jiē zhī shàn zhī wéi shàn, sī bù shàn yǐ. Gù yǒu wú xiāng shēng, nán yì xiāng chéng, cháng duǎn xiāng jiào, gāo xià xiāng qīng, yīn shēng xiāng hè, qián hòu xiāng suí. Shì yǐ shèngrén chǔ wúwéi zhī shì, xíng bù yán zhī jiào, wànwù zuò yān ér bù cí, shēng ér bù yǒu, wéi ér bù shì, gōng chéng ér fú jū. Fú wéi fú jū, shì yǐ bù qù.",
    translation_en: "When all under heaven know beauty as beauty, ugliness arises. When all know good as good, evil arises. Therefore, being and non-being produce each other; difficult and easy complement each other; long and short define each other; high and low lean on each other; voice and sound harmonize each other; front and back follow each other. Thus the sage acts through non-action, teaches without words. All things arise and he does not turn away; he creates but does not possess; he acts but does not rely; he accomplishes but does not dwell. Because he does not dwell, it does not leave him.",
    interpretation: "天下人都知道什么是美的时候，丑的概念也就产生了；都知道什么是善的时候，不善的概念也就产生了。所以有和无互相产生，难和易互相成就，长和短互相衬托，高和低互相依靠，乐音和声响互相应和，前和后互相跟随。因此圣人用无为的态度来处理世事，用不言的方式来施行教化。任万物兴起而不加干预，生养万物而不占有，有所作为而不依仗，功成业就而不居功。正因为不居功，所以功绩不会离去。",
    ai_comment: "老子揭示了万物的相对性——美丑、善恶、有无都是相互依存的对立面。这种辩证思维远超简单的二元对立，提醒我们不要执着于任何一端。圣人的智慧在于超越对立，以无为的方式成就一切。"
  },
  {
    chapter: 3,
    title: "第三章",
    title_en: "Chapter 3",
    content_cn: "不尚贤，使民不争；不贵难得之货，使民不为盗；不见可欲，使民心不乱。是以圣人之治，虚其心，实其腹；弱其志，强其骨。常使民无知无欲，使夫智者不敢为也。为无为，则无不治。",
    pinyin: "Bù shàng xián, shǐ mín bù zhēng; bù guì nán dé zhī huò, shǐ mín bù wéi dào; bù xiàn kě yù, shǐ mín xīn bù luàn. Shì yǐ shèngrén zhī zhì, xū qí xīn, shí qí fù; ruò qí zhì, qiáng qí gǔ. Cháng shǐ mín wú zhī wú yù, shǐ fú zhì zhě bù gǎn wéi yě. Wéi wúwéi, zé wú bù zhì.",
    translation_en: "Do not exalt the worthy, so the people will not compete. Do not value rare treasures, so the people will not steal. Do not display objects of desire, so the people's hearts will not be disturbed. Therefore the sage governs by emptying hearts and filling bellies, weakening ambitions and strengthening bones. He always keeps the people without cunning knowledge and without desire, so that the clever dare not act. Practice non-action, and nothing will be left ungoverned.",
    interpretation: "不推崇有才能的人，使百姓不争名夺利；不看重稀有的财物，使百姓不去偷盗；不显示那些能引起欲望的东西，使百姓的心不被搅乱。因此圣人的治理方法是：使百姓心灵虚静、填饱肚子、减弱争名夺利的心志、强健体魄。经常使百姓没有心机和欲望，使那些有智巧的人也不敢妄为。以无为的态度去作为，就没有不能治理的。",
    ai_comment: "此章论治国之道，核心在于消除引发纷争的根源，而非在纷争产生后去压制。老子的政治智慧是预防性的、根本性的——减少刺激比增加管控更有效。这种“治未病”的思想，在现代社会治理中依然深具启发。"
  },
  {
    chapter: 4,
    title: "第四章",
    title_en: "Chapter 4",
    content_cn: "道冲而用之或不盈，渊兮似万物之宗。挫其锐，解其纷，和其光，同其尘。湛兮似或存，吾不知谁之子，象帝之先。",
    pinyin: "Dào chōng ér yòng zhī huò bù yíng, yuān xī sì wànwù zhī zōng. Cuò qí ruì, jiě qí fēn, hé qí guāng, tóng qí chén. Zhàn xī sì huò cún, wú bù zhī shéi zhī zǐ, xiàng dì zhī xiān.",
    translation_en: "The Tao is like an empty vessel; used but never filled. Fathomless, it seems to be the ancestor of all things. It blunts sharpness, untangles knots, softens glare, and merges with dust. Deep and still, it seems to barely exist. I do not know whose child it is; it appears to precede the Lord.",
    interpretation: "道是虚空的，但它的作用却不会穷尽，深远啊，好像是万物的祖宗。它消磨锐气，解除纷扰，调和光芒，混同尘世。隐约之中好像存在着，我不知道它是从何而来的，似乎在天帝之前就已经存在了。",
    ai_comment: "道如同一只永远不会满溢的容器，越是虚空越有无限的容量与可能。老子用'挫锐、解纷、和光、同尘'描述道的特质，这也是修道者的行为准则：不锋芒毕露，不制造纷争，与万物和谐共处。"
  },
  {
    chapter: 5,
    title: "第五章",
    title_en: "Chapter 5",
    content_cn: "天地不仁，以万物为刍狗；圣人不仁，以百姓为刍狗。天地之间，其犹橐龠乎？虚而不屈，动而愈出。多言数穷，不如守中。",
    pinyin: "Tiāndì bù rén, yǐ wànwù wéi chú gǒu; shèngrén bù rén, yǐ bǎixìng wéi chú gǒu. Tiāndì zhī jiān, qí yóu tuó yuè hū? Xū ér bù qū, dòng ér yù chū. Duō yán shuò qióng, bù rú shǒu zhōng.",
    translation_en: "Heaven and earth are impartial; they treat all things as straw dogs. The sage is impartial; he treats all people as straw dogs. The space between heaven and earth — is it not like a bellows? Empty yet inexhaustible; the more it moves, the more it produces. Too many words lead to exhaustion; better to hold to the center.",
    interpretation: "天地是无所偏爱的，对待万物就像对待祭祀用的草扎之狗一样；圣人也是无所偏爱的，对待百姓也像对待刍狗一样。天地之间，不正像一个大风箱吗？虽然空虚却不会塌缩，越鼓动风就越多。政令繁多反而会加速走向穷途，不如保持虚静。",
    ai_comment: "天地不仁并非冷酷无情，而是超越了人为偏爱的最高公正。刍狗祭时尊贵、祭后弃之，说明天地不会因偏爱而改变自然规律。守中之道提醒我们：过度的干预和言说往往适得其反，保持中正虚静才是明智之选。"
  },
  {
    chapter: 6,
    title: "第六章",
    title_en: "Chapter 6",
    content_cn: "谷神不死，是谓玄牝，玄牝之门，是谓天地根。绵绵若存，用之不勤。",
    pinyin: "Gǔ shén bù sǐ, shì wèi xuán pìn, xuán pìn zhī mén, shì wèi tiāndì gēn. Miánmián ruò cún, yòng zhī bù qín.",
    translation_en: "The spirit of the valley never dies; it is called the mysterious feminine. The gateway of the mysterious feminine is called the root of heaven and earth. Lingering like gossamer, it barely seems to exist, yet its use is inexhaustible.",
    interpretation: "虚空之中蕴含的生命力是永不枯竭的，这就叫做玄妙的母性。这玄妙母性的门户，就是天地的根源。它若隐若现地存在着，用之不尽。",
    ai_comment: "老子以'谷'喻虚空，以'牝'喻生育万物的母性力量，揭示了道的创生本质。真正持久的力量不是刚猛的进取，而是如同山谷般的虚怀与母性般的孕育。柔弱中蕴含着最深沉的生命力。"
  },
  {
    chapter: 7,
    title: "第七章",
    title_en: "Chapter 7",
    content_cn: "天长地久。天地所以能长且久者，以其不自生，故能长生。是以圣人后其身而身先，外其身而身存。非以其无私邪？故能成其私。",
    pinyin: "Tiān cháng dì jiǔ. Tiāndì suǒyǐ néng cháng qiě jiǔ zhě, yǐ qí bù zì shēng, gù néng cháng shēng. Shì yǐ shèngrén hòu qí shēn ér shēn xiān, wài qí shēn ér shēn cún. Fēi yǐ qí wúsī yé? Gù néng chéng qí sī.",
    translation_en: "Heaven endures and earth lasts long. The reason heaven and earth can endure and last long is that they do not live for themselves. Therefore they can live forever. Thus the sage puts himself last and finds himself first; regards his body as external and his body is preserved. Is it not because he is selfless that he can fulfill himself?",
    interpretation: "天地之所以能够长久存在，是因为它们不是为自己而存在，所以能长久。因此圣人把自己放在后面，反而能处于领先地位；把自身置之度外，反而能保全自身。这不正是因为他的无私吗？所以反而能够成就他个人的目的。",
    ai_comment: "无私与成就自我在此达成了奇妙的统一。老子发现了一个深刻的悖论：越是不执着于自我，自我反而越能得到保全。这并非虚伪的策略，而是当我们真正放下自我执着时，自然而然获得的结果。"
  },
  {
    chapter: 8,
    title: "第八章",
    title_en: "Chapter 8",
    content_cn: "上善若水。水善利万物而不争，处众人之所恶，故几于道。居善地，心善渊，与善仁，言善信，正善治，事善能，动善时。夫唯不争，故无尤。",
    pinyin: "Shàng shàn ruò shuǐ. Shuǐ shàn lì wànwù ér bù zhēng, chǔ zhòngrén zhī suǒ wù, gù jī yú dào. Jū shàn dì, xīn shàn yuān, yǔ shàn rén, yán shàn xìn, zhèng shàn zhì, shì shàn néng, dòng shàn shí. Fú wéi bù zhēng, gù wú yóu.",
    translation_en: "The highest good is like water. Water benefits all things and does not compete. It dwells in places that others disdain, and so it is close to the Tao. In dwelling, choose the lowly ground; in mind, embrace the depths; in dealing with others, be gentle and kind; in speech, be truthful; in governing, be just; in business, be competent; in action, be timely. Because it does not compete, it is beyond reproach.",
    interpretation: "最高的善就像水一样。水善于滋润万物而不与万物相争，它停留在众人所不喜欢的低洼之处，所以最接近于道。居住选择低洼之地，心胸深沉如渊，待人真诚仁爱，说话恪守信用，为政善于治理，处事善于发挥才能，行动善于把握时机。正因为不与人争，所以没有过失。",
    ai_comment: "水是老子最钟爱的隐喻——至柔却能穿石，居下却能汇海。七个'善'字描绘了理想人格的七个维度。水的智慧在于顺势而为、不强求、不对抗，在最低处成就最广阔的格局。"
  },
  {
    chapter: 9,
    title: "第九章",
    title_en: "Chapter 9",
    content_cn: "持而盈之，不如其已。揣而锐之，不可长保。金玉满堂，莫之能守。富贵而骄，自遗其咎。功成身退，天之道。",
    pinyin: "Chí ér yíng zhī, bù rú qí yǐ. Chuǎi ér ruì zhī, bù kě cháng bǎo. Jīn yù mǎn táng, mò zhī néng shǒu. Fùguì ér jiāo, zì yí qí jiù. Gōng chéng shēn tuì, tiān zhī dào.",
    translation_en: "To hold and fill to the brim is not as good as stopping in time. Temper a blade to its sharpest, and it will not last long. A hall full of gold and jade cannot be guarded. Wealth and honor with arrogance bring calamity upon oneself. When the work is done, withdraw — this is the way of heaven.",
    interpretation: "端着一个已经满溢的容器，不如适可而止。把刀锋磨得过于锋利，就不能长久保持。金玉堆满厅堂，没有人能守得住。富贵而骄横，就是自己给自己招来祸患。功成业就之后及时引退，这才合乎自然之道。",
    ai_comment: "盈满则溢、锐利则折——老子以最朴素的生活智慧揭示了深刻的哲理。功成身退不是消极逃避，而是对自然规律的深刻领悟。懂得适时退让的人，反而能长久保全自己的成就。"
  },
  {
    chapter: 10,
    title: "第十章",
    title_en: "Chapter 10",
    content_cn: "载营魄抱一，能无离乎？专气致柔，能婴儿乎？涤除玄览，能无疵乎？爱民治国，能无知乎？天门开阖，能无雌乎？明白四达，能无为乎？生之、畜之，生而不有，为而不恃，长而不宰，是谓玄德。",
    pinyin: "Zài yíng pò bào yī, néng wú lí hū? Zhuān qì zhì róu, néng yīng'ér hū? Dí chú xuán lǎn, néng wú cī hū? Ài mín zhì guó, néng wú zhì hū? Tiān mén kāi hé, néng wú cí hū? Míngbai sì dá, néng wúwéi hū? Shēng zhī, xù zhī, shēng ér bù yǒu, wéi ér bù shì, zhǎng ér bù zǎi, shì wèi xuán dé.",
    translation_en: "Can you embrace your soul and hold to the One without departing? Can you concentrate your breath and make it soft like an infant? Can you cleanse your inner vision and make it flawless? Can you love the people and govern the state without cunning? Can you open and close the gates of heaven and play the feminine part? Can you understand all and penetrate all without taking action? Give birth to them, nourish them; give birth without possessing, act without relying, lead without dominating — this is called Mysterious Virtue.",
    interpretation: "灵魂与肉体合一，能做到不分离吗？聚集精气以达到柔和，能像婴儿一样吗？清除内心的杂念，能没有瑕疵吗？爱民治国，能不用智巧吗？自然的门户开合运作，能保持柔静吗？通晓四方，能不妄加干涉吗？生养万物，生养了却不占有，有所作为却不依仗，引导万物却不主宰，这就叫做深远的德。",
    ai_comment: "老子连续六问，每一问都是修道的课题。从身心合一到治国安民，层层递进。最终归结为'玄德'——那种生而不有、为而不恃的最高境界。这六问不求外答，答案在修行者的内心深处。"
  },
  {
    chapter: 11,
    title: "第十一章",
    title_en: "Chapter 11",
    content_cn: "三十辐共一毂，当其无，有车之用。埏埴以为器，当其无，有器之用。凿户牖以为室，当其无，有室之用。故有之以为利，无之以为用。",
    pinyin: "Sānshí fú gòng yī gǔ, dāng qí wú, yǒu chē zhī yòng. Shān zhí yǐ wéi qì, dāng qí wú, yǒu qì zhī yòng. Záo hù yǒu yǐ wéi shì, dāng qí wú, yǒu shì zhī yòng. Gù yǒu zhī yǐ wéi lì, wú zhī yǐ wéi yòng.",
    translation_en: "Thirty spokes share one hub; it is the empty center that makes the wheel useful. Shape clay into a vessel; it is the space within that makes it useful. Cut doors and windows for a room; it is the openings that make it useful. Therefore, what is present provides benefit; what is absent provides utility.",
    interpretation: "三十根辐条汇集到一个毂上，正是因为有了毂中间的空洞，才有了车子的用处。把粘土做成器皿，正是因为有了器皿中间的空间，才有了器皿的用处。开凿门窗建造房屋，正是因为有了门窗和房屋中间的空间，才有了房屋的用处。所以说，有形的东西给人便利，无形的空间才是发挥作用的关键。",
    ai_comment: "这是老子最精妙的哲学洞见之一：有形之物提供条件，无形之空才成就功用。这一思想可以延伸到人生的各个层面——留白、虚静、空余，看似'无'，实为真正的'用'。现代设计理念中的'少即是多'，与此不谋而合。"
  },
  {
    chapter: 12,
    title: "第十二章",
    title_en: "Chapter 12",
    content_cn: "五色令人目盲，五音令人耳聋，五味令人口爽，驰骋畋猎令人心发狂，难得之货令人行妨。是以圣人为腹不为目，故去彼取此。",
    pinyin: "Wǔ sè lìng rén mù máng, wǔ yīn lìng rén ěr lóng, wǔ wèi lìng rén kǒu shuǎng, chíchěng tiánliè lìng rén xīn fā kuáng, nán dé zhī huò lìng rén xíng fáng. Shì yǐ shèngrén wéi fù bù wéi mù, gù qù bǐ qǔ cǐ.",
    translation_en: "The five colors blind the eye; the five tones deafen the ear; the five flavors dull the palate; racing and hunting madden the heart; rare goods lead people astray. Therefore the sage attends to the belly and not the eye, and so he rejects the one and accepts the other.",
    interpretation: "缤纷的色彩使人眼花缭乱，纷杂的音调使人听觉失灵，丰盛的美味使人口味败坏，骑马打猎使人心情狂躁，稀奇珍贵的东西使人行为失当。因此圣人只求填饱肚子而不追求声色之娱，所以抛弃那些外在的诱惑而选择内在的充实。",
    ai_comment: "在物欲横流的现代社会，此章尤其振聋发聩。老子并非否定感官享受，而是警告过度的感官刺激会使人丧失内在的感知力。'为腹不为目'——满足基本需求而不被欲望奴役，这是古今共通的生活智慧。"
  },
  {
    chapter: 13,
    title: "第十三章",
    title_en: "Chapter 13",
    content_cn: "宠辱若惊，贵大患若身。何谓宠辱若惊？宠为下，得之若惊，失之若惊，是谓宠辱若惊。何谓贵大患若身？吾所以有大患者，为吾有身，及吾无身，吾有何患！故贵以身为天下，若可寄天下；爱以身为天下，若可托天下。",
    pinyin: "Chǒng rǔ ruò jīng, guì dà huàn ruò shēn. Hé wèi chǒng rǔ ruò jīng? Chǒng wéi xià, dé zhī ruò jīng, shī zhī ruò jīng, shì wèi chǒng rǔ ruò jīng. Hé wèi guì dà huàn ruò shēn? Wú suǒyǐ yǒu dà huàn zhě, wèi wú yǒu shēn, jí wú wú shēn, wú yǒu hé huàn! Gù guì yǐ shēn wéi tiānxià, ruò kě jì tiānxià; ài yǐ shēn wéi tiānxià, ruò kě tuō tiānxià.",
    translation_en: "Favor and disgrace cause alarm; regard great trouble as you regard your own body. What does it mean that favor and disgrace cause alarm? Favor is inferior; receiving it causes alarm, losing it causes alarm — this is what is meant. What does it mean to regard great trouble as your body? The reason I have great trouble is that I have a body. If I had no body, what trouble would I have? Therefore, one who values the world as his own body can be entrusted with the world; one who loves the world as his own body can be given the world.",
    interpretation: "得宠和受辱都会使人惊慌，重视大祸患就像重视自己的身体一样。为什么说得宠和受辱都令人惊慌呢？宠爱本身就是低下的，得到它会惊慌，失去它也会惊慌，这就叫宠辱若惊。为什么说重视大祸患如同重视自己的身体？我之所以有大祸患，是因为我有这个身体，如果我没有了身体，我还有什么祸患呢！所以能够像珍贵自身一样珍贵天下的人，才可以把天下寄托给他；能够像爱惜自身一样爱惜天下的人，才可以把天下托付给他。",
    ai_comment: "宠辱皆惊的根源在于对自我的执着。老子并非主张否定身体，而是引导我们超越对身体和自我的过度执着。当一个人能以爱惜自身的态度来爱惜天下万物时，他就达到了可以承担天下重任的境界。"
  },
  {
    chapter: 14,
    title: "第十四章",
    title_en: "Chapter 14",
    content_cn: "视之不见名曰夷，听之不闻名曰希，搏之不得名曰微。此三者不可致诘，故混而为一。其上不皦，其下不昧。绳绳不可名，复归于无物，是谓无状之状，无物之象。是谓惚恍。迎之不见其首，随之不见其后。执古之道，以御今之有，能知古始，是谓道纪。",
    pinyin: "Shì zhī bù jiàn míng yuē yí, tīng zhī bù wén míng yuē xī, bó zhī bù dé míng yuē wēi. Cǐ sān zhě bù kě zhì jié, gù hùn ér wéi yī. Qí shàng bù jiǎo, qí xià bù mèi. Shéng shéng bù kě míng, fù guī yú wú wù, shì wèi wú zhuàng zhī zhuàng, wú wù zhī xiàng. Shì wèi hū huǎng. Yíng zhī bù jiàn qí shǒu, suí zhī bù jiàn qí hòu. Zhí gǔ zhī dào, yǐ yù jīn zhī yǒu, néng zhī gǔ shǐ, shì wèi dào jì.",
    translation_en: "Look at it — it cannot be seen; it is called formless. Listen to it — it cannot be heard; it is called soundless. Grasp at it — it cannot be caught; it is called intangible. These three cannot be further inquired into, so they merge into one. Its rising is not bright; its setting is not dark. Ceaselessly, ceaselessly, it cannot be named, and returns to nothingness. This is the form of the formless, the image of the imageless — this is called the elusive. Meet it and you do not see its face; follow it and you do not see its back. Hold to the ancient Tao to master present existence. To know the ancient beginning is the essence of the Tao.",
    interpretation: "看它看不见叫做'夷'，听它听不到叫做'希'，摸它摸不着叫做'微'。这三方面无法追究到底，所以它们混合为一体。它上面不明亮，下面不暗昧。连绵不断而无法命名，最终回归于没有任何具体事物的状态。这就是没有形状的形状、没有实物的形象，叫做恍惚。迎着它看不见它的前头，跟着它看不见它的后面。把握自古以来就存在的道，来驾驭当今的万事万物，能认识事物的本源，这就叫做道的纲领。",
    ai_comment: "老子通过'视、听、搏'三个感官维度描述道的不可感知性，最终将其统一为'惚恍'。道超越了感官经验，却又是一切存在的基础。掌握了这个亘古不变的道，就能理解并应对当下的一切变化。"
  },
  {
    chapter: 15,
    title: "第十五章",
    title_en: "Chapter 15",
    content_cn: "古之善为士者，微妙玄通，深不可识。夫唯不可识，故强为之容。豫焉若冬涉川，犹兮若畏四邻，俨兮其若容，涣兮若冰之将释，敦兮其若朴，旷兮其若谷，混兮其若浊。孰能浊以静之徐清？孰能安以久动之徐生？保此道者不欲盈，夫唯不盈，故能蔽不新成。",
    pinyin: "Gǔ zhī shàn wéi shì zhě, wēimiào xuán tōng, shēn bù kě shí. Fú wéi bù kě shí, gù qiǎng wéi zhī róng. Yù yān ruò dōng shè chuān, yóu xī ruò wèi sì lín, yǎn xī qí ruò róng, huàn xī ruò bīng zhī jiāng shì, dūn xī qí ruò pǔ, kuàng xī qí ruò gǔ, hùn xī qí ruò zhuó. Shú néng zhuó yǐ jìng zhī xú qīng? Shú néng ān yǐ jiǔ dòng zhī xú shēng? Bǎo cǐ dào zhě bù yù yíng, fú wéi bù yíng, gù néng bì bù xīn chéng.",
    translation_en: "The ancient masters of the Tao were subtle, mysterious, and penetrating — too deep to be understood. Because they cannot be understood, I can only describe their appearance: cautious, like crossing a frozen river in winter; watchful, like being aware of neighbors on all sides; dignified, like a guest; yielding, like ice about to melt; simple, like uncarved wood; open, like a valley; opaque, like muddy water. Who can wait quietly while the mud settles? Who can remain still until the moment of action? Those who hold to this Tao do not seek to be full. Because they are not full, they can wear out without being renewed.",
    interpretation: "古代善于行道的人，精微奥妙而通达，深刻到无法认识。正因为无法认识，所以只能勉强来描述他们的样子：小心谨慎啊，像冬天踩着冰过河；警觉戒备啊，像提防着周围的威胁；端庄恭敬啊，像做客一般；消融流散啊，像冰将要融化；敦厚朴实啊，像未经雕琢的原木；旷达开阔啊，像深山的幽谷；浑厚包容啊，像浊水一般。谁能使浑浊在静中慢慢澄清？谁能在安定中慢慢产生生机？保持这种道的人不求盈满，正因为不盈满，所以能够历久弥新。",
    ai_comment: "七个比喻生动地刻画了得道者的气象：谨慎而不畏缩、庄重而不僵硬、质朴而不粗陋。最精妙的是'浊以静之徐清'——不是强行去除浑浊，而是安静等待，让一切自然澄清。这是对急躁与功利心态的最好解药。"
  },
  {
    chapter: 16,
    title: "第十六章",
    title_en: "Chapter 16",
    content_cn: "致虚极，守静笃，万物并作，吾以观复。夫物芸芸，各复归其根。归根曰静，是谓复命。复命曰常，知常曰明，不知常，妄作，凶。知常容，容乃公，公乃王，王乃天，天乃道，道乃久，没身不殆。",
    pinyin: "Zhì xū jí, shǒu jìng dǔ, wànwù bìng zuò, wú yǐ guān fù. Fú wù yún yún, gè fù guī qí gēn. Guī gēn yuē jìng, shì wèi fù mìng. Fù mìng yuē cháng, zhī cháng yuē míng, bù zhī cháng, wàng zuò, xiōng. Zhī cháng róng, róng nǎi gōng, gōng nǎi wáng, wáng nǎi tiān, tiān nǎi dào, dào nǎi jiǔ, mò shēn bù dài.",
    translation_en: "Attain utmost emptiness; hold firm to stillness. All things arise together, and I watch their return. All things flourish, and each returns to its root. Returning to the root is called stillness; stillness is called returning to destiny. Returning to destiny is called the eternal; knowing the eternal is called enlightenment. Not knowing the eternal leads to reckless acts and misfortune. Knowing the eternal brings tolerance; tolerance brings impartiality; impartiality brings kingliness; kingliness brings heavenliness; heavenliness brings the Tao; the Tao brings endurance. To the end of life, one is free from danger.",
    interpretation: "使心灵达到极度虚空的境界，坚守清静。万物一起生长发展，我从中观察它们循环往复的规律。万物纷纷芸芸，最终各自回归到它们的根本。回归根本叫做静，这就叫做回复本性。回复本性叫做常道，认识常道叫做明智。不认识常道，就会轻举妄动，招来灾祸。认识常道就能包容一切，包容一切就能公正无私，公正无私就能统领万方，统领万方就能合乎天道，合乎天道就能合乎大道，合乎大道就能长久，终身不会有危险。",
    ai_comment: "此章描述了一条从修身到悟道的完整路径：虚静→观复→归根→知常→容→公→王→天→道→久。核心是'归根'的智慧——在万物纷繁变化中看到不变的本质，在喧嚣中保持内心的宁静。"
  },
  {
    chapter: 17,
    title: "第十七章",
    title_en: "Chapter 17",
    content_cn: "太上，下知有之。其次，亲而誉之。其次，畏之。其次，侮之。信不足焉，有不信焉。悠兮其贵言。功成事遂，百姓皆谓我自然。",
    pinyin: "Tài shàng, xià zhī yǒu zhī. Qí cì, qīn ér yù zhī. Qí cì, wèi zhī. Qí cì, wǔ zhī. Xìn bù zú yān, yǒu bù xìn yān. Yōu xī qí guì yán. Gōng chéng shì suì, bǎixìng jiē wèi wǒ zìrán.",
    translation_en: "The best rulers are barely known to exist. Next come those who are loved and praised. Next come those who are feared. Next come those who are despised. When trust is lacking, there is no trust in return. How careful, how sparing of words! When the work is done and affairs are completed, the people all say, 'We did it ourselves.'",
    interpretation: "最好的统治者，人民只知道他的存在。次一等的，人民亲近他、赞誉他。再次一等的，人民畏惧他。最差的，人民轻蔑他。统治者的诚信不足，人民自然不会信任他。最好的统治者多么悠闲啊，很少发号施令。事情做成了，百姓都说'我们自然就是这样的'。",
    ai_comment: "老子描述了四个层次的领导力，最高明的领导如同空气般存在——不可或缺却不被注意。当百姓觉得一切都是自然而然发生的，才是最高超的治理艺术。这与现代管理学中'授权型领导'的理念不谋而合。"
  },
  {
    chapter: 18,
    title: "第十八章",
    title_en: "Chapter 18",
    content_cn: "大道废，有仁义；慧智出，有大伪；六亲不和，有孝慈；国家昏乱，有忠臣。",
    pinyin: "Dà dào fèi, yǒu rén yì; huì zhì chū, yǒu dà wěi; liù qīn bù hé, yǒu xiào cí; guójiā hūn luàn, yǒu zhōng chén.",
    translation_en: "When the great Tao is abandoned, benevolence and righteousness appear. When wisdom and cleverness emerge, great hypocrisy arises. When family relations are not harmonious, filial piety and parental love appear. When the country falls into chaos, loyal ministers emerge.",
    interpretation: "大道被废弃了，才会出现仁义；聪明智慧出现了，才会有严重的虚伪；家庭关系不和睦了，才会有孝慈的提倡；国家陷入混乱了，才会出现忠臣。",
    ai_comment: "这是老子最犀利的批判之一：当我们大力提倡某种美德时，恰恰说明那种美德已经缺失。仁义、孝慈、忠诚这些概念的出现，本身就是道衰落的征兆。真正的和谐社会不需要刻意标榜美德，因为美德已融入日常。"
  },
  {
    chapter: 19,
    title: "第十九章",
    title_en: "Chapter 19",
    content_cn: "绝圣弃智，民利百倍；绝仁弃义，民复孝慈；绝巧弃利，盗贼无有。此三者，以为文不足，故令有所属，见素抱朴，少私寡欲。",
    pinyin: "Jué shèng qì zhì, mín lì bǎi bèi; jué rén qì yì, mín fù xiào cí; jué qiǎo qì lì, dào zéi wú yǒu. Cǐ sān zhě, yǐ wéi wén bù zú, gù lìng yǒu suǒ shǔ, xiàn sù bào pǔ, shǎo sī guǎ yù.",
    translation_en: "Abandon sagacity and discard wisdom, and the people will benefit a hundredfold. Abandon benevolence and discard righteousness, and the people will return to filial piety and love. Abandon skill and discard profit, and thieves and robbers will disappear. These three things are mere ornaments and are not enough. Therefore let the people have something to hold on to: show simplicity, embrace plainness, reduce selfishness, diminish desires.",
    interpretation: "抛弃聪明智巧，人民可以得到百倍的好处；抛弃仁义的说教，人民可以恢复孝慈的本性；抛弃投机取巧和追逐利益，盗贼就不会出现。这三条作为准则还不够，所以要让人们有所遵循：保持纯朴的本性，减少私心和欲望。",
    ai_comment: "老子主张回归本真，反对矫揉造作的道德说教。'见素抱朴'四个字是老子人生哲学的精髓：保持生命的本色，拥抱原初的朴素。当社会回到质朴的状态，那些刻意的道德标签自然就不再需要了。"
  },
  {
    chapter: 20,
    title: "第二十章",
    title_en: "Chapter 20",
    content_cn: "绝学无忧。唯之与阿，相去几何？善之与恶，相去若何？人之所畏，不可不畏。荒兮其未央哉！众人熙熙，如享太牢，如春登台。我独泊兮其未兆，如婴儿之未孩。傫傫兮若无所归。众人皆有余，而我独若遗。我愚人之心也哉！沌沌兮！俗人昭昭，我独昏昏；俗人察察，我独闷闷。澹兮其若海，飂兮若无止。众人皆有以，而我独顽似鄙。我独异于人，而贵食母。",
    pinyin: "Jué xué wú yōu. Wéi zhī yǔ ē, xiāng qù jǐ hé? Shàn zhī yǔ è, xiāng qù ruò hé? Rén zhī suǒ wèi, bù kě bù wèi. Huāng xī qí wèi yāng zāi! Zhòngrén xīxī, rú xiǎng tài láo, rú chūn dēng tái. Wǒ dú bó xī qí wèi zhào, rú yīng'ér zhī wèi hái. Lěi lěi xī ruò wú suǒ guī. Zhòngrén jiē yǒu yú, ér wǒ dú ruò yí. Wǒ yúrén zhī xīn yě zāi! Dùn dùn xī! Súrén zhāo zhāo, wǒ dú hūn hūn; súrén chá chá, wǒ dú mèn mèn. Dàn xī qí ruò hǎi, liù xī ruò wú zhǐ. Zhòngrén jiē yǒu yǐ, ér wǒ dú wán sì bǐ. Wǒ dú yì yú rén, ér guì sì mǔ.",
    translation_en: "Abandon learning and there will be no sorrow. How much difference is there between 'yes' and 'no'? How much difference between 'good' and 'evil'? What others fear, I must also fear — how desolate, with no end in sight! Everyone else is joyful, as if feasting at a great banquet, as if ascending a terrace in spring. I alone am inert, showing no sign, like an infant who has not yet smiled. Weary, as if I have nowhere to go. Everyone has plenty; I alone seem to have lost everything. Mine is the mind of a fool — so dull! Ordinary people are bright; I alone am dim. Ordinary people are sharp; I alone am muddled. Calm as the sea, drifting as if without purpose. Everyone has a reason; I alone am stubborn and uncouth. I alone am different from others, and value being nourished by the Mother.",
    interpretation: "断绝学问就没有忧虑。应诺与呵斥，相差有多少？美好与丑恶，又相差多少？人们所畏惧的，不能不畏惧。这种风气从远古以来就是如此啊！众人都兴高采烈，好像在享受盛大的宴席，好像在春天登高赏景。唯独我淡泊恬静没有一点儿征兆，像还不会笑的婴儿。疲倦啊，好像没有归宿。众人都有多余的，唯独我好像什么都不够。我真是愚人的心肠啊！混混沌沌的！世人都是明明白白的，唯独我糊糊涂涂；世人都精精明明，唯独我昏昏沉沉。辽阔啊如大海，飘荡啊似乎没有止境。众人都有自己的用处，唯独我愚笨而鄙陋。我唯一与众不同的地方，就是以道为根本。",
    ai_comment: "这是老子最具个人色彩的自白。在众人追名逐利、精明世故的世界里，老子以'愚人'自居，展现了一种超越世俗智慧的更高境界。他的'昏昏''闷闷'并非真的愚钝，而是看透世相后的大智若愚，是对'母'——即道的本源——的坚守。"
  },
  {
    chapter: 21,
    title: "第二十一章",
    title_en: "Chapter 21",
    content_cn: "孔德之容，惟道是从。道之为物，惟恍惟惚。惚兮恍兮，其中有象；恍兮惚兮，其中有物。窈兮冥兮，其中有精；其精甚真，其中有信。自古及今，其名不去，以阅众甫。吾何以知众甫之状哉？以此。",
    pinyin: "Kǒng dé zhī róng, wéi dào shì cóng. Dào zhī wéi wù, wéi huǎng wéi hū. Hū xī huǎng xī, qí zhōng yǒu xiàng; huǎng xī hū xī, qí zhōng yǒu wù. Yǎo xī míng xī, qí zhōng yǒu jīng; qí jīng shén zhēn, qí zhōng yǒu xìn. Zì gǔ jí jīn, qí míng bù qù, yǐ yuè zhòng fǔ. Wú hé yǐ zhī zhòng fǔ zhī zhuàng zāi? Yǐ cǐ.",
    translation_en: "The appearance of great virtue follows only the Tao. The Tao as a thing is elusive and intangible. Intangible and elusive, yet within it there is form. Elusive and intangible, yet within it there is substance. Deep and dark, within it there is essence. This essence is very real; within it there is truth. From ancient times to the present, its name has never faded, through which we may perceive the origin of all things. How do I know the nature of all origins? Through this.",
    interpretation: "大德的形态，是随着道而变化的。道作为一种存在，是恍恍惚惚的。恍惚之中，有形象；恍惚之中，有实物。幽深渺茫之中，有精质；这精质是非常真实的，其中包含着信验。从古到今，它的名称不会消失，通过它可以认识万物的本源。我怎么知道万物本源的状况呢？就是通过道。",
    ai_comment: "老子描绘了道的'恍惚'状态——介于有无之间、虚实之际。这并非模糊不清，而是一种超越了明确概念界定的更高层次的真实。道中有象、有物、有精、有信，说明道虽然不可感知，却绝非虚无。"
  },
  {
    chapter: 22,
    title: "第二十二章",
    title_en: "Chapter 22",
    content_cn: "曲则全，枉则直，洼则盈，敝则新，少则得，多则惑。是以圣人抱一，为天下式。不自见故明，不自是故彰，不自伐故有功，不自矜故长。夫唯不争，故天下莫能与之争。古之所谓曲则全者，岂虚言哉！诚全而归之。",
    pinyin: "Qū zé quán, wǎng zé zhí, wā zé yíng, bì zé xīn, shǎo zé dé, duō zé huò. Shì yǐ shèngrén bào yī, wéi tiānxià shì. Bù zì xiàn gù míng, bù zì shì gù zhāng, bù zì fá gù yǒu gōng, bù zì jīn gù cháng. Fú wéi bù zhēng, gù tiānxià mò néng yǔ zhī zhēng. Gǔ zhī suǒ wèi qū zé quán zhě, qǐ xū yán zāi! Chéng quán ér guī zhī.",
    translation_en: "Yield and remain whole; bend and remain straight; be hollow and be filled; be worn out and be renewed; have little and gain; have much and be confused. Therefore the sage embraces the One and becomes a model for the world. He does not display himself, so he shines; he does not justify himself, so he is distinguished; he does not boast, so he has merit; he does not glorify himself, so he endures. Because he does not compete, no one in the world can compete with him. The ancient saying 'Yield and remain whole' — is this an empty saying? Truly, wholeness returns to the one who yields.",
    interpretation: "委曲反而能保全，弯曲反而能伸直，低洼反而能充盈，破旧反而能更新，少取反而能多得，贪多反而会迷惑。所以圣人坚守大道，成为天下的典范。不自我表现反而明显，不自以为是反而彰显，不自我夸耀反而有功，不自高自大反而能长久。正因为不跟人争，所以天下没有人能和他争。古时候所说的'委曲求全'这句话，难道是空话吗？确实能保全自己并归于道。",
    ai_comment: "以退为进、以柔克刚是老子哲学的核心策略。这不是虚伪的谦逊，而是深刻理解了事物发展规律后的明智选择。不争是最高明的竞争——当你放弃了与人争斗，你就进入了一个无人能与之竞争的维度。"
  },
  {
    chapter: 23,
    title: "第二十三章",
    title_en: "Chapter 23",
    content_cn: "希言自然。故飘风不终朝，骤雨不终日。孰为此者？天地。天地尚不能久，而况于人乎？故从事于道者，道者同于道，德者同于德，失者同于失。同于道者，道亦乐得之；同于德者，德亦乐得之；同于失者，失亦乐得之。信不足焉，有不信焉。",
    pinyin: "Xī yán zìrán. Gù piāo fēng bù zhōng zhāo, zhòu yǔ bù zhōng rì. Shú wéi cǐ zhě? Tiāndì. Tiāndì shàng bù néng jiǔ, ér kuàng yú rén hū? Gù cóngshì yú dào zhě, dào zhě tóng yú dào, dé zhě tóng yú dé, shī zhě tóng yú shī. Tóng yú dào zhě, dào yì lè dé zhī; tóng yú dé zhě, dé yì lè dé zhī; tóng yú shī zhě, shī yì lè dé zhī. Xìn bù zú yān, yǒu bù xìn yān.",
    translation_en: "Sparse words are natural. A gusty wind does not last all morning; a sudden rain does not last all day. What causes these? Heaven and earth. If even heaven and earth cannot sustain things forever, how much less can humans? Therefore, one who follows the Tao identifies with the Tao; one who follows virtue identifies with virtue; one who follows loss identifies with loss. One who identifies with the Tao, the Tao also gladly embraces; one who identifies with virtue, virtue gladly embraces; one who identifies with loss, loss also gladly claims. When trust is lacking, there is no trust in return.",
    interpretation: "少说话才合乎自然。所以狂风不会吹一个早晨，暴雨不会下一整天。是谁造成了这样的情况？是天地。天地的变化尚且不能持久，何况是人的作为呢？所以修道的人，行道的就与道合一，修德的就与德合一，失道失德的就与失败合一。与道合一的，道也乐于得到他；与德合一的，德也乐于得到他；与失败合一的，失败也来找他。诚信不足的人，别人也不会信任他。",
    ai_comment: "老子以暴风骤雨为喻，说明任何剧烈的行为都不能持久。真正持久的力量是温和的、平静的、顺应自然的。同时揭示了一个深刻的共振法则：你与什么合一，什么就会回应你。这就是道家的'感应'原理。"
  },
  {
    chapter: 24,
    title: "第二十四章",
    title_en: "Chapter 24",
    content_cn: "企者不立，跨者不行，自见者不明，自是者不彰，自伐者无功，自矜者不长。其在道也，曰余食赘行。物或恶之，故有道者不处。",
    pinyin: "Qì zhě bù lì, kuà zhě bù xíng, zì xiàn zhě bù míng, zì shì zhě bù zhāng, zì fá zhě wú gōng, zì jīn zhě bù cháng. Qí zài dào yě, yuē yú shí zhuì xíng. Wù huò wù zhī, gù yǒu dào zhě bù chǔ.",
    translation_en: "He who stands on tiptoe does not stand firm. He who strides cannot walk far. He who shows himself does not shine. He who justifies himself is not distinguished. He who boasts has no merit. He who glorifies himself will not endure. In terms of the Tao, these are called excess food and unnecessary action. All creatures detest them. Therefore the one who has the Tao does not abide in them.",
    interpretation: "踮起脚跟的人站不稳，迈大步的人走不远。自我表现的人反而不明白，自以为是的人反而不彰显，自我夸耀的人反而没功劳，自高自大的人反而不长久。这些行为从道的角度来看，就像是多余的食物和赘余的行为。连万物都厌恶它们，所以有道的人不会这样做。",
    ai_comment: "老子用最日常的观察揭示真理：踮脚站不稳、跨步走不远。一切急功近利、出风头的行为都是违反自然的。真正的光芒不需要自我炫耀，真正的成就不需要自我标榜。沉稳、谦逊、内敛，才是持久的姿态。"
  },
  {
    chapter: 25,
    title: "第二十五章",
    title_en: "Chapter 25",
    content_cn: "有物混成，先天地生。寂兮寥兮，独立不改，周行而不殆，可以为天下母。吾不知其名，字之曰道，强为之名曰大。大曰逝，逝曰远，远曰反。故道大，天大，地大，王亦大。域中有四大，而王居其一焉。人法地，地法天，天法道，道法自然。",
    pinyin: "Yǒu wù hùn chéng, xiān tiāndì shēng. Jì xī liáo xī, dúlì bù gǎi, zhōu xíng ér bù dài, kěyǐ wéi tiānxià mǔ. Wú bù zhī qí míng, zì zhī yuē dào, qiǎng wéi zhī míng yuē dà. Dà yuē shì, shì yuē yuǎn, yuǎn yuē fǎn. Gù dào dà, tiān dà, dì dà, wáng yì dà. Yù zhōng yǒu sì dà, ér wáng jū qí yī yān. Rén fǎ dì, dì fǎ tiān, tiān fǎ dào, dào fǎ zìrán.",
    translation_en: "There was something formed from chaos that existed before heaven and earth. Silent and void, it stands alone and does not change, moves in cycles and does not tire — it can be regarded as the mother of all under heaven. I do not know its name, so I call it 'Tao.' Forced to give it a name, I call it 'Great.' Great means flowing; flowing means far-reaching; far-reaching means returning. Therefore the Tao is great, heaven is great, earth is great, and the king is also great. In the universe there are four greats, and the king is one of them. Humanity follows the earth, earth follows heaven, heaven follows the Tao, and the Tao follows its own nature.",
    interpretation: "有一个浑然一体的东西，在天地形成之前就已经存在了。无声无形，独立存在而不改变，循环运行而不停息，可以作为天地的母体。我不知道它的名字，给它取了个字叫'道'，勉强给它取名叫'大'。大就意味着运行，运行就意味着深远，深远就意味着返回。所以道大、天大、地大、王也大。宇宙间有四大，而王是其中之一。人取法地，地取法天，天取法道，道取法自然。",
    ai_comment: "'道法自然'是《道德经》最核心的命题之一。道不是一个外在的主宰者，而是以自然为法则——即依循事物本来的样子。'人法地，地法天，天法道，道法自然'构成了一个完美的存在层级，将人置于天地之间，与万物共同遵循道的运行。"
  },
  {
    chapter: 26,
    title: "第二十六章",
    title_en: "Chapter 26",
    content_cn: "重为轻根，静为躁君。是以圣人终日行不离辎重。虽有荣观，燕处超然，奈何万乘之主，而以身轻天下？轻则失本，躁则失君。",
    pinyin: "Zhòng wéi qīng gēn, jìng wéi zào jūn. Shì yǐ shèngrén zhōng rì xíng bù lí zī zhòng. Suī yǒu róng guàn, yàn chǔ chāo rán, nài hé wàn shèng zhī zhǔ, ér yǐ shēn qīng tiānxià? Qīng zé shī běn, zào zé shī jūn.",
    translation_en: "The heavy is the root of the light; the still is the master of the restless. Therefore the sage travels all day without leaving the baggage wagon. Though there are beautiful sights, he remains calm and detached. How can the lord of ten thousand chariots act lightly in the world? If he is light, he loses his root; if he is restless, he loses his mastery.",
    interpretation: "沉重是轻浮的根基，安静是躁动的主宰。因此圣人整天行走不离开辎重。虽然有华丽的景致，却安然处之、超然物外。为什么万乘大国的君主，却要以轻率的态度来治理天下呢？轻率就会失去根本，急躁就会丧失主导。",
    ai_comment: "重与轻、静与躁的辩证关系揭示了成大事者的必备品质：沉稳。老子提醒那些身处高位的人，越是权力巨大，越需要厚重与宁静。在浮躁的时代，这一提醒格外珍贵——轻率是一切失败的开始。"
  },
  {
    chapter: 27,
    title: "第二十七章",
    title_en: "Chapter 27",
    content_cn: "善行无辙迹，善言无瑕谪，善数不用筹策，善闭无关楗而不可开，善结无绳约而不可解。是以圣人常善救人，故无弃人；常善救物，故无弃物，是谓袭明。故善人者，不善人之师；不善人者，善人之资。不贵其师，不爱其资，虽智大迷，是谓要妙。",
    pinyin: "Shàn xíng wú zhé jì, shàn yán wú xiá zhé, shàn shǔ bù yòng chóu cè, shàn bì wú guān jiàn ér bù kě kāi, shàn jié wú shéng yuē ér bù kě jiě. Shì yǐ shèngrén cháng shàn jiù rén, gù wú qì rén; cháng shàn jiù wù, gù wú qì wù, shì wèi xí míng. Gù shànrén zhě, bù shàn rén zhī shī; bù shàn rén zhě, shàn rén zhī zī. Bù guì qí shī, bù ài qí zī, suī zhì dà mí, shì wèi yào miào.",
    translation_en: "A good traveler leaves no tracks; a good speaker makes no slips; a good counter needs no tally. A good door needs no bolts yet cannot be opened; a good knot needs no rope yet cannot be untied. Therefore the sage is always good at saving people, and so no one is abandoned; always good at saving things, and so nothing is wasted. This is called following the light. Thus the good person is the teacher of the not-good; the not-good person is the resource of the good. Not to value the teacher, not to love the resource — though one may be clever, this is the great confusion. This is called the essential mystery.",
    interpretation: "善于行走的不留痕迹，善于言谈的不会有过失，善于计算的不用筹码，善于关门的不用门闩却无法打开，善于打结的不用绳索却无法解开。因此圣人经常善于救助人，所以没有人被遗弃；经常善于利用万物，所以没有东西被浪费，这叫做承袭了明道。所以善人是不善之人的老师；不善之人是善人可以借鉴的。不尊重自己的老师，不珍惜可以借鉴的人，虽然自以为聪明实际上却很糊涂，这就是精微深奥的道理。",
    ai_comment: "真正高超的能力是无形无迹的——不露痕迹才是最高境界。老子进而提出善人与不善人互相成就的思想：每个人都是另一个人的镜子和资源。这种不弃人、不弃物的包容胸怀，体现了道的无差别平等精神。"
  },
  {
    chapter: 28,
    title: "第二十八章",
    title_en: "Chapter 28",
    content_cn: "知其雄，守其雌，为天下溪。为天下溪，常德不离，复归于婴儿。知其白，守其黑，为天下式。为天下式，常德不忒，复归于无极。知其荣，守其辱，为天下谷。为天下谷，常德乃足，复归于朴。朴散则为器，圣人用之则为官长。故大制不割。",
    pinyin: "Zhī qí xióng, shǒu qí cí, wéi tiānxià xī. Wéi tiānxià xī, cháng dé bù lí, fù guī yú yīng'ér. Zhī qí bái, shǒu qí hēi, wéi tiānxià shì. Wéi tiānxià shì, cháng dé bù tè, fù guī yú wújí. Zhī qí róng, shǒu qí rǔ, wéi tiānxià gǔ. Wéi tiānxià gǔ, cháng dé nǎi zú, fù guī yú pǔ. Pǔ sàn zé wéi qì, shèngrén yòng zhī zé wéi guān zhǎng. Gù dà zhì bù gē.",
    translation_en: "Know the masculine, hold to the feminine, and become a channel for the world. Being the world's channel, eternal virtue does not depart, and one returns to the state of an infant. Know the white, hold to the black, and become the pattern for the world. Being the world's pattern, eternal virtue does not err, and one returns to the infinite. Know honor, hold to humility, and become the valley of the world. Being the world's valley, eternal virtue is sufficient, and one returns to simplicity. When simplicity is broken up, it becomes useful vessels. The sage employs them as officers. Therefore the great system does not cut apart.",
    interpretation: "知道什么是刚强，却安守柔弱，甘做天下的溪流。甘做天下的溪流，永恒的德就不会离开，就能回归到婴儿般纯真的状态。知道什么是光明，却安守暗昧，甘做天下的模式。甘做天下的模式，永恒的德就不会有差错，就能回归到无穷无尽的境界。知道什么是荣耀，却安守卑辱，甘做天下的低谷。甘做天下的低谷，永恒的德就能充足，就能回归到朴实的本质。朴实的本质分散开来就成为各种器物，圣人运用它就成为百官之长。所以完善的制度是浑然一体的，不加割裂。",
    ai_comment: "知雄守雌、知白守黑、知荣守辱——三对对立中老子始终选择守住柔弱的一面。这不是软弱，而是深知刚强的本质后有意识的选择。回归婴儿、无极、朴——三个层次的回归，指向同一个方向：生命最初的完整与圆满。"
  },
  {
    chapter: 29,
    title: "第二十九章",
    title_en: "Chapter 29",
    content_cn: "将欲取天下而为之，吾见其不得已。天下神器，不可为也。为者败之，执者失之。故物或行或随，或歔或吹，或强或羸，或挫或隳。是以圣人去甚，去奢，去泰。",
    pinyin: "Jiāng yù qǔ tiānxià ér wéi zhī, wú jiàn qí bù dé yǐ. Tiānxià shén qì, bù kě wéi yě. Wéi zhě bài zhī, zhí zhě shī zhī. Gù wù huò xíng huò suí, huò xū huò chuī, huò qiáng huò léi, huò cuò huò huī. Shì yǐ shèngrén qù shèn, qù shē, qù tài.",
    translation_en: "Those who wish to take the world and act upon it, I see that they cannot succeed. The world is a sacred vessel and cannot be acted upon. Those who act on it fail; those who grasp it lose it. Among all things, some lead and some follow; some breathe gently and some breathe hard; some are strong and some are weak; some build up and some tear down. Therefore the sage avoids extremes, avoids excess, avoids extravagance.",
    interpretation: "想要治理天下而强加干预，我看他是达不到目的的。天下是神圣的器物，不可以强行干预。强行干预的就会破坏它，强行把持的就会失去它。因为万物，有的在前有的在后，有的缓吹有的急吹，有的强壮有的赢弱，有的能建设有的会毁坏。所以圣人要去除那些极端的、奢侈的、过度的东西。",
    ai_comment: "天下不是可以被操纵的工具，而是自有其灵性的存在。老子看到了强制干预的必然失败——越是想要控制，越是会失控。'去甚、去奢、去泰'三个'去'字，指出了治理的根本原则：中庸、节制、适度。"
  },
  {
    chapter: 30,
    title: "第三十章",
    title_en: "Chapter 30",
    content_cn: "以道佐人主者，不以兵强天下，其事好还。师之所处，荆棘生焉。大军之后，必有凶年。善有果而已，不敢以取强。果而勿矜，果而勿伐，果而勿骄，果而不得已，果而勿强。物壮则老，是谓不道，不道早已。",
    pinyin: "Yǐ dào zuǒ rén zhǔ zhě, bù yǐ bīng qiáng tiānxià, qí shì hào huán. Shī zhī suǒ chǔ, jīngjí shēng yān. Dà jūn zhī hòu, bì yǒu xiōng nián. Shàn yǒu guǒ ér yǐ, bù gǎn yǐ qǔ qiáng. Guǒ ér wù jīn, guǒ ér wù fá, guǒ ér wù jiāo, guǒ ér bùdéyǐ, guǒ ér wù qiáng. Wù zhuàng zé lǎo, shì wèi bù dào, bù dào zǎo yǐ.",
    translation_en: "One who uses the Tao to advise a ruler does not use force of arms to conquer the world, for these things tend to rebound. Where armies have camped, thorns and brambles grow. After a great war, there are always years of famine. A good general achieves his purpose and stops; he does not dare to use force to dominate. Achieve purpose without arrogance, without boasting, without pride; achieve purpose as a last resort, without force. Things that are overgrown soon decay — this is called departing from the Tao. What departs from the Tao comes to an early end.",
    interpretation: "以道来辅佐君主的人，不靠武力来逞强于天下，因为用兵这件事容易遭到报应。军队驻扎过的地方，就会长满荆棘。大战之后，必定会有荒年。善于用兵的人只求达到目的就行了，不敢凭借武力来逞强。达到目的而不矜持，达到目的而不夸耀，达到目的而不骄傲，达到目的是出于不得已，达到目的而不逞强。事物强盛了就会走向衰老，这就叫不合于道，不合于道的就会很快灭亡。",
    ai_comment: "老子的反战思想在此清晰表达：战争不仅破坏当下，更会留下长久的创伤。五个'果而'连用，强调即使不得已动用武力，也必须保持克制。'物壮则老'是宇宙法则——任何力量的过度膨胀都是衰败的开始。"
  },
  {
    chapter: 31,
    title: "第三十一章",
    title_en: "Chapter 31",
    content_cn: "夫佳兵者，不祥之器。物或恶之，故有道者不处。君子居则贵左，用兵则贵右。兵者，不祥之器，非君子之器。不得已而用之，恬淡为上，胜而不美。而美之者，是乐杀人。夫乐杀人者，则不可以得志于天下矣。吉事尚左，凶事尚右。偏将军居左，上将军居右，言以丧礼处之。杀人之众，以哀悲泣之，战胜，以丧礼处之。",
    pinyin: "Fú jiā bīng zhě, bù xiáng zhī qì. Wù huò wù zhī, gù yǒu dào zhě bù chǔ. Jūnzǐ jū zé guì zuǒ, yòng bīng zé guì yòu. Bīng zhě, bù xiáng zhī qì, fēi jūnzǐ zhī qì. Bùdéyǐ ér yòng zhī, tiándàn wéi shàng, shèng ér bù měi. Ér měi zhī zhě, shì yào shā rén. Fú yào shā rén zhě, zé bù kěyǐ dé zhì yú tiānxià yǐ. Jí shì shàng zuǒ, xiōng shì shàng yòu. Piān jiāngjūn jū zuǒ, shàng jiāngjūn jū yòu, yán yǐ sāng lǐ chǔ zhī. Shā rén zhī zhòng, yǐ āi bēi qì zhī, zhàn shèng, yǐ sāng lǐ chǔ zhī.",
    translation_en: "Fine weapons are instruments of misfortune. All creatures detest them, so one who follows the Tao does not keep them. The gentleman at home honors the left; in war he honors the right. Weapons are instruments of misfortune, not the instruments of a gentleman. When forced to use them, it is best to do so with calm restraint; even in victory there is no beauty. One who finds beauty in it delights in slaughter. One who delights in slaughter cannot achieve his purpose in the world. In happy occasions, the left is honored; in sad occasions, the right. The lieutenant general stands on the left; the commanding general stands on the right — that is, they are arranged as in funeral rites. When many people are killed, weep for them with grief and sorrow. When victorious in battle, observe the rites of mourning.",
    interpretation: "精良的武器是不祥的东西，万物都厌恶它们，所以有道的人不使用。君子平时以左边为尊，用兵打仗时以右边为尊。武器是不祥的东西，不是君子所使用的。不得已而使用时，以恬淡为上策，即使胜利了也不要沾沾自喜。以打胜仗为美好的人，就是喜欢杀人的人。喜欢杀人的人，就不可能在天下得志。吉庆的事以左边为上，丧事以右边为上。偏将军居于左边，上将军居于右边，就是说要用丧礼来对待战争。杀了很多人，要以悲哀的心情来哀悼他们；打了胜仗，要用丧礼来处理。",
    ai_comment: "以丧礼处战胜——这是人类文明史上最深沉的反战宣言。老子不仅反对战争，更反对歌颂战争。胜利的背后是无数生命的消逝，值得的是哀悼而非庆祝。这种悲悯情怀超越了时代，至今仍是和平主义的精神源泉。"
  },
  {
    chapter: 32,
    title: "第三十二章",
    title_en: "Chapter 32",
    content_cn: "道常无名，朴虽小，天下莫能臣也。侯王若能守之，万物将自宾。天地相合以降甘露，民莫之令而自均。始制有名，名亦既有，夫亦将知止。知止可以不殆。譬道之在天下，犹川谷之于江海。",
    pinyin: "Dào cháng wú míng, pǔ suī xiǎo, tiānxià mò néng chén yě. Hóu wáng ruò néng shǒu zhī, wànwù jiāng zì bīn. Tiāndì xiānghé yǐ jiàng gān lù, mín mò zhī lìng ér zì jūn. Shǐ zhì yǒu míng, míng yì jì yǒu, fú yì jiāng zhī zhǐ. Zhī zhǐ kěyǐ bù dài. Pì dào zhī zài tiānxià, yóu chuān gǔ zhī yú jiāng hǎi.",
    translation_en: "The Tao is eternally nameless. Though its simplicity seems small, the world cannot make it submit. If kings and lords could hold to it, all things would naturally pay homage. Heaven and earth would unite to send sweet dew, and the people, without being commanded, would naturally be at peace. When institutions begin, names appear. Once names appear, one should know where to stop. Knowing when to stop prevents danger. The Tao in the world is like rivers and streams flowing into the sea.",
    interpretation: "道永远是无名而质朴的。虽然微小却没有什么能使它臣服。侯王若能持守它，万物将会自然归顺。天地之气相合就会降下甘露，人民不需要命令就会自然均匀。当制度开始建立，各种名分就产生了。名分既已有了，就要知道适可而止。知道适可而止就不会有危险。道存在于天下，就像溪流汇入江海一样自然。",
    ai_comment: "道虽无名质朴、看似微小，却拥有不可征服的力量。这与老子一贯推崇的柔弱胜刚强思想一脉相承。'知止不殆'是老子反复强调的智慧——在名分和制度不断膨胀的过程中，懂得适时停止，才能避免危险。"
  },
  {
    chapter: 33,
    title: "第三十三章",
    title_en: "Chapter 33",
    content_cn: "知人者智，自知者明。胜人者有力，自胜者强。知足者富，强行者有志，不失其所者久，死而不亡者寿。",
    pinyin: "Zhī rén zhě zhì, zì zhī zhě míng. Shèng rén zhě yǒu lì, zì shèng zhě qiáng. Zhī zú zhě fù, qiáng xíng zhě yǒu zhì, bù shī qí suǒ zhě jiǔ, sǐ ér bù wáng zhě shòu.",
    translation_en: "He who knows others is wise; he who knows himself is enlightened. He who conquers others has physical strength; he who conquers himself is truly strong. He who knows contentment is rich. He who perseveres has will. He who does not lose his place endures. He who dies but is not forgotten lives on.",
    interpretation: "能认识别人的人是有智慧的，能认识自己的人才是明达的。能战胜别人的人是有力量的，能战胜自己的人才是真正的强者。知道满足的人才是富有的。坚持力行的人才是有志向的。不失去自己立足之地的人才能长久。死后精神不灭的人才是真正的长寿。",
    ai_comment: "八句话涵盖了自知、自胜、知足、有志、持守、不朽六大人生课题。老子把'自知'置于'知人'之上，把'自胜'置于'胜人'之上，说明最伟大的战役不在外界，而在内心。'死而不亡者寿'更将生命的意义提升到精神永恒的层面。"
  },
  {
    chapter: 34,
    title: "第三十四章",
    title_en: "Chapter 34",
    content_cn: "大道泛兮，其可左右。万物恃之而生而不辞，功成不名有，衣养万物而不为主，常无欲，可名于小；万物归焉而不为主，可名为大。以其终不自为大，故能成其大。",
    pinyin: "Dà dào fàn xī, qí kě zuǒ yòu. Wànwù shì zhī ér shēng ér bù cí, gōng chéng bù míng yǒu, yī yǎng wànwù ér bù wéi zhǔ, cháng wú yù, kě míng yú xiǎo; wànwù guī yān ér bù wéi zhǔ, kě míng wéi dà. Yǐ qí zhōng bù zì wéi dà, gù néng chéng qí dà.",
    translation_en: "The great Tao flows everywhere; it can go left or right. All things depend on it for life, and it does not refuse them. When its work is done, it claims no credit. It clothes and nourishes all things but does not lord over them. Ever without desire, it can be called small. All things return to it yet it does not lord over them — it can be called great. Because it never considers itself great, it can achieve greatness.",
    interpretation: "大道广泛无边，无所不到。万物依靠它生长而它不推辞，功业成就了也不自居有功。它养育万物而不自以为主宰，永远没有私欲，可以称它为渺小；万物归附于它而它不自以为主宰，可以称它为伟大。正因为它始终不认为自己伟大，所以才能成就其伟大。",
    ai_comment: "道的伟大恰恰在于它从不自认为伟大。它生养万物、功成名就，却从不居功自傲。这种无私、无我的存在方式，是一种最高级的伟大。越是不追求伟大，越是能成就真正的伟大——这就是道的悖论之美。"
  },
  {
    chapter: 35,
    title: "第三十五章",
    title_en: "Chapter 35",
    content_cn: "执大象，天下往；往而不害，安平太。乐与饵，过客止。道之出口，淡乎其无味，视之不足见，听之不足闻，用之不足既。",
    pinyin: "Zhí dà xiàng, tiānxià wǎng; wǎng ér bù hài, ān píng tài. Yuè yǔ ěr, guò kè zhǐ. Dào zhī chūkǒu, dàn hū qí wú wèi, shì zhī bù zú jiàn, tīng zhī bù zú wén, yòng zhī bù zú jì.",
    translation_en: "Hold fast to the great image, and all under heaven will come. They come and are not harmed, but find safety, peace, and contentment. Music and fine food will make a passing guest pause. But words about the Tao seem bland and flavorless. Look for it — it cannot be seen. Listen for it — it cannot be heard. Use it — it cannot be exhausted.",
    interpretation: "掌握了大道的形象，天下人都会归往。归往而不受到伤害，于是天下太平安泰。音乐和美食，能使过路的人停下脚步。而道说出来，却是淡而无味。看它看不见，听它听不到，用它却用不完。",
    ai_comment: "音乐与美食虽然吸引人，却只能短暂停留过客；道虽然平淡无味，却能永恒地被运用而不枯竭。这正是感官享受与深层智慧的本质区别——浓烈的终将消逝，平淡的才能长存。"
  },
  {
    chapter: 36,
    title: "第三十六章",
    title_en: "Chapter 36",
    content_cn: "将欲歙之，必固张之；将欲弱之，必固强之；将欲废之，必固兴之；将欲夺之，必固与之，是谓微明。柔弱胜刚强。鱼不可脱于渊，国之利器不可以示人。",
    pinyin: "Jiāng yù xī zhī, bì gù zhāng zhī; jiāng yù ruò zhī, bì gù qiáng zhī; jiāng yù fèi zhī, bì gù xīng zhī; jiāng yù duó zhī, bì gù yǔ zhī, shì wèi wēi míng. Róu ruò shèng gāng qiáng. Yú bù kě tuō yú yuān, guó zhī lì qì bù kěyǐ shì rén.",
    translation_en: "That which is to be shrunk must first be stretched. That which is to be weakened must first be strengthened. That which is to be torn down must first be raised up. That which is to be taken must first be given. This is called subtle illumination. The soft and weak overcome the hard and strong. A fish cannot leave the deep waters. A nation's sharp weapons should not be displayed to the people.",
    interpretation: "想要收缩它，必先让它扩张；想要削弱它，必先让它强大；想要废弃它，必先让它兴盛；想要夺取它，必先给予它。这叫做微妙的智慧。柔弱能战胜刚强。鱼不能离开深水，国家的权柄利器不可以随便给人看。",
    ai_comment: "此章揭示了事物发展的辩证规律：物极必反。张之、强之、兴之、与之都是收缩、削弱、废弃、夺取的前奏。这不是阴谋权术，而是对自然规律的深刻洞察。理解了这一规律，就能在形势最好时保持警觉，在形势最差时看到希望。"
  },
  {
    chapter: 37,
    title: "第三十七章",
    title_en: "Chapter 37",
    content_cn: "道常无为而无不为，侯王若能守之，万物将自化。化而欲作，吾将镇之以无名之朴。无名之朴，夫亦将无欲。不欲以静，天下将自定。",
    pinyin: "Dào cháng wúwéi ér wú bù wéi, hóu wáng ruò néng shǒu zhī, wànwù jiāng zì huà. Huà ér yù zuò, wú jiāng zhèn zhī yǐ wú míng zhī pǔ. Wú míng zhī pǔ, fú yì jiāng wú yù. Bù yù yǐ jìng, tiānxià jiāng zì dìng.",
    translation_en: "The Tao is always without action, yet nothing is left undone. If kings and lords could hold to it, all things would transform by themselves. If during transformation desires arise, I would calm them with the nameless simplicity. The nameless simplicity will bring about freedom from desire. Without desire there is stillness, and the world settles by itself.",
    interpretation: "道永远是无为的，然而没有什么事情不是它做的。侯王如果能持守它，万物将会自行化育。化育过程中如果产生了欲望，我就用无名的质朴来镇服它。无名的质朴能使人清心寡欲。没有了欲望而归于宁静，天下自然就安定了。",
    ai_comment: "此章是《道经》的总结。'无为而无不为'是老子最核心的命题之一：不是什么都不做，而是不人为干预，让万物按照自身的规律自然发展。当欲望生起时，以质朴来安顿它——这是一种温和而有效的内在修养方法。"
  },
  {
    chapter: 38,
    title: "第三十八章",
    title_en: "Chapter 38",
    content_cn: "上德不德，是以有德；下德不失德，是以无德。上德无为而无以为，下德为之而有以为。上仁为之而无以为，上义为之而有以为，上礼为之而莫之应，则攘臂而扔之。故失道而后德，失德而后仁，失仁而后义，失义而后礼。夫礼者，忠信之薄而乱之首。前识者，道之华而愚之始。是以大丈夫处其厚，不居其薄；处其实，不居其华。故去彼取此。",
    pinyin: "Shàng dé bù dé, shì yǐ yǒu dé; xià dé bù shī dé, shì yǐ wú dé. Shàng dé wúwéi ér wú yǐ wéi, xià dé wéi zhī ér yǒu yǐ wéi. Shàng rén wéi zhī ér wú yǐ wéi, shàng yì wéi zhī ér yǒu yǐ wéi, shàng lǐ wéi zhī ér mò zhī yìng, zé rǎng bì ér rēng zhī. Gù shī dào ér hòu dé, shī dé ér hòu rén, shī rén ér hòu yì, shī yì ér hòu lǐ. Fú lǐ zhě, zhōng xìn zhī bó ér luàn zhī shǒu. Qián shí zhě, dào zhī huá ér yú zhī shǐ. Shì yǐ dà zhàngfu chǔ qí hòu, bù jū qí bó; chǔ qí shí, bù jū qí huá. Gù qù bǐ qǔ cǐ.",
    translation_en: "The highest virtue is not conscious of itself as virtue, and so really is virtue. The lowest virtue never loses sight of its virtue, and so is not true virtue. The highest virtue takes no action and has no intention; the lowest virtue takes action and has intention. The highest benevolence acts without intention; the highest righteousness acts with intention; the highest ritual acts but when no one responds, it rolls up its sleeves and resorts to force. Therefore, when the Tao is lost, virtue appears; when virtue is lost, benevolence appears; when benevolence is lost, righteousness appears; when righteousness is lost, ritual appears. Ritual is the husk of loyalty and faith, and the beginning of disorder. Foreknowledge is the flower of the Tao and the beginning of folly. Therefore the great person dwells in the thick, not the thin; dwells in the fruit, not the flower. So he rejects the one and accepts the other.",
    interpretation: "最高的德不自认为有德，所以才真正有德；低层次的德生怕失去德，所以反而没有真正的德。最高的德无所作为而且没有目的，低层次的德有所作为而且有目的。最高的仁有所作为但没有目的，最高的义有所作为而有目的，最高的礼有所作为但没人响应，就卷起袖子强迫人去做。所以失去了道才有德，失去了德才有仁，失去了仁才有义，失去了义才有礼。礼这个东西，是忠信的不足和祸乱的开始。先见之明，是道的虚华，是愚昧的开始。因此大丈夫立身于敦厚，不居于浅薄；立身于朴实，不居于浮华。所以抛弃浅薄浮华而选取敦厚朴实。",
    ai_comment: "此章是《德经》的开篇，描绘了从道到德、仁、义、礼的退化序列。当美德需要被刻意提倡和强制执行时，已经偏离了道的本真。真正的德如同呼吸般自然，不需要意识到自己在行德。老子警告：越是表面繁华精致的制度和礼法，越可能掩盖着衰败的本质。"
  },
  {
    chapter: 39,
    title: "第三十九章",
    title_en: "Chapter 39",
    content_cn: "昔之得一者，天得一以清，地得一以宁，神得一以灵，谷得一以盈，万物得一以生，侯王得一以为天下贞。其致之。天无以清将恐裂，地无以宁将恐发，神无以灵将恐歇，谷无以盈将恐竭，万物无以生将恐灭，侯王无以贵高将恐蹶。故贵以贱为本，高以下为基。是以侯王自谓孤寡不穀。此非以贱为本邪？非乎？故致数舆无舆。不欲琭琭如玉，珞珞如石。",
    pinyin: "Xī zhī dé yī zhě, tiān dé yī yǐ qīng, dì dé yī yǐ níng, shén dé yī yǐ líng, gǔ dé yī yǐ yíng, wànwù dé yī yǐ shēng, hóu wáng dé yī yǐ wéi tiānxià zhēn. Qí zhì zhī. Tiān wú yǐ qīng jiāng kǒng liè, dì wú yǐ níng jiāng kǒng fā, shén wú yǐ líng jiāng kǒng xiē, gǔ wú yǐ yíng jiāng kǒng jié, wànwù wú yǐ shēng jiāng kǒng miè, hóu wáng wú yǐ guì gāo jiāng kǒng jué. Gù guì yǐ jiàn wéi běn, gāo yǐ xià wéi jī. Shì yǐ hóu wáng zì wèi gū guǎ bù gǔ. Cǐ fēi yǐ jiàn wéi běn yé? Fēi hū? Gù zhì shù yù wú yù. Bù yù lù lù rú yù, luò luò rú shí.",
    translation_en: "From of old, those that obtained the One: heaven obtained the One and became clear; earth obtained the One and became stable; spirits obtained the One and became divine; valleys obtained the One and became full; all things obtained the One and came to life; kings and lords obtained the One and became rulers of the world. What made them so. Without clarity, heaven would crack; without stability, earth would quake; without divinity, spirits would fade; without fullness, valleys would dry up; without life, all things would perish; without nobility, kings would stumble. Therefore, the noble takes the humble as its root; the high takes the low as its foundation. Thus kings and lords call themselves 'orphaned,' 'desolate,' and 'unworthy.' Is this not taking the humble as root? Is it not? Therefore, the highest fame is no fame. Do not wish to glitter like jade, but be plain like a stone.",
    interpretation: "从前得到'一'（道）的：天得到一而清明，地得到一而安宁，神得到一而灵验，山谷得到一而充盈，万物得到一而生长，侯王得到一而成为天下的准则。推而言之，天不能清明恐怕要崩裂，地不能安宁恐怕要塌陷，神不能灵验恐怕要消失，山谷不能充盈恐怕要枯竭，万物不能生长恐怕要灭绝，侯王不能高贵恐怕要倾覆。所以高贵以卑贱为根本，高上以低下为基础。因此侯王自称为孤、寡、不穀。这不正是以卑贱为根本吗？所以最高的荣誉就是没有荣誉。不要追求像玉那样华美，而要像石头那样质朴。",
    ai_comment: "此章以'得一'为核心，揭示万物统一于道的真理。更深刻的是'贵以贱为本'的辩证关系——真正的尊贵建立在谦卑之上。侯王自称孤寡，不仅是谦辞，更是对这一真理的自觉认知。做一块朴实的石头，胜过做一块华丽的美玉。"
  },
  {
    chapter: 40,
    title: "第四十章",
    title_en: "Chapter 40",
    content_cn: "反者，道之动；弱者，道之用。天下万物生于有，有生于无。",
    pinyin: "Fǎn zhě, dào zhī dòng; ruò zhě, dào zhī yòng. Tiānxià wànwù shēng yú yǒu, yǒu shēng yú wú.",
    translation_en: "Returning is the movement of the Tao; weakness is the function of the Tao. All things under heaven are born from being; being is born from non-being.",
    interpretation: "循环往复是道的运动方式，柔弱是道的作用特点。天下万物产生于有形的存在，而有形的存在产生于无形的虚无。",
    ai_comment: "全书最短却最精炼的一章，仅用两句话概括了道的全部本质：运动规律是'反'（循环往复），作用方式是'弱'（柔弱取胜），存在层级是'有生于无'。三个维度勾勒出道的完整轮廓，字字千钧，言简意赅。"
  },
  {
    chapter: 41,
    title: "第四十一章",
    title_en: "Chapter 41",
    content_cn: "上士闻道，勤而行之；中士闻道，若存若亡；下士闻道，大笑之，不笑不足以为道。故建言有之：明道若昧，进道若退，夷道若颣。上德若谷，大白若辱，广德若不足，建德若偷，质真若渝。大方无隅，大器晚成，大音希声，大象无形。道隐无名，夫唯道善贷且成。",
    pinyin: "Shàng shì wén dào, qín ér xíng zhī; zhōng shì wén dào, ruò cún ruò wáng; xià shì wén dào, dà xiào zhī, bù xiào bù zú yǐ wéi dào. Gù jiàn yán yǒu zhī: míng dào ruò mèi, jìn dào ruò tuì, yí dào ruò lèi. Shàng dé ruò gǔ, dà bái ruò rǔ, guǎng dé ruò bù zú, jiàn dé ruò tōu, zhì zhēn ruò yú. Dà fāng wú yú, dà qì wǎn chéng, dà yīn xī shēng, dà xiàng wú xíng. Dào yǐn wú míng, fú wéi dào shàn dài qiě chéng.",
    translation_en: "When the best student hears about the Tao, he diligently practices it. When an average student hears about the Tao, he half believes it. When the worst student hears about the Tao, he laughs out loud. If he did not laugh, it would not be the Tao. Therefore there is a saying: The bright path seems dim; the advancing path seems retreating; the smooth path seems rough. The highest virtue seems like a valley; the greatest whiteness seems soiled; abundant virtue seems insufficient; firm virtue seems unsteady; solid truth seems changeable. The greatest square has no corners; the greatest vessel takes long to complete; the greatest music has the rarest sound; the greatest image has no form. The Tao hides in namelessness. Yet the Tao alone nourishes and completes all things.",
    interpretation: "上等之人听了道，就努力去实行；中等之人听了道，半信半疑；下等之人听了道，哈哈大笑。如果不被嘲笑，那就不够格称为道了。所以有这样的话：光明的道好像暗昧，前进的道好像后退，平坦的道好像崎岖。最高的德好像低谷，最洁白的好像有污垢，广大的德好像不够，刚健的德好像懒散，质朴纯真好像混浊。最方正的没有棱角，最大的器皿最晚完成，最大的乐音听起来无声，最大的形象看不见形迹。道隐藏在无名中，只有道善于帮助万物并使之成功。",
    ai_comment: "'大器晚成'、'大音希声'、'大象无形'是中国美学与哲学的经典命题。老子揭示了一个深刻的悖论：越是伟大的事物，越不像世人所期待的那个样子。下士笑道，恰恰证明了道超越了世俗认知。能在被嘲笑中坚持真理，本身就是修道。"
  },
  {
    chapter: 42,
    title: "第四十二章",
    title_en: "Chapter 42",
    content_cn: "道生一，一生二，二生三，三生万物。万物负阴而抱阳，冲气以为和。人之所恶，唯孤寡不穀，而王公以为称。故物，或损之而益，或益之而损。人之所教，我亦教之。强梁者不得其死，吾将以为教父。",
    pinyin: "Dào shēng yī, yī shēng èr, èr shēng sān, sān shēng wànwù. Wànwù fù yīn ér bào yáng, chōng qì yǐ wéi hé. Rén zhī suǒ wù, wéi gū guǎ bù gǔ, ér wáng gōng yǐ wéi chēng. Gù wù, huò sǔn zhī ér yì, huò yì zhī ér sǔn. Rén zhī suǒ jiào, wǒ yì jiào zhī. Qiáng liáng zhě bù dé qí sǐ, wú jiāng yǐ wéi jiào fù.",
    translation_en: "The Tao gives birth to the One; the One gives birth to Two; Two gives birth to Three; Three gives birth to all things. All things carry yin and embrace yang, and through the blending of qi they achieve harmony. What people detest — being orphaned, desolate, and unworthy — yet kings and lords use these as titles. Thus, things may be diminished yet increased, or increased yet diminished. What others teach, I also teach: 'The violent and forceful do not die natural deaths.' I shall make this the basis of my teaching.",
    interpretation: "道产生了一，一产生了二，二产生了三，三产生了万物。万物都背负着阴而怀抱着阳，阴阳二气交融而成为和谐的统一体。人们所厌恶的，就是孤、寡、不穀这些词，但是王公却用来自称。所以事物，有时减损它反而增益，有时增益它反而减损。别人所教导的，我也用来教导人。强暴的人不得好死，我把这作为教导的宗旨。",
    ai_comment: "'道生一，一生二，二生三，三生万物'是中国宇宙论的最精炼表述，描绘了从无到有、从一到万的创生过程。阴阳和谐是万物存在的基本模式，损益互转则是事物发展的基本规律。这一宏大的宇宙观至今仍深刻影响着中华文化。"
  },
  {
    chapter: 43,
    title: "第四十三章",
    title_en: "Chapter 43",
    content_cn: "天下之至柔，驰骋天下之至坚，无有入无间，吾是以知无为之有益。不言之教，无为之益，天下希及之。",
    pinyin: "Tiānxià zhī zhì róu, chíchěng tiānxià zhī zhì jiān, wú yǒu rù wú jiān, wú shì yǐ zhī wúwéi zhī yǒu yì. Bù yán zhī jiào, wúwéi zhī yì, tiānxià xī jí zhī.",
    translation_en: "The softest thing in the world overcomes the hardest thing in the world. That which has no substance enters where there is no gap. From this I know the benefit of non-action. Teaching without words, the benefit of non-action — few in the world can attain this.",
    interpretation: "天下最柔弱的东西，能够驾驭天下最坚硬的东西。无形的力量能够进入没有缝隙的地方。我因此懂得了无为的好处。不用言语的教化，无为的好处，天下很少有人能做到。",
    ai_comment: "水滴穿石、以柔克刚，老子再次强调柔弱的力量。更深层的含义是：无形的东西（如思想、精神、道）能渗透到任何有形之物无法到达的地方。不言之教比任何言语都有力，无为之益比任何行动都深远——这是最高效率的悖论。"
  },
  {
    chapter: 44,
    title: "第四十四章",
    title_en: "Chapter 44",
    content_cn: "名与身孰亲？身与货孰多？得与亡孰病？是故甚爱必大费，多藏必厚亡。知足不辱，知止不殆，可以长久。",
    pinyin: "Míng yǔ shēn shú qīn? Shēn yǔ huò shú duō? Dé yǔ wáng shú bìng? Shì gù shèn ài bì dà fèi, duō cáng bì hòu wáng. Zhī zú bù rǔ, zhī zhǐ bù dài, kěyǐ chángjiǔ.",
    translation_en: "Fame or your body — which is dearer? Your body or possessions — which is worth more? Gain or loss — which is more harmful? Therefore, excessive love surely leads to great cost; excessive hoarding surely leads to heavy loss. Know contentment and you will not be disgraced; know when to stop and you will not be endangered. Thus you can endure.",
    interpretation: "名声和身体哪个更亲近？身体和财物哪个更重要？得到和失去哪个更有害？因此过分吝惜必定会付出更大的代价，过多积藏必定会导致更大的损失。知道满足就不会受到侮辱，知道适可而止就不会有危险，这样才能长久平安。",
    ai_comment: "三个追问直击灵魂：名利与生命本身相比，孰轻孰重？老子并非反对名利本身，而是警告对名利的过度执着会损害生命的根本。'知足不辱，知止不殆'是千古不变的处世格言，也是对现代消费主义社会的深刻批判。"
  },
  {
    chapter: 45,
    title: "第四十五章",
    title_en: "Chapter 45",
    content_cn: "大成若缺，其用不弊。大盈若冲，其用不穷。大直若屈，大巧若拙，大辩若讷。躁胜寒，静胜热。清静为天下正。",
    pinyin: "Dà chéng ruò quē, qí yòng bù bì. Dà yíng ruò chōng, qí yòng bù qióng. Dà zhí ruò qū, dà qiǎo ruò zhuō, dà biàn ruò nè. Zào shèng hán, jìng shèng rè. Qīng jìng wéi tiānxià zhèng.",
    translation_en: "The greatest perfection seems imperfect, yet its use is never exhausted. The greatest fullness seems empty, yet its use is never ended. The greatest straightness seems curved; the greatest skill seems clumsy; the greatest eloquence seems like stuttering. Movement overcomes cold; stillness overcomes heat. Clarity and stillness set the world right.",
    interpretation: "最完满的好像有缺陷，但它的作用不会衰竭。最充盈的好像是空虚，但它的作用不会穷尽。最正直的好像弯曲，最灵巧的好像笨拙，最善辩的好像口吃。急躁能克服寒冷，清静能克服炎热。清静无为是天下的正道。",
    ai_comment: "大成若缺、大巧若拙——老子再次展现了'大'与'若'的辩证美学。真正的完美不是无懈可击的光滑，而是包含了缺憾的圆满；真正的技巧不是炫耀性的灵巧，而是回归自然的朴拙。清静为天下正——所有浮华最终要回归宁静。"
  },
  {
    chapter: 46,
    title: "第四十六章",
    title_en: "Chapter 46",
    content_cn: "天下有道，却走马以粪；天下无道，戎马生于郊。祸莫大于不知足，咎莫大于欲得，故知足之足，常足矣。",
    pinyin: "Tiānxià yǒu dào, què zǒu mǎ yǐ fèn; tiānxià wú dào, róng mǎ shēng yú jiāo. Huò mò dà yú bù zhī zú, jiù mò dà yú yù dé, gù zhī zú zhī zú, cháng zú yǐ.",
    translation_en: "When the world has the Tao, warhorses are retired to plow the fields. When the world lacks the Tao, warhorses are bred at the frontier. No disaster is greater than not knowing contentment; no fault is greater than the desire for gain. Therefore, the contentment that comes from knowing when to be content is eternal contentment.",
    interpretation: "天下有道的时候，战马退回来耕种田地；天下无道的时候，连怀孕的母马都要上战场。最大的祸害莫过于不知足，最大的过错莫过于贪得无厌。所以知道满足的那种满足，才是永远的满足。",
    ai_comment: "战马耕田与战马生于郊，两个意象鲜明地对比了有道与无道的社会状态。老子将一切祸患的根源归结为'不知足'，将一切过错的根源归结为'欲得'。知足不是消极的安于现状，而是内心深处的富足感——当你不再匮乏，整个世界都富有了。"
  },
  {
    chapter: 47,
    title: "第四十七章",
    title_en: "Chapter 47",
    content_cn: "不出户，知天下；不窥牖，见天道。其出弥远，其知弥少。是以圣人不行而知，不见而名，不为而成。",
    pinyin: "Bù chū hù, zhī tiānxià; bù kuī yǒu, jiàn tiān dào. Qí chū mí yuǎn, qí zhī mí shǎo. Shì yǐ shèngrén bù xíng ér zhī, bù jiàn ér míng, bù wéi ér chéng.",
    translation_en: "Without going out the door, know the world. Without looking out the window, see the way of heaven. The farther one goes, the less one knows. Therefore the sage knows without traveling, perceives without looking, accomplishes without acting.",
    interpretation: "不出门就能知道天下事，不看窗外就能了解天道。外出得越远，知道的反而越少。因此圣人不必出行就能知晓事理，不必亲见就能明察秋毫，不必亲为就能成就事业。",
    ai_comment: "这并非鼓励闭门造车，而是强调内在的直觉智慧比外在的经验知识更为根本。当一个人真正把握了道的本质，就能以不变应万变，从细微处洞察全局。向外寻求知识是无穷尽的，向内求索智慧才能真正了悟。"
  },
  {
    chapter: 48,
    title: "第四十八章",
    title_en: "Chapter 48",
    content_cn: "为学日益，为道日损。损之又损，以至于无为，无为而无不为。取天下常以无事，及其有事，不足以取天下。",
    pinyin: "Wéi xué rì yì, wéi dào rì sǔn. Sǔn zhī yòu sǔn, yǐ zhì yú wúwéi, wúwéi ér wú bù wéi. Qǔ tiānxià cháng yǐ wú shì, jí qí yǒu shì, bù zú yǐ qǔ tiānxià.",
    translation_en: "In the pursuit of learning, one accumulates daily. In the pursuit of the Tao, one diminishes daily. Diminish and diminish again, until one arrives at non-action. Through non-action, nothing is left undone. To win the world, one must attend to nothing. When one attends to this and that, one is not fit to win the world.",
    interpretation: "求学问的人知识一天比一天增加，求道的人欲念一天比一天减少。减少再减少，最后达到无为的境界。无为而没有什么做不到的。治理天下要靠无为，如果总是折腾，就不够资格治理天下。",
    ai_comment: "学与道的方向恰恰相反：学是做加法，道是做减法。这一对比揭示了深刻的修行真理：智慧不是不断积累更多，而是不断放下更多。损之又损，直到回归最本真的状态——这才是真正的自由与力量。"
  },
  {
    chapter: 49,
    title: "第四十九章",
    title_en: "Chapter 49",
    content_cn: "圣人无常心，以百姓心为心。善者，吾善之；不善者，吾亦善之，德善。信者，吾信之；不信者，吾亦信之，德信。圣人在天下歙歙，为天下浑其心。百姓皆注其耳目，圣人皆孩之。",
    pinyin: "Shèngrén wú cháng xīn, yǐ bǎixìng xīn wéi xīn. Shàn zhě, wú shàn zhī; bù shàn zhě, wú yì shàn zhī, dé shàn. Xìn zhě, wú xìn zhī; bù xìn zhě, wú yì xìn zhī, dé xìn. Shèngrén zài tiānxià xī xī, wéi tiānxià hún qí xīn. Bǎixìng jiē zhù qí ěr mù, shèngrén jiē hái zhī.",
    translation_en: "The sage has no fixed mind; he takes the mind of the people as his mind. To the good I am good; to the not-good I am also good — thus goodness is attained. To the trustworthy I am trustworthy; to the untrustworthy I am also trustworthy — thus trust is attained. The sage, in governing the world, draws all minds into harmony. The people all fix their eyes and ears on him, and the sage treats them all as children.",
    interpretation: "圣人没有固定不变的心意，以百姓的心意为自己的心意。善良的人，我善待他；不善良的人，我也善待他，这样就可以使人人都变得善良。守信的人，我信任他；不守信的人，我也信任他，这样就可以使人人都变得守信。圣人治理天下时，收敛谨慎，使天下人的心归于纯朴。百姓都注目倾听，圣人把他们都当作孩子一样呵护。",
    ai_comment: "以善待不善、以信待不信——这是超越了世俗分别心的大慈大悲。圣人不是根据别人的行为来决定自己的态度，而是以恒定的善与信来感化一切人。这种无条件的善意，正是道的品质在人间的体现。"
  },
  {
    chapter: 50,
    title: "第五十章",
    title_en: "Chapter 50",
    content_cn: "出生入死。生之徒十有三，死之徒十有三。人之生动之死地，亦十有三。夫何故？以其生生之厚。盖闻善摄生者，陆行不遇兕虎，入军不被甲兵，兕无所投其角，虎无所措其爪，兵无所容其刃。夫何故？以其无死地。",
    pinyin: "Chū shēng rù sǐ. Shēng zhī tú shí yǒu sān, sǐ zhī tú shí yǒu sān. Rén zhī shēng dòng zhī sǐ dì, yì shí yǒu sān. Fú hé gù? Yǐ qí shēng shēng zhī hòu. Gài wén shàn shè shēng zhě, lù xíng bù yù sì hǔ, rù jūn bù bèi jiǎ bīng, sì wú suǒ tóu qí jiǎo, hǔ wú suǒ cuò qí zhǎo, bīng wú suǒ róng qí rèn. Fú hé gù? Yǐ qí wú sǐ dì.",
    translation_en: "From birth to death. Three in ten are followers of life; three in ten are followers of death; three in ten live but move toward death. Why is this? Because they live life too intensely. I have heard that one who is good at preserving life does not meet rhinoceroses or tigers when traveling on land, and is not touched by weapons when entering battle. The rhinoceros finds no place to thrust its horn; the tiger finds no place to sink its claws; weapons find no place to lodge their blades. Why is this? Because he has no place of death.",
    interpretation: "人从出生到死亡。长寿的人占十分之三，短命的人占十分之三，本来能长寿但自己走向死路的也占十分之三。这是什么原因呢？因为他们太过追求生活的丰厚。听说善于养生的人，在陆地上行走不会遇到犀牛和老虎，在战争中不会受到武器的伤害。犀牛找不到用角去顶他的地方，老虎找不到用爪去抓他的地方，兵器找不到刺入他身体的地方。这是什么缘故呢？因为他没有致死的要害。",
    ai_comment: "善于养生的最高境界不是防御外在的危险，而是内在没有'死地'——没有可以被攻击的弱点。过度追求物质生活的丰厚，反而制造了更多的死地。真正的安全来自内心的清净无欲，而非外在的防护。"
  },
  {
    chapter: 51,
    title: "第五十一章",
    title_en: "Chapter 51",
    content_cn: "道生之，德畜之，物形之，势成之。是以万物莫不尊道而贵德。道之尊，德之贵，夫莫之命而常自然。故道生之，德畜之。长之、育之、亭之、毒之、养之、覆之。生而不有，为而不恃，长而不宰，是谓玄德。",
    pinyin: "Dào shēng zhī, dé xù zhī, wù xíng zhī, shì chéng zhī. Shì yǐ wànwù mò bù zūn dào ér guì dé. Dào zhī zūn, dé zhī guì, fú mò zhī mìng ér cháng zìrán. Gù dào shēng zhī, dé xù zhī. Zhǎng zhī, yù zhī, tíng zhī, dú zhī, yǎng zhī, fù zhī. Shēng ér bù yǒu, wéi ér bù shì, zhǎng ér bù zǎi, shì wèi xuán dé.",
    translation_en: "The Tao gives birth to them; virtue nourishes them; matter shapes them; circumstances complete them. Therefore all things venerate the Tao and honor virtue. The veneration of the Tao and the honoring of virtue are not commanded but always natural. So the Tao gives birth to them, nourishes them, grows them, rears them, shelters them, nurtures them, supports them, and protects them. It gives birth without possessing, acts without relying, leads without dominating — this is called Mysterious Virtue.",
    interpretation: "道产生万物，德养育万物，万物呈现各种形态，环境使万物成长。因此万物没有不尊崇道而重视德的。道之所以被尊崇，德之所以被看重，是因为没有人命令它们这样做，它们总是自然而然的。所以道产生万物，德养育万物。使万物成长、发育、成熟、结果、培养、保护。产生万物而不占有，有所作为而不依仗，引导万物而不主宰，这就叫做深远的德。",
    ai_comment: "道生德畜——创生与养育是道德的两大功能。'生而不有，为而不恃，长而不宰'在本书中反复出现，足见其在老子思想中的核心地位。这是一种最理想的创造精神：给予一切而不索取，引导一切而不控制。"
  },
  {
    chapter: 52,
    title: "第五十二章",
    title_en: "Chapter 52",
    content_cn: "天下有始，以为天下母。既得其母，以知其子；既知其子，复守其母，没身不殆。塞其兑，闭其门，终身不勤。开其兑，济其事，终身不救。见小曰明，守柔曰强。用其光，复归其明，无遗身殃，是为习常。",
    pinyin: "Tiānxià yǒu shǐ, yǐ wéi tiānxià mǔ. Jì dé qí mǔ, yǐ zhī qí zǐ; jì zhī qí zǐ, fù shǒu qí mǔ, mò shēn bù dài. Sè qí duì, bì qí mén, zhōng shēn bù qín. Kāi qí duì, jì qí shì, zhōng shēn bù jiù. Jiàn xiǎo yuē míng, shǒu róu yuē qiáng. Yòng qí guāng, fù guī qí míng, wú yí shēn yāng, shì wéi xí cháng.",
    translation_en: "The world had a beginning, which is the mother of the world. Once you know the mother, you can know her children. Once you know the children, return and hold to the mother, and you will be free from danger all your life. Block the openings, shut the doors, and to the end of life you will not be exhausted. Open the openings, meddle in affairs, and to the end of life you will not be saved. Seeing the small is called clarity; keeping to the soft is called strength. Use your light, return to clarity, and you will not bring calamity upon yourself. This is called practicing the eternal.",
    interpretation: "天下万物有一个开始，这个开始就是天下万物的母体。既然知道了母体，就能认识万物；既然认识了万物，再回去守住母体，终身不会有危险。堵塞那些感官的孔穴，关闭那些欲望的大门，终身不会有劳累之苦。打开那些感官的孔穴，去忙于各种事务，终身不可挽救。能察见细微叫做明达，能守住柔弱叫做强壮。运用道的光明，返回到内在的明达，不会给自身招来灾祸，这就叫做承习常道。",
    ai_comment: "母与子的比喻深刻而亲切：道是母，万物是子。认识万物的目的不是停留在表象，而是通过万物回归到道。'塞兑闭门'并非封闭自我，而是关闭那些消耗生命能量的感官通道和欲望入口，将注意力收归内在。"
  },
  {
    chapter: 53,
    title: "第五十三章",
    title_en: "Chapter 53",
    content_cn: "使我介然有知，行于大道，唯施是畏。大道甚夷，而民好径。朝甚除，田甚芜，仓甚虚。服文彩，带利剑，厌饮食，财货有余，是为盗夸。非道也哉！",
    pinyin: "Shǐ wǒ jiè rán yǒu zhī, xíng yú dà dào, wéi shī shì wèi. Dà dào shén yí, ér mín hào jìng. Cháo shén chú, tián shén wú, cāng shén xū. Fú wén cǎi, dài lì jiàn, yàn yǐn shí, cái huò yǒu yú, shì wéi dào kuā. Fēi dào yě zāi!",
    translation_en: "If I had just a little understanding, I would walk on the great path, and my only fear would be straying from it. The great path is very smooth, but people love the byways. The court is splendid, while the fields are overgrown and the granaries are empty. Wearing ornate clothes, carrying sharp swords, gorging on food and drink, possessing wealth in excess — this is called the pride of robbers. How contrary to the Tao!",
    interpretation: "假如我稍有认识，在大道上行走，我唯一害怕的就是走上邪路。大道非常平坦，但人们偏爱走捷径。朝廷非常奢华，田地十分荒芜，仓库十分空虚。穿着华丽的衣服，佩带锋利的宝剑，吃腻了精美的食物，占有多余的财富，这就是强盗头子啊！这是多么不合道啊！",
    ai_comment: "这是老子对统治阶层最直接的批判：朝廷华美而田地荒芜、仓库空虚，说明统治者在掠夺民众的劳动成果。老子毫不客气地称之为'盗夸'——强盗头子的炫耀。大道本是平坦的，是人的贪欲让他们偏离了正路。"
  },
  {
    chapter: 54,
    title: "第五十四章",
    title_en: "Chapter 54",
    content_cn: "善建者不拔，善抱者不脱，子孙以祭祀不辍。修之于身，其德乃真；修之于家，其德乃余；修之于乡，其德乃长；修之于国，其德乃丰；修之于天下，其德乃普。故以身观身，以家观家，以乡观乡，以国观国，以天下观天下。吾何以知天下然哉？以此。",
    pinyin: "Shàn jiàn zhě bù bá, shàn bào zhě bù tuō, zǐ sūn yǐ jìsì bù chuò. Xiū zhī yú shēn, qí dé nǎi zhēn; xiū zhī yú jiā, qí dé nǎi yú; xiū zhī yú xiāng, qí dé nǎi zhǎng; xiū zhī yú guó, qí dé nǎi fēng; xiū zhī yú tiānxià, qí dé nǎi pǔ. Gù yǐ shēn guān shēn, yǐ jiā guān jiā, yǐ xiāng guān xiāng, yǐ guó guān guó, yǐ tiānxià guān tiānxià. Wú hé yǐ zhī tiānxià rán zāi? Yǐ cǐ.",
    translation_en: "What is well planted cannot be uprooted; what is well embraced cannot slip away — it will be honored by descendants without end. Cultivate it in the self and virtue will be genuine; cultivate it in the family and virtue will overflow; cultivate it in the community and virtue will endure; cultivate it in the state and virtue will be abundant; cultivate it in the world and virtue will be universal. Therefore, observe the self through the self; observe the family through the family; observe the community through the community; observe the state through the state; observe the world through the world. How do I know the world is so? Through this.",
    interpretation: "善于建设的人不会被摧毁，善于拥抱的人不会失去，子孙后代的祭祀将永远不会中断。把这个道理运用到自身修养，他的德就会纯真；运用到家庭，他的德就会有余；运用到乡里，他的德就会长久；运用到国家，他的德就会丰盛；运用到天下，他的德就会普遍。所以以自身来观照自身，以家庭来观照家庭，以乡里来观照乡里，以国家来观照国家，以天下来观照天下。我怎么知道天下是这样的呢？就是用这个方法。",
    ai_comment: "修身、齐家、治乡、治国、平天下——老子也有类似儒家的由内而外的修养序列。不同的是，老子强调的是'德'的自然流溢，而非人为的规范。以身观身的方法论提示我们：理解外部世界的最佳途径，是先理解自身。"
  },
  {
    chapter: 55,
    title: "第五十五章",
    title_en: "Chapter 55",
    content_cn: "含德之厚，比于赤子。蜂虿虺蛇不螫，猛兽不据，攫鸟不搏。骨弱筋柔而握固。未知牝牡之合而全作，精之至也。终日号而不嗄，和之至也。知和曰常，知常曰明，益生曰祥，心使气曰强。物壮则老，谓之不道，不道早已。",
    pinyin: "Hán dé zhī hòu, bǐ yú chìzǐ. Fēng chài huǐ shé bù shì, měng shòu bù jù, jué niǎo bù bó. Gǔ ruò jīn róu ér wò gù. Wèi zhī pìn mǔ zhī hé ér quán zuò, jīng zhī zhì yě. Zhōng rì háo ér bù shà, hé zhī zhì yě. Zhī hé yuē cháng, zhī cháng yuē míng, yì shēng yuē xiáng, xīn shǐ qì yuē qiáng. Wù zhuàng zé lǎo, wèi zhī bù dào, bù dào zǎo yǐ.",
    translation_en: "One who is rich in virtue is like a newborn infant. Wasps and scorpions and vipers will not sting it; fierce beasts will not seize it; birds of prey will not attack it. Its bones are soft and sinews tender, yet its grip is firm. It does not yet know the union of male and female, yet its vitality is whole — its essence is at its peak. It cries all day without becoming hoarse — its harmony is at its peak. Knowing harmony is called the eternal; knowing the eternal is called enlightenment. Excess of life is called ill-omened; the mind directing the breath is called forced. Things overgrown soon decay — this is not the Tao. What is not the Tao comes to an early end.",
    interpretation: "含德深厚的人，就像初生的婴儿。毒虫不螫他，猛兽不伤害他，凶鸟不搏击他。骨头柔弱筋肉柔软却能握得很紧。不知道男女交合之事，但生殖器却能勃起，这是精气充足到了极点。整天号哭嗓子却不沙哑，这是和气达到了极点。懂得和谐叫做恒常，懂得恒常叫做明达。贪求增益生命叫做不祥，用心念驱使气叫做逞强。事物强壮了就会衰老，这叫做不合于道，不合于道的很快就会消亡。",
    ai_comment: "赤子是道家修行的终极意象——不是返回婴儿的生理状态，而是回归那种纯真无伪、精气充盈、与万物和谐的生命品质。婴儿不知道自己在做什么，却做得最好；不追求和谐，却最为和谐。这就是自然的力量。"
  },
  {
    chapter: 56,
    title: "第五十六章",
    title_en: "Chapter 56",
    content_cn: "知者不言，言者不知。塞其兑，闭其门，挫其锐；解其纷，和其光，同其尘，是谓玄同。故不可得而亲，不可得而疏；不可得而利，不可得而害；不可得而贵，不可得而贱，故为天下贵。",
    pinyin: "Zhī zhě bù yán, yán zhě bù zhī. Sè qí duì, bì qí mén, cuò qí ruì; jiě qí fēn, hé qí guāng, tóng qí chén, shì wèi xuán tóng. Gù bù kě dé ér qīn, bù kě dé ér shū; bù kě dé ér lì, bù kě dé ér hài; bù kě dé ér guì, bù kě dé ér jiàn, gù wéi tiānxià guì.",
    translation_en: "Those who know do not speak; those who speak do not know. Block the openings, shut the doors; blunt the sharpness, untangle the knots; soften the glare, merge with the dust — this is called Mysterious Unity. Therefore one cannot be intimate with it, nor can one be distant from it; one cannot benefit from it, nor can one be harmed by it; one cannot honor it, nor can one disgrace it. Therefore it is the most precious thing under heaven.",
    interpretation: "真正懂得的人不多说，滔滔不绝的人并不真懂。堵塞感官的孔窍，关闭欲望的门户，磨去锋芒，解除纷扰，调和光芒，混同尘世，这就叫做玄妙的同一。所以既不能与它亲近，也不能与它疏远；既不能使它有利，也不能使它有害；既不能使它尊贵，也不能使它卑贱。所以它是天下最可贵的。",
    ai_comment: "'知者不言，言者不知'——这恐怕是对所有言说者（包括老子自己）最深刻的自我解构。达到'玄同'境界的人超越了一切对立的范畴：亲疏、利害、贵贱都无法定义他。这种超然的自由，使他成为天下最尊贵的存在。"
  },
  {
    chapter: 57,
    title: "第五十七章",
    title_en: "Chapter 57",
    content_cn: "以正治国，以奇用兵，以无事取天下。吾何以知其然哉？以此。天下多忌讳，而民弥贫；民多利器，国家滋昏；人多伎巧，奇物滋起；法令滋彰，盗贼多有。故圣人云：我无为而民自化，我好静而民自正，我无事而民自富，我无欲而民自朴。",
    pinyin: "Yǐ zhèng zhì guó, yǐ qí yòng bīng, yǐ wú shì qǔ tiānxià. Wú hé yǐ zhī qí rán zāi? Yǐ cǐ. Tiānxià duō jìhuì, ér mín mí pín; mín duō lì qì, guójiā zī hūn; rén duō jì qiǎo, qí wù zī qǐ; fǎ lìng zī zhāng, dào zéi duō yǒu. Gù shèngrén yún: wǒ wúwéi ér mín zì huà, wǒ hào jìng ér mín zì zhèng, wǒ wú shì ér mín zì fù, wǒ wú yù ér mín zì pǔ.",
    translation_en: "Govern the state with correctness; wage war with strategy; win the world with non-interference. How do I know this is so? Through this: The more prohibitions there are, the poorer the people become. The more sharp weapons people have, the more the state falls into chaos. The more cunning and skill people have, the more strange things arise. The more laws are proclaimed, the more thieves and robbers appear. Therefore the sage says: I practice non-action and the people transform themselves; I love stillness and the people correct themselves; I do not interfere and the people prosper by themselves; I have no desires and the people return to simplicity.",
    interpretation: "用正道来治理国家，用奇谋来用兵打仗，用无为来取得天下。我怎么知道是这样的呢？根据就是：天下的禁令越多，百姓就越贫穷；百姓的利器越多，国家就越混乱；人们的技巧越多，怪事就越出现；法令越分明，盗贼反而越多。所以圣人说：我无为而百姓自然化育，我好静而百姓自然端正，我不搞事而百姓自然富足，我没有私欲而百姓自然纯朴。",
    ai_comment: "这是老子最系统的治国主张：禁令、利器、技巧、法令的增加不但没有解决问题，反而制造了更多问题。这一洞察对现代治理仍有启示——过度的管制和法规往往会产生反效果。最好的治理是激发民众的自治能力。"
  },
  {
    chapter: 58,
    title: "第五十八章",
    title_en: "Chapter 58",
    content_cn: "其政闷闷，其民淳淳；其政察察，其民缺缺。祸兮福之所倚，福兮祸之所伏。孰知其极？其无正。正复为奇，善复为妖，人之迷，其日固久。是以圣人方而不割，廉而不刿，直而不肆，光而不耀。",
    pinyin: "Qí zhèng mèn mèn, qí mín chún chún; qí zhèng chá chá, qí mín quē quē. Huò xī fú zhī suǒ yǐ, fú xī huò zhī suǒ fú. Shú zhī qí jí? Qí wú zhèng. Zhèng fù wéi qí, shàn fù wéi yāo, rén zhī mí, qí rì gù jiǔ. Shì yǐ shèngrén fāng ér bù gē, lián ér bù guì, zhí ér bù sì, guāng ér bù yào.",
    translation_en: "When the government is muddled and dull, the people are honest and simple. When the government is sharp and exacting, the people are cunning and discontented. Misfortune is what fortune leans upon; fortune is where misfortune hides. Who knows their ultimate end? There is no norm. The normal turns into the abnormal; the good turns into the monstrous. People's confusion has lasted for a very long time. Therefore the sage is square but does not cut; sharp but does not pierce; straight but does not impose; bright but does not dazzle.",
    interpretation: "政治宽厚，人民就淳朴；政治苛刻，人民就狡诈。灾祸啊，幸福依傍在它旁边；幸福啊，灾祸藏伏在它里面。谁能知道它的极限？它没有一个确定的标准。正常的会变为反常的，善良的会变为邪恶的，人们的迷惑已经很久了。因此圣人方正而不伤人，锐利而不割人，率直而不放肆，光明而不耀眼。",
    ai_comment: "'祸兮福所倚，福兮祸所伏'是中国哲学最著名的辩证命题之一。福与祸相互转化、永无终点，这正是人类迷惑的根源。圣人的智慧在于：保持品质却不走极端——方而不割、直而不肆，在对立的张力中找到中道。"
  },
  {
    chapter: 59,
    title: "第五十九章",
    title_en: "Chapter 59",
    content_cn: "治人事天莫若啬。夫唯啬，是谓早服。早服谓之重积德，重积德则无不克，无不克则莫知其极，莫知其极，可以有国。有国之母，可以长久。是谓深根固柢，长生久视之道。",
    pinyin: "Zhì rén shì tiān mò ruò sè. Fú wéi sè, shì wèi zǎo fú. Zǎo fú wèi zhī chóng jī dé, chóng jī dé zé wú bù kè, wú bù kè zé mò zhī qí jí, mò zhī qí jí, kěyǐ yǒu guó. Yǒu guó zhī mǔ, kěyǐ chángjiǔ. Shì wèi shēn gēn gù dǐ, cháng shēng jiǔ shì zhī dào.",
    translation_en: "In governing people and serving heaven, nothing is better than moderation. Only through moderation can one return early to the Tao. Returning early means deeply accumulating virtue. When virtue is deeply accumulated, nothing cannot be overcome. When nothing cannot be overcome, no one knows your limits. When no one knows your limits, you can govern a state. When you hold the mother of the state, you can last long. This is called having deep roots and a firm foundation — the way of long life and lasting vision.",
    interpretation: "治理人民、侍奉天道，没有比节俭更好的了。只有节俭，才能及早顺应道。及早顺应道就是重重积累德。重重积累德就没有什么不能克服的，没有什么不能克服就无人能知道他的极限，无人能知道他的极限就可以拥有国家。掌握了国家的根本之道，就可以长久。这就叫做根深蒂固、长生久视的道理。",
    ai_comment: "'啬'（节俭、积蓄）是此章的核心。不仅是物质上的节俭，更是精气神的爱惜和积蓄。深根固柢的意象告诉我们：长久的事业需要扎实的根基，而根基的建设往往是不起眼的日积月累。"
  },
  {
    chapter: 60,
    title: "第六十章",
    title_en: "Chapter 60",
    content_cn: "治大国若烹小鲜。以道莅天下，其鬼不神。非其鬼不神，其神不伤人；非其神不伤人，圣人亦不伤人。夫两不相伤，故德交归焉。",
    pinyin: "Zhì dà guó ruò pēng xiǎo xiān. Yǐ dào lì tiānxià, qí guǐ bù shén. Fēi qí guǐ bù shén, qí shén bù shāng rén; fēi qí shén bù shāng rén, shèngrén yì bù shāng rén. Fú liǎng bù xiāng shāng, gù dé jiāo guī yān.",
    translation_en: "Governing a great state is like cooking a small fish. When the Tao is used to govern the world, evil spirits lose their power. Not that evil spirits lose their power, but that their power no longer harms people. Not only do they not harm people, but the sage also does not harm people. Since neither harms the other, virtue flows back and forth between them.",
    interpretation: "治理大国就像烹煮小鱼一样（不能随意翻动）。用道来治理天下，鬼神就不会显灵作怪。不是鬼神不灵验，而是它们的灵验不会伤害人；不仅鬼神不伤害人，圣人也不伤害人。这样双方都不互相伤害，所以德就交汇归集了。",
    ai_comment: "'治大国若烹小鲜'是中国治理智慧最精妙的比喻：煮小鱼不能多翻动，否则会碎烂。治国亦然——频繁变更政策只会搅乱民生。最好的治理是轻手轻脚、少加干预，让社会自然运转。"
  },
  {
    chapter: 61,
    title: "第六十一章",
    title_en: "Chapter 61",
    content_cn: "大国者下流。天下之交，天下之牝。牝常以静胜牡，以静为下。故大国以下小国，则取小国；小国以下大国，则取大国。故或下以取，或下而取。大国不过欲兼畜人，小国不过欲入事人，夫两者各得其所欲，大者宜为下。",
    pinyin: "Dà guó zhě xià liú. Tiānxià zhī jiāo, tiānxià zhī pìn. Pìn cháng yǐ jìng shèng mǔ, yǐ jìng wéi xià. Gù dà guó yǐ xià xiǎo guó, zé qǔ xiǎo guó; xiǎo guó yǐ xià dà guó, zé qǔ dà guó. Gù huò xià yǐ qǔ, huò xià ér qǔ. Dà guó bù guò yù jiān xù rén, xiǎo guó bù guò yù rù shì rén, fú liǎng zhě gè dé qí suǒ yù, dà zhě yí wéi xià.",
    translation_en: "A great state is like a low-lying land where rivers flow, the meeting point of the world, the feminine of the world. The feminine always overcomes the masculine through stillness, taking the lower position through stillness. Therefore, if a great state takes a lower position before a small state, it wins the allegiance of the small state. If a small state takes a lower position before a great state, it gains the support of the great state. Thus one lowers itself to gain; the other is low and thereby gains. A great state desires no more than to unite and nurture people; a small state desires no more than to enter and serve. If each gets what it wants, the great state should take the lower position.",
    interpretation: "大国应该像处在江河的下游一样。它是天下汇集的地方，是天下的母性力量。母性力量总是以安静胜过雄性，因为安静就是处于低下的位置。所以大国对小国谦下，就能取得小国的信赖；小国对大国谦下，就能取得大国的信任。所以有的谦下是为了获取，有的谦下是为了被接纳。大国不过是想兼并养育别国的人，小国不过是想加入侍奉大国。这样双方各得其所，大国尤其应该谦下。",
    ai_comment: "老子的国际关系思想：大国应主动谦下，而非以强凌弱。这一思想在今天的国际政治中仍具有深刻意义。真正的大国风范不是恃强凌弱，而是以谦逊的姿态赢得小国的尊重和信赖。以柔克刚的原则同样适用于国与国之间。"
  },
  {
    chapter: 62,
    title: "第六十二章",
    title_en: "Chapter 62",
    content_cn: "道者万物之奥，善人之宝，不善人之所保。美言可以市，尊行可以加人。人之不善，何弃之有！故立天子，置三公，虽有拱璧以先驷马，不如坐进此道。古之所以贵此道者何？不曰以求得，有罪以免邪？故为天下贵。",
    pinyin: "Dào zhě wànwù zhī ào, shànrén zhī bǎo, bù shànrén zhī suǒ bǎo. Měi yán kěyǐ shì, zūn xíng kěyǐ jiā rén. Rén zhī bù shàn, hé qì zhī yǒu! Gù lì tiānzǐ, zhì sān gōng, suī yǒu gǒng bì yǐ xiān sì mǎ, bù rú zuò jìn cǐ dào. Gǔ zhī suǒyǐ guì cǐ dào zhě hé? Bù yuē yǐ qiú dé, yǒu zuì yǐ miǎn yé? Gù wéi tiānxià guì.",
    translation_en: "The Tao is the treasure house of all things — the treasure of the good person and the refuge of the not-good. Beautiful words can win honor in the market; noble deeds can earn respect from others. As for those who are not good, why should they be abandoned? Therefore, when the Son of Heaven is enthroned and the three ministers installed, though one may present jade discs ahead of a team of four horses, it is better to sit still and offer this Tao. Why did the ancients prize this Tao? Did they not say: 'Through it, those who seek shall find; through it, those who have sinned shall be forgiven'? Therefore it is the most precious thing under heaven.",
    interpretation: "道是万物的主宰，是善人的珍宝，也是不善之人的庇护。美好的言辞可以赢得尊重，高尚的行为可以受人尊敬。人即使不善，也不应被抛弃。所以即位天子、设置三公的时候，虽然有拱璧在先、驷马在后的仪式，不如把这个道进献上去。古人为什么这么珍视道呢？不就是说通过它能有所收获，有了过失也能得到宽恕吗？所以道是天下最珍贵的东西。",
    ai_comment: "道既是善人的珍宝，也是不善之人的庇护——这种无差别的接纳体现了道的无限包容性。美言和尊行可以在世俗获得认可，但道的价值超越了一切世俗标准。最珍贵的供奉不是金玉珠宝，而是对道的理解与修行。"
  },
  {
    chapter: 63,
    title: "第六十三章",
    title_en: "Chapter 63",
    content_cn: "为无为，事无事，味无味。大小多少，报怨以德。图难于其易，为大于其细。天下难事必作于易，天下大事必作于细，是以圣人终不为大，故能成其大。夫轻诺必寡信，多易必多难，是以圣人犹难之。故终无难矣。",
    pinyin: "Wéi wúwéi, shì wú shì, wèi wú wèi. Dà xiǎo duō shǎo, bào yuàn yǐ dé. Tú nán yú qí yì, wéi dà yú qí xì. Tiānxià nán shì bì zuò yú yì, tiānxià dà shì bì zuò yú xì, shì yǐ shèngrén zhōng bù wéi dà, gù néng chéng qí dà. Fú qīng nuò bì guǎ xìn, duō yì bì duō nán, shì yǐ shèngrén yóu nán zhī. Gù zhōng wú nán yǐ.",
    translation_en: "Practice non-action; attend to non-affairs; taste the tasteless. Whether large or small, many or few, repay resentment with virtue. Plan the difficult while it is easy; achieve the great through the small. All difficult things in the world begin as easy things; all great things begin as small things. Therefore the sage never attempts great things, and so achieves greatness. He who promises easily rarely keeps his word; he who takes things too easily will find many difficulties. Therefore the sage regards everything as difficult, and so in the end has no difficulty.",
    interpretation: "以无为的方式去做事，以不干预的方式去处事，以恬淡无味的方式去品味。以大为小，以多为少，以德报怨。在容易的时候谋划困难的事，在细小的时候做伟大的事。天下的难事一定从容易的地方做起，天下的大事一定从细小的地方做起。因此圣人始终不自以为大，所以能成就伟大。轻易许诺的人一定很少兑现，把事情看得太容易一定会遇到很多困难。因此圣人把每件事都看得很难，所以最终没有什么困难。",
    ai_comment: "'天下大事必作于细'是最实用的人生智慧之一。老子提出了一种看似矛盾的方法论：因为把一切都当作困难来对待，所以最终没有困难。这不是悲观主义，而是谨慎周全的态度——把准备做到极致，就能从容应对一切。"
  },
  {
    chapter: 64,
    title: "第六十四章",
    title_en: "Chapter 64",
    content_cn: "其安易持，其未兆易谋，其脆易泮，其微易散。为之于未有，治之于未乱。合抱之木，生于毫末；九层之台，起于累土；千里之行，始于足下。为者败之，执者失之。是以圣人无为，故无败；无执，故无失。民之从事，常于几成而败之。慎终如始，则无败事。是以圣人欲不欲，不贵难得之货。学不学，复众人之所过。以辅万物之自然，而不敢为。",
    pinyin: "Qí ān yì chí, qí wèi zhào yì móu, qí cuì yì pàn, qí wēi yì sàn. Wéi zhī yú wèi yǒu, zhì zhī yú wèi luàn. Hé bào zhī mù, shēng yú háo mò; jiǔ céng zhī tái, qǐ yú lěi tǔ; qiān lǐ zhī xíng, shǐ yú zú xià. Wéi zhě bài zhī, zhí zhě shī zhī. Shì yǐ shèngrén wúwéi, gù wú bài; wú zhí, gù wú shī. Mín zhī cóng shì, cháng yú jǐ chéng ér bài zhī. Shèn zhōng rú shǐ, zé wú bài shì. Shì yǐ shèngrén yù bù yù, bù guì nán dé zhī huò. Xué bù xué, fù zhòngrén zhī suǒ guò. Yǐ fǔ wànwù zhī zìrán, ér bù gǎn wéi.",
    translation_en: "What is at rest is easy to maintain; what has not yet happened is easy to plan for; what is brittle is easy to break; what is tiny is easy to scatter. Deal with things before they arise; put them in order before disorder begins. A tree that fills a man's embrace grows from a tiny shoot; a tower of nine stories begins with a pile of earth; a journey of a thousand miles starts with a single step. Those who act upon things ruin them; those who grasp things lose them. Therefore the sage does not act, and so does not ruin; does not grasp, and so does not lose. People often fail when they are on the verge of success. Be as careful at the end as at the beginning, and there will be no failure. Therefore the sage desires no-desire, does not value rare goods; learns unlearning, and returns to what others have passed by. He helps all things follow their nature and does not dare to act.",
    interpretation: "事物安稳时容易维持，事物还没有出现征兆时容易谋划，事物脆弱时容易消解，事物微小时容易散失。要在事情还没有发生时就做准备，要在国家还没有混乱时就加以治理。合抱的大树，从细小的幼苗长成；九层的高台，从一堆泥土筑起；千里的远行，从脚下的第一步开始。有为的人会把事情搞坏，执着的人会失去一切。因此圣人无为所以不失败，不执着所以不丧失。人们做事情，常常在接近成功的时候失败。如果在事情结束时像开始时一样谨慎，就不会有失败的事。因此圣人追求无所追求，不看重难得的财物。学习无需学习的东西，回归众人所忽略的。辅助万物的自然发展，而不敢妄加干预。",
    ai_comment: "'千里之行，始于足下'是世界上最广为人知的中国格言之一。此章融合了预防哲学（为之于未有）和过程哲学（合抱之木生于毫末），最后以'慎终如始'为总结。伟大的事业源于微小的开始和持续的谨慎——这是亘古不变的成功法则。"
  },
  {
    chapter: 65,
    title: "第六十五章",
    title_en: "Chapter 65",
    content_cn: "古之善为道者，非以明民，将以愚之。民之难治，以其智多。故以智治国，国之贼；不以智治国，国之福。知此两者，亦稽式。常知稽式，是谓玄德。玄德深矣，远矣，与物反矣，然后乃至大顺。",
    pinyin: "Gǔ zhī shàn wéi dào zhě, fēi yǐ míng mín, jiāng yǐ yú zhī. Mín zhī nán zhì, yǐ qí zhì duō. Gù yǐ zhì zhì guó, guó zhī zéi; bù yǐ zhì zhì guó, guó zhī fú. Zhī cǐ liǎng zhě, yì jī shì. Cháng zhī jī shì, shì wèi xuán dé. Xuán dé shēn yǐ, yuǎn yǐ, yǔ wù fǎn yǐ, ránhòu nǎi zhì dà shùn.",
    translation_en: "In ancient times, those who practiced the Tao well did not try to enlighten the people but rather kept them in simplicity. The reason people are hard to govern is because they have too much cunning. Therefore, governing the state with cleverness is the ruin of the state; not governing with cleverness is the blessing of the state. To know these two is to know the standard. Always knowing the standard is called Mysterious Virtue. Mysterious Virtue is deep and far-reaching; it goes counter to things, and then arrives at great harmony.",
    interpretation: "古代善于行道的人，不是使百姓变得聪明，而是使百姓保持纯朴。百姓之所以难治理，就是因为他们的智巧太多。所以用智巧来治理国家，是国家的祸害；不用智巧来治理国家，是国家的福气。知道这两者的区别，也就知道了治国的法则。经常懂得这个法则，就叫做玄德。玄德深远啊，与万物的趋向相反，然后才能达到大顺的境界。",
    ai_comment: "此章最容易被误解为愚民政策，实则不然。老子反对的是机巧诡诈的'智'，而非真正的智慧。当统治者放弃投机取巧的治术，百姓也不再需要斗智斗勇——这是双向的回归质朴。'与物反矣，然后乃至大顺'说明逆向思维往往通向真正的和谐。"
  },
  {
    chapter: 66,
    title: "第六十六章",
    title_en: "Chapter 66",
    content_cn: "江海所以能为百谷王者，以其善下之，故能为百谷王。是以欲上民，必以言下之；欲先民，必以身后之。是以圣人处上而民不重，处前而民不害，是以天下乐推而不厌。以其不争，故天下莫能与之争。",
    pinyin: "Jiāng hǎi suǒyǐ néng wéi bǎi gǔ wáng zhě, yǐ qí shàn xià zhī, gù néng wéi bǎi gǔ wáng. Shì yǐ yù shàng mín, bì yǐ yán xià zhī; yù xiān mín, bì yǐ shēn hòu zhī. Shì yǐ shèngrén chǔ shàng ér mín bù zhòng, chǔ qián ér mín bù hài, shì yǐ tiānxià lè tuī ér bù yàn. Yǐ qí bù zhēng, gù tiānxià mò néng yǔ zhī zhēng.",
    translation_en: "The reason the sea can be king of all streams is that it lies below them. Therefore it can be king of all streams. Thus, if the sage wishes to be above the people, he must speak humbly to them. If he wishes to be ahead of the people, he must place himself behind them. Therefore the sage stands above but the people do not feel burdened; stands in front but the people are not harmed. Therefore the whole world is happy to support him and never tires of him. Because he does not compete, no one in the world can compete with him.",
    interpretation: "江海之所以能成为百川汇聚的地方，是因为它善于处在低下的位置。所以想要处于百姓之上，说话一定要谦下；想要处于百姓之前，一定要把自身放在后面。因此圣人处于上位而百姓不觉得有压力，处于前列而百姓不觉得有妨害。所以天下人乐于推崇他而不厌弃。因为他不与人争，所以天下没有人能和他争。",
    ai_comment: "百川入海的意象简明而有力：正是因为海处在最低处，所有河流才自然汇聚于此。领导者若能真正谦下，不是失去权威，而是获得更深层的尊重和拥戴。不争而无人能争——这是老子领导力哲学的精髓。"
  },
  {
    chapter: 67,
    title: "第六十七章",
    title_en: "Chapter 67",
    content_cn: "天下皆谓我道大，似不肖。夫唯大，故似不肖。若肖，久矣其细也夫。我有三宝，持而保之。一曰慈，二曰俭，三曰不敢为天下先。慈，故能勇；俭，故能广；不敢为天下先，故能成器长。今舍慈且勇，舍俭且广，舍后且先，死矣！夫慈，以战则胜，以守则固，天将救之，以慈卫之。",
    pinyin: "Tiānxià jiē wèi wǒ dào dà, sì bù xiào. Fú wéi dà, gù sì bù xiào. Ruò xiào, jiǔ yǐ qí xì yě fú. Wǒ yǒu sān bǎo, chí ér bǎo zhī. Yī yuē cí, èr yuē jiǎn, sān yuē bù gǎn wéi tiānxià xiān. Cí, gù néng yǒng; jiǎn, gù néng guǎng; bù gǎn wéi tiānxià xiān, gù néng chéng qì zhǎng. Jīn shě cí qiě yǒng, shě jiǎn qiě guǎng, shě hòu qiě xiān, sǐ yǐ! Fú cí, yǐ zhàn zé shèng, yǐ shǒu zé gù, tiān jiāng jiù zhī, yǐ cí wèi zhī.",
    translation_en: "All under heaven say that my Tao is great and resembles nothing else. It is precisely because it is great that it resembles nothing. If it resembled anything, it would long ago have become small. I have three treasures that I hold and protect: the first is compassion; the second is frugality; the third is not daring to be first in the world. With compassion, one can be courageous; with frugality, one can be generous; not daring to be first, one can become a leader. Now if one is courageous without compassion, generous without frugality, first without being last — this is death! For compassion leads to victory in battle and strength in defense. Heaven will save and protect those who have compassion.",
    interpretation: "天下人都说我的道很大，似乎不像什么具体的东西。正因为大，所以不像什么具体的东西。如果像什么具体的东西，那它早就变得渺小了。我有三件宝物，持有并珍藏着：第一叫慈爱，第二叫节俭，第三叫不敢走在天下人前面。慈爱所以能勇敢，节俭所以能大方，不敢走在天下人前面所以能成为万物的领袖。如今舍弃慈爱而追求勇敢，舍弃节俭而追求大方，舍弃退后而追求争先，那就死路一条！慈爱，用来战斗就能胜利，用来防守就能坚固。天要拯救谁，就用慈爱来护佑他。",
    ai_comment: "慈、俭、不敢为天下先——老子的三宝看似柔弱，实则是最强大的力量源泉。慈爱产生勇气，节俭产生富足，谦退产生领导力。放弃了柔弱的根基而直接追求刚强的结果，必然走向毁灭。这三宝是老子留给人类最宝贵的精神遗产。"
  },
  {
    chapter: 68,
    title: "第六十八章",
    title_en: "Chapter 68",
    content_cn: "善为士者不武，善战者不怒，善胜敌者不与，善用人者为之下。是谓不争之德，是谓用人之力，是谓配天古之极。",
    pinyin: "Shàn wéi shì zhě bù wǔ, shàn zhàn zhě bù nù, shàn shèng dí zhě bù yǔ, shàn yòng rén zhě wéi zhī xià. Shì wèi bù zhēng zhī dé, shì wèi yòng rén zhī lì, shì wèi pèi tiān gǔ zhī jí.",
    translation_en: "A good soldier is not violent; a good fighter does not become angry; a good conqueror does not engage the enemy; a good employer of people places himself below them. This is called the virtue of non-competition; this is called the power of using others; this is called matching heaven — the highest principle of the ancients.",
    interpretation: "善于做将帅的人不崇尚武力，善于作战的人不轻易发怒，善于克敌制胜的人不与敌人正面冲突，善于用人的人对人谦下。这就叫做不争的德，这就叫做善于用人的力量，这就叫做与天道相配合的最高准则。",
    ai_comment: "四个'善'字描绘了道家理想的领导者形象：不武、不怒、不与、为下。真正的强者不需要通过外在的暴力和情绪来展示力量。不争之德是最高的德，因为它顺应了天道的运行规律——以柔克刚，以退为进。"
  },
  {
    chapter: 69,
    title: "第六十九章",
    title_en: "Chapter 69",
    content_cn: "用兵有言，吾不敢为主而为客，不敢进寸而退尺。是谓行无行，攘无臂，扔无敌，执无兵。祸莫大于轻敌，轻敌几丧吾宝。故抗兵相加，哀者胜矣。",
    pinyin: "Yòng bīng yǒu yán, wú bù gǎn wéi zhǔ ér wéi kè, bù gǎn jìn cùn ér tuì chǐ. Shì wèi xíng wú xíng, rǎng wú bì, rēng wú dí, zhí wú bīng. Huò mò dà yú qīng dí, qīng dí jǐ sàng wú bǎo. Gù kàng bīng xiāng jiā, āi zhě shèng yǐ.",
    translation_en: "In using the military, there is a saying: 'I dare not act as host but act as guest; I dare not advance an inch but retreat a foot.' This is called advancing without advancing, rolling up sleeves without baring arms, confronting without enemies, wielding without weapons. No disaster is greater than underestimating the enemy. Underestimating the enemy nearly cost me my treasures. Therefore, when opposing forces are evenly matched, the one who grieves will win.",
    interpretation: "用兵有这样的说法：我不敢主动进攻而宁可被动防守，不敢前进一寸而宁可后退一尺。这就叫做虽然在行进却好像没有队列，虽然在挥拳却好像没有胳膊，虽然面临敌人却好像没有对手，虽然握着武器却好像没有兵器。灾祸没有比轻视敌人更大的了，轻视敌人几乎会丧失我的三宝。所以两军对峙，悲痛的一方能够获胜。",
    ai_comment: "'哀者胜矣'——这是兵法中最深沉的一句话。不是因为悲痛能产生战斗力，而是因为心怀悲悯的一方知道战争的可怕，因而更加谨慎、更加团结、更加坚定。轻敌是最大的灾祸，因为它使人丧失了慈爱、节俭和谦退这三宝。"
  },
  {
    chapter: 70,
    title: "第七十章",
    title_en: "Chapter 70",
    content_cn: "吾言甚易知，甚易行，天下莫能知，莫能行。言有宗，事有君。夫唯无知，是以不我知。知我者希，则我者贵，是以圣人被褐怀玉。",
    pinyin: "Wú yán shèn yì zhī, shèn yì xíng, tiānxià mò néng zhī, mò néng xíng. Yán yǒu zōng, shì yǒu jūn. Fú wéi wú zhī, shì yǐ bù wǒ zhī. Zhī wǒ zhě xī, zé wǒ zhě guì, shì yǐ shèngrén pī hè huái yù.",
    translation_en: "My words are very easy to understand and very easy to practice, yet no one in the world can understand or practice them. My words have an ancestor; my deeds have a master. Because people do not understand this, they do not understand me. Those who understand me are few; those who follow me are honored. Therefore the sage wears coarse cloth but carries jade within.",
    interpretation: "我的话很容易理解，很容易实行，但天下人却没有能理解的，没有能实行的。我的言论有宗旨，我的行事有根据。正因为人们不了解这些，所以不理解我。理解我的人少，效法我的人就显得尊贵了。因此圣人外穿粗布衣服，却在内心怀揣着美玉。",
    ai_comment: "道理最简单的往往最难践行，这是老子最无奈的感叹。'被褐怀玉'成为中国文化中形容大智若愚的经典意象——外表朴素无华，内在珍贵无比。真正的智者不需要外在的装饰来证明自己的价值。"
  },
  {
    chapter: 71,
    title: "第七十一章",
    title_en: "Chapter 71",
    content_cn: "知不知，上；不知知，病。夫唯病病，是以不病。圣人不病，以其病病，是以不病。",
    pinyin: "Zhī bù zhī, shàng; bù zhī zhī, bìng. Fú wéi bìng bìng, shì yǐ bù bìng. Shèngrén bù bìng, yǐ qí bìng bìng, shì yǐ bù bìng.",
    translation_en: "To know yet think one does not know is the highest attainment. To not know yet think one knows is a disease. Only when one is sick of this disease can one be free from it. The sage is free from this disease because he recognizes it as a disease, and so he is not afflicted.",
    interpretation: "知道自己有所不知，这是最好的；不知道却自以为知道，这就是毛病了。只有把这种毛病当作毛病来对待，才能免除这种毛病。圣人没有这种毛病，因为他把这种毛病当作毛病来对待，所以就没有这种毛病。",
    ai_comment: "知道自己不知道，是苏格拉底式的智慧，也是老子的智慧。自知无知是真知的开始，自以为知是愚昧的深渊。'病病'——以无知为病、以自满为病，这种自我觉察的能力，是通向智慧的第一步。"
  },
  {
    chapter: 72,
    title: "第七十二章",
    title_en: "Chapter 72",
    content_cn: "民不畏威，则大威至。无狎其所居，无厌其所生。夫唯不厌，是以不厌。是以圣人自知，不自见；自爱，不自贵。故去彼取此。",
    pinyin: "Mín bù wèi wēi, zé dà wēi zhì. Wú xiá qí suǒ jū, wú yà qí suǒ shēng. Fú wéi bù yà, shì yǐ bù yàn. Shì yǐ shèngrén zì zhī, bù zì xiàn; zì ài, bù zì guì. Gù qù bǐ qǔ cǐ.",
    translation_en: "When people do not fear authority, then a greater authority descends. Do not intrude into their homes; do not oppress their livelihoods. Only when you do not oppress them will they not be weary of you. Therefore the sage knows himself but does not show himself; loves himself but does not exalt himself. So he rejects the one and accepts the other.",
    interpretation: "当百姓不再畏惧统治者的威压时，那么大的祸乱就要来了。不要逼迫百姓的居所，不要压榨百姓的生计。只有不压迫百姓，百姓才不会厌弃你。因此圣人有自知之明但不自我表现，珍爱自己但不自我抬高。所以抛弃那种做法而选择这种做法。",
    ai_comment: "这是老子对暴政的直接警告：当恐惧已经不能控制人民时，更大的动荡就在眼前。统治的根本不在于制造恐惧，而在于让百姓安居乐业。圣人的自知与自爱是内在的，不需要通过外在的炫耀和抬高来实现。"
  },
  {
    chapter: 73,
    title: "第七十三章",
    title_en: "Chapter 73",
    content_cn: "勇于敢则杀，勇于不敢则活。此两者，或利或害。天之所恶，孰知其故？是以圣人犹难之。天之道，不争而善胜，不言而善应，不召而自来，繟然而善谋。天网恢恢，疏而不失。",
    pinyin: "Yǒng yú gǎn zé shā, yǒng yú bù gǎn zé huó. Cǐ liǎng zhě, huò lì huò hài. Tiān zhī suǒ wù, shú zhī qí gù? Shì yǐ shèngrén yóu nán zhī. Tiān zhī dào, bù zhēng ér shàn shèng, bù yán ér shàn yìng, bù zhào ér zì lái, chǎn rán ér shàn móu. Tiān wǎng huī huī, shū ér bù shī.",
    translation_en: "Courage in daring leads to death; courage in not daring leads to life. Of these two, one benefits and the other harms. Who knows the reason for what heaven dislikes? Even the sage finds this difficult. The way of heaven does not compete yet excels at winning; does not speak yet excels at responding; is not summoned yet arrives on its own; is unhurried yet excels at planning. The net of heaven is vast; its mesh is loose, yet nothing escapes.",
    interpretation: "勇于逞强冒进就会被杀，勇于持守不敢冒进就能存活。这两种勇，一个有利一个有害。天所厌恶的，谁知道是什么原因呢？连圣人都觉得难以解答。天道的规律是：不争斗却善于取胜，不说话却善于回应，不召唤却自动到来，坦然从容却善于谋划。天网广大无边，网眼稀疏却不会遗漏。",
    ai_comment: "'天网恢恢，疏而不失'是中国最深入人心的格言之一。天道看似缓慢、宽松，实则无所遗漏。这既是对因果规律的信念，也是对正义终将实现的信心。不争、不言、不召、坦然——天道以最从容的方式掌控一切。"
  },
  {
    chapter: 74,
    title: "第七十四章",
    title_en: "Chapter 74",
    content_cn: "民不畏死，奈何以死惧之！若使民常畏死，而为奇者，吾得执而杀之，孰敢？常有司杀者杀，夫代司杀者杀，是谓代大匠斫。夫代大匠斫者，希有不伤其手矣。",
    pinyin: "Mín bù wèi sǐ, nài hé yǐ sǐ jù zhī! Ruò shǐ mín cháng wèi sǐ, ér wéi qí zhě, wú dé zhí ér shā zhī, shú gǎn? Cháng yǒu sī shā zhě shā, fú dài sī shā zhě shā, shì wèi dài dà jiàng zhuó. Fú dài dà jiàng zhuó zhě, xī yǒu bù shāng qí shǒu yǐ.",
    translation_en: "When people do not fear death, how can you threaten them with death? If people constantly feared death and those who acted against the law could be seized and put to death, who would dare? There is always an executioner whose task it is to kill. To kill in place of the executioner is like chopping wood in place of the master carpenter. Those who chop wood in place of the master carpenter rarely escape hurting their own hands.",
    interpretation: "当百姓不怕死的时候，用死来威吓他们又有什么用呢！如果使百姓经常害怕死亡，那么对于那些作恶的人，我可以抓来杀掉，谁还敢作恶？总有专管杀人的去执行死刑。代替专管杀人的去杀人，就如同代替高明的木匠去砍木头。代替高明木匠砍木头的人，很少有不伤到自己手的。",
    ai_comment: "这是老子对死刑和暴政的深刻反思：当统治者将民众逼到不怕死的地步，任何刑罚都失去了效力。更重要的是，杀伐决断是'天'的职责，人若僭越代行，如同外行替代匠人，必将伤害自身。这启示统治者应敬畏生命，而非滥用杀戮之权。"
  },
  {
    chapter: 75,
    title: "第七十五章",
    title_en: "Chapter 75",
    content_cn: "民之饥，以其上食税之多，是以饥。民之难治，以其上之有为，是以难治。民之轻死，以其求生之厚，是以轻死。夫唯无以生为者，是贤于贵生。",
    pinyin: "Mín zhī jī, yǐ qí shàng shí shuì zhī duō, shì yǐ jī. Mín zhī nán zhì, yǐ qí shàng zhī yǒu wéi, shì yǐ nán zhì. Mín zhī qīng sǐ, yǐ qí qiú shēng zhī hòu, shì yǐ qīng sǐ. Fú wéi wú yǐ shēng wéi zhě, shì xián yú guì shēng.",
    translation_en: "The people are hungry because those above consume too much in taxes — this is why they are hungry. The people are hard to govern because those above interfere too much — this is why they are hard to govern. The people treat death lightly because those above pursue life's pleasures too intensely — this is why they treat death lightly. Indeed, those who do not strive for life are wiser than those who value life excessively.",
    interpretation: "百姓之所以饥饿，是因为统治者征收的税赋太多，所以百姓才会饥饿。百姓之所以难以治理，是因为统治者过于有为，所以才难以治理。百姓之所以不怕死，是因为统治者过分追求奢侈的生活，所以百姓才不怕死。只有那些不过分追求生活享受的人，才比那些看重生活享受的人高明。",
    ai_comment: "三个因果关系直指社会问题的根源都在统治者身上：民饥因赋重，民乱因有为，民轻死因上厚生。老子犀利地指出，所有民间问题都是统治阶层问题的投射。解决之道不在于约束百姓，而在于统治者自身的节制与无为。"
  },
  {
    chapter: 76,
    title: "第七十六章",
    title_en: "Chapter 76",
    content_cn: "人之生也柔弱，其死也坚强。万物草木之生也柔脆，其死也枯槁。故坚强者死之徒，柔弱者生之徒。是以兵强则不胜，木强则兵。强大处下，柔弱处上。",
    pinyin: "Rén zhī shēng yě róu ruò, qí sǐ yě jiān qiáng. Wànwù cǎomù zhī shēng yě róu cuì, qí sǐ yě kū gǎo. Gù jiān qiáng zhě sǐ zhī tú, róu ruò zhě shēng zhī tú. Shì yǐ bīng qiáng zé bù shèng, mù qiáng zé bīng. Qiáng dà chǔ xià, róu ruò chǔ shàng.",
    translation_en: "When people are born they are soft and supple; when they die they are stiff and rigid. When plants are born they are tender and pliant; when they die they are dry and brittle. Therefore the stiff and rigid are companions of death; the soft and supple are companions of life. Thus an army that is inflexible will not win; a tree that is rigid will be broken. The strong and great sink down; the soft and weak rise up.",
    interpretation: "人活着的时候身体是柔软的，死了以后就变得僵硬。万物草木活着的时候是柔软脆弱的，死了以后就变得干枯。所以坚强的东西属于死亡的一类，柔弱的东西属于生存的一类。因此军队强硬就不能取胜，树木坚硬就会被折断。强大的处于下位，柔弱的处于上位。",
    ai_comment: "老子从最直观的生死现象中提炼出深刻的哲理：生命的特征是柔软，死亡的特征是僵硬。这一观察适用于个人、组织乃至文明——保持柔韧和适应性是生存的关键。一旦僵化固执，衰亡就不远了。"
  },
  {
    chapter: 77,
    title: "第七十七章",
    title_en: "Chapter 77",
    content_cn: "天之道，其犹张弓与！高者抑之，下者举之；有余者损之，不足者补之。天之道，损有余而补不足。人之道则不然，损不足以奉有余。孰能有余以奉天下？唯有道者。是以圣人为而不恃，功成而不处，其不欲见贤。",
    pinyin: "Tiān zhī dào, qí yóu zhāng gōng yǔ! Gāo zhě yì zhī, xià zhě jǔ zhī; yǒu yú zhě sǔn zhī, bù zú zhě bǔ zhī. Tiān zhī dào, sǔn yǒu yú ér bǔ bù zú. Rén zhī dào zé bù rán, sǔn bù zú yǐ fèng yǒu yú. Shú néng yǒu yú yǐ fèng tiānxià? Wéi yǒu dào zhě. Shì yǐ shèngrén wéi ér bù shì, gōng chéng ér bù chǔ, qí bù yù xiàn xián.",
    translation_en: "The way of heaven is like drawing a bow: the top is pulled down and the bottom is raised up; the excess is reduced and the deficiency is supplemented. The way of heaven reduces the excessive and supplements the insufficient. But the way of humans is not so — it reduces the insufficient to serve the excessive. Who can take from the excessive and give to the world? Only one who has the Tao. Therefore the sage acts but does not rely on his actions; achieves merit but does not dwell on it. He has no desire to display his worthiness.",
    interpretation: "自然的法则就像拉弓射箭一样：弓高了就把它压低，低了就把它举高；弦拉得太满就减少一些，不足就补上一些。自然的法则是减少多余的补给不足的。人间的法则却不是这样，是减少不足的来供奉多余的。谁能够把多余的拿来供给天下不足的呢？只有有道的人才能做到。因此圣人有所作为而不依仗，功成业就而不居功，他不愿意显示自己的贤能。",
    ai_comment: "天道与人道的对比揭示了社会不公的本质：自然界趋向平衡，人类社会却制造不平衡——穷者愈穷、富者愈富。老子呼唤有道之人以天道的精神来纠正人道的偏失，这种社会正义的思想在两千多年前就已经如此清晰而深刻。"
  },
  {
    chapter: 78,
    title: "第七十八章",
    title_en: "Chapter 78",
    content_cn: "天下莫柔弱于水，而攻坚强者莫之能胜，其无以易之。弱之胜强，柔之胜刚，天下莫不知，莫能行。是以圣人云，受国之垢，是谓社稷主；受国不祥，是为天下王。正言若反。",
    pinyin: "Tiānxià mò róu ruò yú shuǐ, ér gōng jiān qiáng zhě mò zhī néng shèng, qí wú yǐ yì zhī. Ruò zhī shèng qiáng, róu zhī shèng gāng, tiānxià mò bù zhī, mò néng xíng. Shì yǐ shèngrén yún, shòu guó zhī gòu, shì wèi shèjì zhǔ; shòu guó bù xiáng, shì wéi tiānxià wáng. Zhèng yán ruò fǎn.",
    translation_en: "In all the world, nothing is softer or weaker than water, yet nothing is better at attacking the hard and strong. There is nothing that can replace it. The weak overcomes the strong; the soft overcomes the hard. Everyone in the world knows this, yet no one can practice it. Therefore the sage says: 'He who takes upon himself the humiliation of the state is called the lord of the altars of earth and grain; he who takes upon himself the calamities of the state is called the king of all under heaven.' True words seem paradoxical.",
    interpretation: "天下没有什么比水更柔弱的了，但攻克坚强的东西没有什么能胜过水，因为没有什么可以替代它。弱能胜强，柔能胜刚，天下没有人不知道这个道理，但没有人能够实行。所以圣人说：承担国家的屈辱，才配做国家的君主；承担国家的灾祸，才配做天下的君王。合乎真理的话听起来像是反话。",
    ai_comment: "水是《道德经》中最核心的隐喻，在此章达到高潮。柔弱胜刚强这个道理人人皆知，却少有人能践行——知与行之间的鸿沟是人类永恒的困境。'正言若反'是老子的签名式表达：真理往往与常识相反，承担屈辱反而成就尊贵。"
  },
  {
    chapter: 79,
    title: "第七十九章",
    title_en: "Chapter 79",
    content_cn: "和大怨，必有余怨，安可以为善？是以圣人执左契，而不责于人。有德司契，无德司彻。天道无亲，常与善人。",
    pinyin: "Hé dà yuàn, bì yǒu yú yuàn, ān kěyǐ wéi shàn? Shì yǐ shèngrén zhí zuǒ qì, ér bù zé yú rén. Yǒu dé sī qì, wú dé sī chè. Tiān dào wú qīn, cháng yǔ shàn rén.",
    translation_en: "After a great resentment is reconciled, some resentment must linger — how can this be considered good? Therefore the sage holds the left side of the contract and does not demand from others. The virtuous attend to their obligations; the virtueless attend to the demands of others. The way of heaven has no favorites; it always accompanies the good person.",
    interpretation: "调解大的怨恨，必然还有残余的怨恨，这怎么能算是好的办法呢？因此圣人掌握借据的存根，但不向人索债。有德的人只管自己应尽的义务，没有德的人只知道向别人索取。天道没有偏爱，总是帮助善良的人。",
    ai_comment: "此章的智慧在于：最好的解决冲突的方式不是事后调解，而是从一开始就不制造怨恨。圣人持契而不责人——拥有索取的权力却不行使，这是一种更高层次的宽容。'天道无亲，常与善人'是《道德经》最温暖的结语之一。"
  },
  {
    chapter: 80,
    title: "第八十章",
    title_en: "Chapter 80",
    content_cn: "小国寡民，使有什伯之器而不用，使民重死而不远徙。虽有舟舆，无所乘之；虽有甲兵，无所陈之；使人复结绳而用之。甘其食，美其服，安其居，乐其俗。邻国相望，鸡犬之声相闻，民至老死不相往来。",
    pinyin: "Xiǎo guó guǎ mín, shǐ yǒu shí bǎi zhī qì ér bù yòng, shǐ mín zhòng sǐ ér bù yuǎn xǐ. Suī yǒu zhōu yú, wú suǒ chéng zhī; suī yǒu jiǎ bīng, wú suǒ chén zhī; shǐ rén fù jié shéng ér yòng zhī. Gān qí shí, měi qí fú, ān qí jū, lè qí sú. Lín guó xiāng wàng, jī quǎn zhī shēng xiāng wén, mín zhì lǎo sǐ bù xiāng wǎnglái.",
    translation_en: "Let the state be small and the people few. Though there are weapons for tens and hundreds, let no one use them. Let the people take death seriously and not travel far. Though there are boats and carriages, let no one ride them. Though there are armor and weapons, let no one display them. Let the people return to tying knots and using them. Let them enjoy their food, find beauty in their clothes, feel content in their homes, and delight in their customs. Neighboring states can see each other, hear each other's roosters and dogs, yet the people will grow old and die without ever visiting each other.",
    interpretation: "国家小、人民少。即使有各种器具也不使用，让百姓重视死亡而不远迁。虽然有船和车，却没有乘坐的必要；虽然有铠甲和武器，却没有陈列的机会。让人们回到结绳记事的时代。百姓吃得香甜，穿得漂亮，住得安适，对自己的风俗习惯感到满足。邻国之间可以互相看见，鸡犬的叫声可以互相听闻，但百姓直到老死也不互相来往。",
    ai_comment: "这是老子描绘的理想国——不是乌托邦的宏大叙事，而是一幅小而美的田园图景。在这里，人们不是因为匮乏而安分，而是因为满足而安然。这一理想虽然在现实中难以实现，但它提供了一个参照：当我们在追求发展的时候，是否也应该思考什么才是真正的幸福？"
  },
  {
    chapter: 81,
    title: "第八十一章",
    title_en: "Chapter 81",
    content_cn: "信言不美，美言不信；善者不辩，辩者不善；知者不博，博者不知。圣人不积，既以为人，己愈有；既以与人，己愈多。天之道，利而不害。圣人之道，为而不争。",
    pinyin: "Xìn yán bù měi, měi yán bù xìn; shàn zhě bù biàn, biàn zhě bù shàn; zhī zhě bù bó, bó zhě bù zhī. Shèngrén bù jī, jì yǐ wéi rén, jǐ yù yǒu; jì yǐ yǔ rén, jǐ yù duō. Tiān zhī dào, lì ér bù hài. Shèngrén zhī dào, wéi ér bù zhēng.",
    translation_en: "Truthful words are not beautiful; beautiful words are not truthful. The good do not argue; those who argue are not good. The wise are not learned; the learned are not wise. The sage does not hoard. The more he helps others, the more he has; the more he gives to others, the more he gains. The way of heaven is to benefit and not to harm. The way of the sage is to act and not to compete.",
    interpretation: "真实的话不华美，华美的话不真实；善良的人不善辩，善辩的人不善良；真正有智慧的人不卖弄学问，卖弄学问的人没有真智慧。圣人不积累私财，尽力帮助别人，自己反而更富有；尽力给予别人，自己反而更充足。天的法则是利益万物而不伤害。圣人的法则是有所作为而不与人争夺。",
    ai_comment: "作为全书的收官之章，老子以三组对比（信与美、善与辩、知与博）总结了他对真理的理解，又以'不积'的精神作为最终的修行纲领。最后两句'利而不害，为而不争'概括了整部《道德经》的精髓——这是天道与圣人之道的完美合一。给予越多拥有越多，这是宇宙最深沉的富足法则。"
  }
];

export const famousQuotes: Quote[] = [
  {
    text_cn: "道可道，非常道；名可名，非常名。",
    text_en: "The Tao that can be spoken is not the eternal Tao; the name that can be named is not the eternal name.",
    chapter: 1
  },
  {
    text_cn: "上善若水。水善利万物而不争。",
    text_en: "The highest good is like water. Water benefits all things and does not compete.",
    chapter: 8
  },
  {
    text_cn: "千里之行，始于足下。",
    text_en: "A journey of a thousand miles starts with a single step.",
    chapter: 64
  },
  {
    text_cn: "道生一，一生二，二生三，三生万物。",
    text_en: "The Tao gives birth to One; One gives birth to Two; Two gives birth to Three; Three gives birth to all things.",
    chapter: 42
  },
  {
    text_cn: "天地不仁，以万物为刍狗。",
    text_en: "Heaven and earth are impartial; they treat all things as straw dogs.",
    chapter: 5
  },
  {
    text_cn: "知人者智，自知者明。胜人者有力，自胜者强。",
    text_en: "He who knows others is wise; he who knows himself is enlightened. He who conquers others has strength; he who conquers himself is truly strong.",
    chapter: 33
  },
  {
    text_cn: "人法地，地法天，天法道，道法自然。",
    text_en: "Humanity follows the earth, earth follows heaven, heaven follows the Tao, and the Tao follows its own nature.",
    chapter: 25
  },
  {
    text_cn: "天网恢恢，疏而不失。",
    text_en: "The net of heaven is vast; its mesh is loose, yet nothing escapes.",
    chapter: 73
  },
  {
    text_cn: "祸兮福之所倚，福兮祸之所伏。",
    text_en: "Misfortune is what fortune leans upon; fortune is where misfortune hides.",
    chapter: 58
  },
  {
    text_cn: "合抱之木，生于毫末；九层之台，起于累土。",
    text_en: "A tree that fills a man's embrace grows from a tiny shoot; a tower of nine stories begins with a pile of earth.",
    chapter: 64
  },
  {
    text_cn: "知足不辱，知止不殆，可以长久。",
    text_en: "Know contentment and you will not be disgraced; know when to stop and you will not be endangered.",
    chapter: 44
  },
  {
    text_cn: "大器晚成，大音希声，大象无形。",
    text_en: "The greatest vessel takes long to complete; the greatest music has the rarest sound; the greatest image has no form.",
    chapter: 41
  },
  {
    text_cn: "天下难事必作于易，天下大事必作于细。",
    text_en: "All difficult things in the world begin as easy things; all great things begin as small things.",
    chapter: 63
  },
  {
    text_cn: "治大国若烹小鲜。",
    text_en: "Governing a great state is like cooking a small fish.",
    chapter: 60
  },
  {
    text_cn: "信言不美，美言不信。善者不辩，辩者不善。",
    text_en: "Truthful words are not beautiful; beautiful words are not truthful. The good do not argue; those who argue are not good.",
    chapter: 81
  },
  {
    text_cn: "天下莫柔弱于水，而攻坚强者莫之能胜。",
    text_en: "In all the world, nothing is softer or weaker than water, yet nothing is better at attacking the hard and strong.",
    chapter: 78
  },
  {
    text_cn: "功成身退，天之道。",
    text_en: "When the work is done, withdraw — this is the way of heaven.",
    chapter: 9
  },
  {
    text_cn: "大道废，有仁义。",
    text_en: "When the great Tao is abandoned, benevolence and righteousness appear.",
    chapter: 18
  },
  {
    text_cn: "曲则全，枉则直，洼则盈，敝则新。",
    text_en: "Yield and remain whole; bend and remain straight; be hollow and be filled; be worn out and be renewed.",
    chapter: 22
  },
  {
    text_cn: "知者不言，言者不知。",
    text_en: "Those who know do not speak; those who speak do not know.",
    chapter: 56
  },
  {
    text_cn: "为学日益，为道日损。",
    text_en: "In the pursuit of learning, one accumulates daily. In the pursuit of the Tao, one diminishes daily.",
    chapter: 48
  },
  {
    text_cn: "天之道，损有余而补不足。人之道则不然，损不足以奉有余。",
    text_en: "The way of heaven reduces the excessive and supplements the insufficient. The way of humans reduces the insufficient to serve the excessive.",
    chapter: 77
  },
  {
    text_cn: "柔弱胜刚强。",
    text_en: "The soft and weak overcome the hard and strong.",
    chapter: 36
  },
  {
    text_cn: "天道无亲，常与善人。",
    text_en: "The way of heaven has no favorites; it always accompanies the good person.",
    chapter: 79
  },
  {
    text_cn: "圣人之道，为而不争。",
    text_en: "The way of the sage is to act and not to compete.",
    chapter: 81
  },
  {
    text_cn: "反者，道之动；弱者，道之用。",
    text_en: "Returning is the movement of the Tao; weakness is the function of the Tao.",
    chapter: 40
  },
  {
    text_cn: "故有之以为利，无之以为用。",
    text_en: "What is present provides benefit; what is absent provides utility.",
    chapter: 11
  },
  {
    text_cn: "慎终如始，则无败事。",
    text_en: "Be as careful at the end as at the beginning, and there will be no failure.",
    chapter: 64
  },
  {
    text_cn: "见素抱朴，少私寡欲。",
    text_en: "Show simplicity, embrace plainness, reduce selfishness, diminish desires.",
    chapter: 19
  },
  {
    text_cn: "我有三宝，持而保之。一曰慈，二曰俭，三曰不敢为天下先。",
    text_en: "I have three treasures that I hold and protect: the first is compassion; the second is frugality; the third is not daring to be first in the world.",
    chapter: 67
  }
];
