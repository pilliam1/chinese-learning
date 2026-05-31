import React, { useState } from "react";
import {
  Stack,
  H1,
  Text,
  Card,
  CardHeader,
  CardBody,
  Row,
  Pill,
  TextInput,
  Callout,
  Divider,
  Spacer,
  Grid,
  IconButton,
} from "cursor/canvas";

type Structure = {
  name: string;
  formula: string;
  chinese: string;
  pinyin: string;
  english: string;
};

type Flashcard = {
  id: string;
  word: string;
  pinyin: string;
  english: string;
  partOfSpeech: string;
  structures: Structure[];
};

const INITIAL_CARDS: Flashcard[] = [
  {
    id: "cai",
    word: "才",
    pinyin: "cái",
    english: "not until / only then",
    partOfSpeech: "Adverb",
    structures: [
      {
        name: "Delayed Spotlight",
        formula: "[Subject] + 是 + [Time] + 才 + [Verb] + 的",
        chinese: "我是晚上十点[才]回家的。",
        pinyin: "Wǒ shì wǎn shang shí èr diǎn cái huí jiā de.",
        english: "I didn't come back home until 10 PM.",
      },
      {
        name: "Standard Delay",
        formula: "[Subject] + [Time] + 才 + [Verb]",
        chinese: "我九点[才]吃晚饭。",
        pinyin: "Wǒ jiǔ diǎn cái chī wǎn fàn.",
        english: "I didn't eat dinner until 9 o'clock.",
      },
      {
        name: "Integration: Recalling Past Events",
        formula: "如果我没记错的话，+ [Time] + 才 + [Verb]",
        chinese: "[如果我没记错的话]，他昨天很晚[才]到。",
        pinyin: "Rú guǒ wǒ méi jì cuò de huà, tā zuó tiān hěn wǎn cái dào.",
        english: "If I remember correctly, he didn't arrive until very late yesterday.",
      },
      {
        name: "Integration: Ask for Opinions",
        formula: "你觉得 + [现在/这么晚] + 才 + [Verb] + 怎么样？",
        chinese: "[你觉得]现在[才]开始学[怎么样]？",
        pinyin: "Nǐ jué de xiàn zài cái kāi shǐ xué zěn me yàng?",
        english: "What do you think about only starting to learn now?",
      },
      {
        name: "Integration: Conflicting Feelings",
        formula: "一方面 + [Wish]，另一方面 + [Time] + 才 + [Reality]",
        chinese: "[一方面]我想早点睡，[另一方面]又总是到半夜[才]有灵感。",
        pinyin: "Yì fāng miàn wǒ xiǎng zǎo diǎn shuì, lìng yī fāng miàn yòu zǒng shì dào bàn yè cái yǒu líng gǎn.",
        english: "On one hand I want to sleep early, but on the other hand I never get inspiration until midnight.",
      },
    ],
  },
  {
    id: "linshi",
    word: "临时",
    pinyin: "lín shí",
    english: "last-minute / temporary",
    partOfSpeech: "Adjective",
    structures: [
      {
        name: "Degree Modification",
        formula: "[Degree Adverb] + 临时",
        chinese: "这家酒店[很临时]。",
        pinyin: "Zhè jiā jiǔ diàn hěn lín shí.",
        english: "This hotel is very last-minute.",
      },
      {
        name: "Action Condition",
        formula: "很临时 + 才 + [Verb]",
        chinese: "这家酒店是很临时[才订]的。",
        pinyin: "Zhè jiā jiǔ diàn shì hěn lín shí cái dìng de.",
        english: "This hotel was booked very last minute.",
      },
      {
        name: "Integration: Recalling Past Events",
        formula: "如果我没记错的话，+ [临时 + 安排/决定]",
        chinese: "[如果我没记错的话]，这个会议是[临时]安排的。",
        pinyin: "Rú guǒ wǒ méi jì cuò de huà, zhè ge huì yì shì lín shí ān pái de.",
        english: "If I remember correctly, this meeting was arranged last-minute.",
      },
      {
        name: "Integration: Ask for Opinions",
        formula: "你觉得 + [临时 + Action] + 怎么样？",
        chinese: "[你觉得]这样[临时]改计划[怎么样]？",
        pinyin: "Nǐ jué de zhè yàng lín shí gǎi jì huà zěn me yàng?",
        english: "What do you think about changing the plan last-minute like this?",
      },
      {
        name: "Integration: Conflicting Feelings",
        formula: "一方面 + [临时 的不便]，另一方面 + [好处]",
        chinese: "[一方面]这是个[临时]决定，[另一方面]我又觉得挺刺激的。",
        pinyin: "Yì fāng miàn zhè shì ge lín shí jué dìng, lìng yī fāng miàn wǒ yòu jué de tǐng cì jī de.",
        english: "On one hand this is a last-minute decision, but on the other hand I find it quite exciting.",
      },
    ],
  },
  {
    id: "ruguowomeijicuodehua",
    word: "如果我没记错的话",
    pinyin: "rú guǒ wǒ méi jì cuò de huà",
    english: "if I remember correctly",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Sentence Starter",
        formula: "如果我没记错的话，+ [Statement]",
        chinese: "[如果我没记错的话]，他明天会来。",
        pinyin: "Rú guǒ wǒ méi jì cuò de huà, tā míng tiān huì lái.",
        english: "If I remember correctly, he will come tomorrow.",
      },
      {
        name: "Recalling Past Events",
        formula: "如果我没记错的话，+ [Past Event]",
        chinese: "[如果我没记错的话]，我们去年见过面。",
        pinyin: "Rú guǒ wǒ méi jì cuò de huà, wǒ men qù nián jiàn guò miàn.",
        english: "If I remember correctly, we met last year.",
      },
    ],
  },
  {
    id: "nijuedezenmeyang",
    word: "你觉得……怎么样？",
    pinyin: "nǐ jué de... zěn me yàng?",
    english: "What do you think of...? / How about...?",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Asking about a Noun/Topic",
        formula: "你觉得 + [Noun] + 怎么样？",
        chinese: "[你觉得]这部电影[怎么样]？",
        pinyin: "Nǐ jué de zhè bù diàn yǐng zěn me yàng?",
        english: "What do you think of this movie?",
      },
      {
        name: "Asking for Feedback on a Plan",
        formula: "[Plan/Idea] + ，你觉得怎么样？",
        chinese: "我明天打算请假，[你觉得怎么样]？",
        pinyin: "Wǒ míng tiān dǎ suàn qǐng jià, nǐ jué de zěn me yàng?",
        english: "I’m planning to take a day off tomorrow — what do you think?",
      },
      {
        name: "Asking about Performance/Action",
        formula: "你觉得 + [Subject] + [Action] + 怎么样？",
        chinese: "他刚加入团队，[你觉得]他表现[怎么样]？",
        pinyin: "Tā gāng jiā rù tuán duì, nǐ jué de tā biǎo xiàn zěn me yàng?",
        english: "He just joined the team — how do you think he’s doing so far?",
      },
    ],
  },
  {
    id: "yifangmian_lingyifangmian",
    word: "一方面… 另一方面…",
    pinyin: "yì fāng miàn… lìng yī fāng miàn…",
    english: "On one hand… on the other hand…",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Contrasting Ideas/Feelings",
        formula: "一方面 + [Idea A]，另一方面 + [Idea B]",
        chinese: "[一方面]我想出门，[另一方面]我又觉得太累了。",
        pinyin: "Yì fāng miàn wǒ xiǎng chū mén, lìng yī fāng miàn wǒ yòu jué de tài lèi le.",
        english: "On one hand I want to go out, but on the other hand I feel too tired.",
      },
      {
        name: "Conflicting Goals/Constraints",
        formula: "一方面 + [Goal]，另一方面 + [Constraint]",
        chinese: "[一方面]我想提高我的中文水平，[另一方面]我又没时间每天练习。",
        pinyin: "Yì fāng miàn wǒ xiǎng tí gāo wǒ de zhōng wén shuǐ píng, lìng yī fāng miàn wǒ yòu méi shí jiān měi tiān liàn xí.",
        english: "On one hand, I want to improve my Chinese, but on the other hand, I don’t have time to practice every day.",
      },
      {
        name: "Contrasting Preferences",
        formula: "一方面 + [Preference A]，另一方面 + [Preference B]",
        chinese: "[一方面]我想多社交，[另一方面]我又喜欢一个人待着。",
        pinyin: "Yì fāng miàn wǒ xiǎng duō shè jiāo, lìng yī fāng miàn wǒ yòu xǐ huan yī gè rén dāi zhe.",
        english: "On one hand, I want to socialize more, but on the other hand, I enjoy being alone.",
      },
    ],
  },
  {
    id: "yi_jiu",
    word: "一…就…",
    pinyin: "yī… jiù…",
    english: "As soon as… / Whenever… (the moment A happens, B happens)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Sequential Actions",
        formula: "一 + [Action A] + 就 + [Action B]",
        chinese: "我[一]回家[就]开始看中文剧。",
        pinyin: "Wǒ yī huí jiā jiù kāi shǐ kàn zhōng wén jù.",
        english: "As soon as I get home, I start watching Chinese dramas.",
      },
      {
        name: "Cause and Effect",
        formula: "一 + [Cause] + 就 + [Effect]",
        chinese: "我[一]喝咖啡[就]睡不着。",
        pinyin: "Wǒ yī hē kā fēi jiù shuì bu zháo.",
        english: "As soon as I drink coffee, I can't sleep.",
      },
      {
        name: "Habitual Reaction",
        formula: "一 + [Trigger] + 就 + [Habitual Response]",
        chinese: "他[一]紧张[就]说错话。",
        pinyin: "Tā yī jǐn zhāng jiù shuō cuò huà.",
        english: "Whenever he gets nervous, he says the wrong thing.",
      },
      {
        name: "Emotional Reaction",
        formula: "一 + [Trigger] + 就 + [Feeling]",
        chinese: "她[一]看到猫[就]很开心。",
        pinyin: "Tā yī kàn dào māo jiù hěn kāi xīn.",
        english: "She gets happy the moment she sees a cat.",
      },
    ],
  },
  {
    id: "dang_hui_shi",
    word: "当回事",
    pinyin: "dàng huí shì",
    english: "to take something seriously / treat it as a big deal (often negative)",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Not Taking Seriously (Negative)",
        formula: "没把 + [something] + 当回事",
        chinese: "老板根本[没把]我的建议[当回事]。",
        pinyin: "Lǎo bǎn gēn běn méi bǎ wǒ de jiàn yì dàng huí shì.",
        english: "The boss didn't take my suggestion seriously at all.",
      },
      {
        name: "Don't Overreact (Advice)",
        formula: "别把 + [something] + 太当回事",
        chinese: "[别把]他说的话太[当回事]，他就爱开玩笑。",
        pinyin: "Bié bǎ tā shuō de huà tài dàng huí shì, tā jiù ài kāi wán xiào.",
        english: "Don't take what he said too seriously — he just likes to joke.",
      },
      {
        name: "Taking Trivial Things Too Seriously",
        formula: "总把 + [small thing] + 当回事",
        chinese: "他很在意别人的看法，总[把]小事[当回事]。",
        pinyin: "Tā hěn zài yì bié rén de kàn fǎ, zǒng bǎ xiǎo shì dàng huí shì.",
        english: "He really cares what others think and always takes small things too seriously.",
      },
      {
        name: "Not Valuing a Person",
        formula: "没把 + [someone] + 当回事",
        chinese: "你别太玻璃心了，他们根本[没把]你[当回事]。",
        pinyin: "Nǐ bié tài bō li xīn le, tā men gēn běn méi bǎ nǐ dàng huí shì.",
        english: "Don't be so sensitive — they didn't even take you seriously.",
      },
    ],
  },
  {
    id: "yuqi_buru",
    word: "与其…不如…",
    pinyin: "yǔ qí… bù rú…",
    english: "Rather than A, it's better to B (B is the wiser/more practical choice)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Better Alternative Action",
        formula: "与其 + [Option A], 不如 + [Option B]",
        chinese: "[与其]天天抱怨，[不如]想办法改变现状。",
        pinyin: "Yǔ qí tiān tiān bào yuàn, bù rú xiǎng bàn fǎ gǎi biàn xiàn zhuàng.",
        english: "Rather than complaining every day, it's better to think of a way to change the situation.",
      },
      {
        name: "Take Initiative Instead",
        formula: "与其 + [Wait/Depend], 不如 + [Act Yourself]",
        chinese: "[与其]等别人帮你，[不如]自己先动手。",
        pinyin: "Yǔ qí děng bié rén bāng nǐ, bù rú zì jǐ xiān dòng shǒu.",
        english: "Instead of waiting for someone to help, you might as well start doing it yourself.",
      },
      {
        name: "Practical Choice",
        formula: "与其 + [Costly Option], 不如 + [Sensible Option]",
        chinese: "[与其]花那么多钱买名牌，[不如]买性价比高的产品。",
        pinyin: "Yǔ qí huā nà me duō qián mǎi míng pái, bù rú mǎi xìng jià bǐ gāo de chǎn pǐn.",
        english: "Rather than spending so much on name brands, it's better to buy something with good value for money.",
      },
    ],
  },
  {
    id: "dangshi_jieguo",
    word: "当时…结果…",
    pinyin: "dāng shí… jié guǒ…",
    english: "At the time… and as a result/in the end… (setup + outcome, often unexpected)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Unexpected Outcome",
        formula: "当时 + [Situation], 结果 + [Outcome]",
        chinese: "我[当时]没带伞，[结果]下了大雨。",
        pinyin: "Wǒ dāng shí méi dài sǎn, jié guǒ xià le dà yǔ.",
        english: "I didn't bring an umbrella at the time, and it ended up pouring.",
      },
      {
        name: "Turned Out Differently",
        formula: "当时我以为 + [Assumption], 结果 + [Reality]",
        chinese: "[当时]我以为他在开玩笑，[结果]他说的是真的！",
        pinyin: "Dāng shí wǒ yǐ wéi tā zài kāi wán xiào, jié guǒ tā shuō de shì zhēn de!",
        english: "At the time I thought he was joking — but it turned out he was serious!",
      },
      {
        name: "Negative Consequence",
        formula: "当时 + [Hesitation/Mistake], 结果 + [Bad Result]",
        chinese: "[当时]我犹豫了一下，[结果]机会就错过了。",
        pinyin: "Dāng shí wǒ yóu yù le yī xià, jié guǒ jī huì jiù cuò guò le.",
        english: "I hesitated for a moment, and as a result, I missed the opportunity.",
      },
      {
        name: "Pleasant Surprise",
        formula: "当时只想 + [Modest Intention], 结果 + [Better Result]",
        chinese: "我[当时]只想试一下，[结果]真的成功了！",
        pinyin: "Wǒ dāng shí zhǐ xiǎng shì yī xià, jié guǒ zhēn de chéng gōng le!",
        english: "I just wanted to try it at the time — and it actually worked!",
      },
    ],
  },
  {
    id: "jiran_jiu",
    word: "既然…就…",
    pinyin: "jì rán… jiù…",
    english: "Since / now that A (is the case), then B (follows logically)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Offering Support",
        formula: "既然 + [Established Fact], 就 + [Your Response]",
        chinese: "[既然]你已经决定了，我[就]支持你。",
        pinyin: "Jì rán nǐ yǐ jīng jué dìng le, wǒ jiù zhī chí nǐ.",
        english: "Since you've already decided, I'll support you.",
      },
      {
        name: "Giving Advice",
        formula: "既然 + [Reason], 就 + [Suggested Action]",
        chinese: "[既然]明天要早起，[就]别熬夜了。",
        pinyin: "Jì rán míng tiān yào zǎo qǐ, jiù bié áo yè le.",
        english: "Since we have to get up early tomorrow, don't stay up late.",
      },
      {
        name: "Reaching a Decision",
        formula: "既然 + [Consensus], 就 + [Conclusion]",
        chinese: "[既然]大家都同意了，我们[就]这么办吧。",
        pinyin: "Jì rán dà jiā dōu tóng yì le, wǒ men jiù zhè me bàn ba.",
        english: "Now that everyone agrees, let's go with this plan.",
      },
      {
        name: "Expressing Relief",
        formula: "既然 + [What Was Said], 就 + [Resulting Feeling]",
        chinese: "[既然]你这么说，我[就]放心了。",
        pinyin: "Jì rán nǐ zhè me shuō, wǒ jiù fàng xīn le.",
        english: "Since you said that, I feel relieved.",
      },
    ],
  },
  {
    id: "zhibuguo_eryi",
    word: "只不过…而已",
    pinyin: "zhǐ bú guò… ér yǐ",
    english: "It's just that… that's all (softening / understatement)",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Softening a Refusal",
        formula: "[Clarification], 只不过 + [Real Reason] + 而已",
        chinese: "我不是不想帮你，[只不过]最近太忙[而已]。",
        pinyin: "Wǒ bú shì bù xiǎng bāng nǐ, zhǐ bú guò zuì jìn tài máng ér yǐ.",
        english: "It's not that I don't want to help, I've just been too busy, that's all.",
      },
      {
        name: "Clarifying Intent",
        formula: "[No bad intent], 只不过 + [Real Intent] + 而已",
        chinese: "他没别的意思，[只不过]关心你[而已]。",
        pinyin: "Tā méi bié de yì si, zhǐ bú guò guān xīn nǐ ér yǐ.",
        english: "He didn't mean anything else, he's just concerned about you, that's all.",
      },
      {
        name: "Downplaying a Mistake",
        formula: "[Reassurance], 只不过 + [Minor Action] + 而已",
        chinese: "别生气，他[只不过]忘了回复你[而已]。",
        pinyin: "Bié shēng qì, tā zhǐ bú guò wàng le huí fù nǐ ér yǐ.",
        english: "Don't be upset, he just forgot to reply, that's all.",
      },
      {
        name: "Justifying a Statement",
        formula: "[Statement], 只不过 + 是 + [Justification] + 而已",
        chinese: "我说这句话，[只不过]是实话[而已]。",
        pinyin: "Wǒ shuō zhè jù huà, zhǐ bú guò shì shí huà ér yǐ.",
        english: "I said that just because it's the truth, that's all.",
      },
    ],
  },
  {
    id: "budao_nar_qu",
    word: "不到哪儿去",
    pinyin: "bú dào nǎr qù",
    english: "won't be much better/worse; there's a limit to how good/bad it can be",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Won't Be That Good",
        formula: "[Adjective] + 不到哪儿去",
        chinese: "这家新开的餐厅也就那样，味道[好不到哪儿去]。",
        pinyin: "Zhè jiā xīn kāi de cān tīng yě jiù nà yàng, wèi dào hǎo bú dào nǎr qù.",
        english: "That new restaurant is just okay — the food isn't going to be anything amazing.",
      },
      {
        name: "Rhetorical Question",
        formula: "能 + [Adjective] + 到哪儿去？",
        chinese: "他这么懒，成绩能[好到哪儿去]？",
        pinyin: "Tā zhè me lǎn, chéng jì néng hǎo dào nǎr qù?",
        english: "He's so lazy — how good could his grades possibly be?",
      },
      {
        name: "Won't Be That Bad",
        formula: "[Adjective] + 不到哪儿去",
        chinese: "这牌子虽然便宜，但质量也[差不到哪儿去]。",
        pinyin: "Zhè pái zi suī rán pián yi, dàn zhì liàng yě chà bú dào nǎr qù.",
        english: "This brand is cheap, but the quality isn't that bad either.",
      },
    ],
  },
  {
    id: "shuo_qilai_rongyi",
    word: "说起来容易，做起来难",
    pinyin: "shuō qǐ lái róng yì, zuò qǐ lái nán",
    english: "Easier said than done",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Applied to Learning",
        formula: "[Task] + 说起来容易，做起来难",
        chinese: "学中文[说起来容易，做起来难]。",
        pinyin: "Xué zhōng wén shuō qǐ lái róng yì, zuò qǐ lái nán.",
        english: "Learning Chinese is easier said than done.",
      },
      {
        name: "Applied to a Habit",
        formula: "[Goal] + ，说起来容易，做起来难",
        chinese: "每天早起锻炼，[说起来容易，做起来难]。",
        pinyin: "Měi tiān zǎo qǐ duàn liàn, shuō qǐ lái róng yì, zuò qǐ lái nán.",
        english: "Exercising every morning is easier said than done.",
      },
      {
        name: "Applied to a Skill",
        formula: "[Skill] + ，说起来容易，做起来难",
        chinese: "做好时间管理，[说起来容易，做起来难]。",
        pinyin: "Zuò hǎo shí jiān guǎn lǐ, shuō qǐ lái róng yì, zuò qǐ lái nán.",
        english: "Managing time well is easier said than done.",
      },
    ],
  },
  {
    id: "xier_gongting",
    word: "洗耳恭听",
    pinyin: "xǐ ěr gōng tīng",
    english: "I'm all ears / to listen attentively (idiom)",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Inviting Someone to Speak",
        formula: "你说吧，我 + 洗耳恭听",
        chinese: "你说吧，我[洗耳恭听]。",
        pinyin: "Nǐ shuō ba, wǒ xǐ ěr gōng tīng.",
        english: "Go ahead, I'm all ears.",
      },
      {
        name: "Admitting You Need Explanation",
        formula: "[I don't quite get it] + ，洗耳恭听",
        chinese: "这件事我不太懂，[洗耳恭听]。",
        pinyin: "Zhè jiàn shì wǒ bú tài dǒng, xǐ ěr gōng tīng.",
        english: "I don't really understand this — please explain, I'm listening.",
      },
      {
        name: "Asking for Suggestions",
        formula: "[Question]？我 + 洗耳恭听",
        chinese: "你有什么建议？我[洗耳恭听]。",
        pinyin: "Nǐ yǒu shén me jiàn yì? Wǒ xǐ ěr gōng tīng.",
        english: "Do you have any suggestions? I'm all ears.",
      },
    ],
  },
  {
    id: "meiyou_xinqing",
    word: "没有心情…",
    pinyin: "méi yǒu xīn qíng…",
    english: "not in the mood to… / don't feel like…",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Not in the Mood to (Action)",
        formula: "[Subject] + 没有心情 + [Verb Phrase]",
        chinese: "我[没有心情]跟你聊天。",
        pinyin: "Wǒ méi yǒu xīn qíng gēn nǐ liáo tiān.",
        english: "I'm not in the mood to chat with you.",
      },
      {
        name: "With a Time Word",
        formula: "[今天/现在/最近] + Subject + 没有心情 + [Verb]",
        chinese: "今天我[没有心情]工作。",
        pinyin: "Jīn tiān wǒ méi yǒu xīn qíng gōng zuò.",
        english: "I don't feel like working today.",
      },
      {
        name: "About Someone Else",
        formula: "[Subject] + 现在 + 没有心情 + [Verb]",
        chinese: "他现在[没有心情]开玩笑。",
        pinyin: "Tā xiàn zài méi yǒu xīn qíng kāi wán xiào.",
        english: "He's not in the mood to joke right now.",
      },
    ],
  },
  {
    id: "bushi_jiushi",
    word: "不是 A，就是 B",
    pinyin: "bú shì A, jiù shì B",
    english: "If it's not A, then it's B / either A or B (implying no other options)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Someone's Routine",
        formula: "[Subject] + 不是 + [A], 就是 + [B]",
        chinese: "他[不是]在工作，[就是]在开会。",
        pinyin: "Tā bú shì zài gōng zuò, jiù shì zài kāi huì.",
        english: "If he's not working, he's in a meeting.",
      },
      {
        name: "Your Own Habit",
        formula: "[Time] + Subject + 不是 + [A], 就是 + [B]",
        chinese: "周末我[不是]睡觉，[就是]看书。",
        pinyin: "Zhōu mò wǒ bú shì shuì jiào, jiù shì kàn shū.",
        english: "On weekends, I either sleep or read.",
      },
      {
        name: "Repetitive Behavior",
        formula: "[Subject] + 不是 + [A], 就是 + [B]",
        chinese: "这个孩子[不是]哭，[就是]笑。",
        pinyin: "Zhè ge hái zi bú shì kū, jiù shì xiào.",
        english: "This kid is either crying or laughing.",
      },
    ],
  },
  {
    id: "zhisuoyi_shiyinwei",
    word: "之所以…是因为…",
    pinyin: "zhī suǒ yǐ… shì yīn wèi…",
    english: "The reason why (result) is because (reason)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Explaining a Choice",
        formula: "[Subject] + 之所以 + [Result], 是因为 + [Reason]",
        chinese: "我[之所以]学中文，[是因为]我对中国文化很感兴趣。",
        pinyin: "Wǒ zhī suǒ yǐ xué zhōng wén, shì yīn wèi wǒ duì zhōng guó wén huà hěn gǎn xìng qù.",
        english: "The reason I'm learning Chinese is because I'm really interested in Chinese culture.",
      },
      {
        name: "Explaining a Problem",
        formula: "[Subject] + 之所以 + [Result], 是因为 + [Reason]",
        chinese: "他[之所以]迟到，[是因为]地铁出了问题。",
        pinyin: "Tā zhī suǒ yǐ chí dào, shì yīn wèi dì tiě chū le wèn tí.",
        english: "The reason he was late is because there was a problem with the subway.",
      },
      {
        name: "Explaining Success",
        formula: "[Subject] + 之所以 + [Result], 是因为 + [Reason]",
        chinese: "我们[之所以]成功，[是因为]我们坚持不懈。",
        pinyin: "Wǒ men zhī suǒ yǐ chéng gōng, shì yīn wèi wǒ men jiān chí bú xiè.",
        english: "The reason we succeeded is because we never gave up.",
      },
    ],
  },
  {
    id: "shike_tixing_ziji",
    word: "时刻提醒自己",
    pinyin: "shí kè tí xǐng zì jǐ",
    english: "to constantly remind oneself (to / not to do something)",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Reminding Yourself (Positive Goal)",
        formula: "[Subject] + 时刻提醒自己 + 要 + [Goal]",
        chinese: "我[时刻提醒自己]要保持冷静。",
        pinyin: "Wǒ shí kè tí xǐng zì jǐ yào bǎo chí lěng jìng.",
        english: "I constantly remind myself to stay calm.",
      },
      {
        name: "Reminding Yourself Not To (Negative)",
        formula: "[Context] + ，时刻提醒自己 + 不要 + [Action]",
        chinese: "学语言的时候，我[时刻提醒自己]不要害怕犯错。",
        pinyin: "Xué yǔ yán de shí hou, wǒ shí kè tí xǐng zì jǐ bú yào hài pà fàn cuò.",
        english: "When learning a language, I keep reminding myself not to be afraid of making mistakes.",
      },
      {
        name: "About Someone Else",
        formula: "[Subject] + 时刻提醒自己 + 要 + [Goal]",
        chinese: "他[时刻提醒自己]要一直坚持下去。",
        pinyin: "Tā shí kè tí xǐng zì jǐ yào yì zhí jiān chí xià qù.",
        english: "He constantly reminds himself to keep going / to persist.",
      },
    ],
  },
  {
    id: "zhe_shi_ba",
    word: "…这事吧",
    pinyin: "zhè shì ba",
    english: "Well, about this… / As for that… (spoken softener to ease into a topic)",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Softening Before an Opinion",
        formula: "这事吧，+ [Hesitant Opinion]",
        chinese: "[这事吧]，我还得再考虑考虑。",
        pinyin: "Zhè shì ba, wǒ hái děi zài kǎo lǜ kǎo lǜ.",
        english: "Well, about this... I still need to think it over.",
      },
      {
        name: "Easing Into a Nuanced Take",
        formula: "这事吧，+ [Balanced View]",
        chinese: "[这事吧]，也不能全怪他。",
        pinyin: "Zhè shì ba, yě bù néng quán guài tā.",
        english: "You know, it's not entirely his fault.",
      },
      {
        name: "Mid-Sentence Topic Softener",
        formula: "[Topic] + 这事吧，+ [Comment]",
        chinese: "学中文[这事吧]，说起来容易，做起来难。",
        pinyin: "Xué zhōng wén zhè shì ba, shuō qǐ lái róng yì, zuò qǐ lái nán.",
        english: "Learning Chinese... well, it's easy to say but hard to do.",
      },
      {
        name: "About a Person's Action",
        formula: "[Someone] + 这事吧，+ [Softened Judgment]",
        chinese: "他[这事吧]，也不是故意的。",
        pinyin: "Tā zhè shì ba, yě bú shì gù yì de.",
        english: "As for what he did... well, he didn't mean it.",
      },
    ],
  },
  {
    id: "benlai_jieguo",
    word: "本来……结果……",
    pinyin: "běn lái… jié guǒ…",
    english: "Originally… but in the end… (expectation vs. reality)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Plan vs Reality",
        formula: "本来 + [Original Plan], 结果 + [What Actually Happened]",
        chinese: "我[本来]想早点睡，[结果]聊着聊着就到半夜了。",
        pinyin: "Wǒ běn lái xiǎng zǎo diǎn shuì, jié guǒ liáo zhe liáo zhe jiù dào bàn yè le.",
        english: "I originally wanted to go to bed early, but we ended up chatting until midnight.",
      },
      {
        name: "Reluctance vs Outcome",
        formula: "本来 + [Initial Reluctance], 结果 + [Surprising Result]",
        chinese: "他[本来]不想去，[结果]去了以后觉得特别值得。",
        pinyin: "Tā běn lái bù xiǎng qù, jié guǒ qù le yǐ hòu jué de tè bié zhí dé.",
        english: "He originally didn't want to go, but after going, he felt it was really worth it.",
      },
    ],
  },
  {
    id: "yangcheng_xiguan",
    word: "…帮/让我养成了…的习惯",
    pinyin: "bāng / ràng wǒ yǎng chéng le… de xí guàn",
    english: "… helped me / made me develop the habit of …",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "帮 (Help) — Develop a Habit",
        formula: "[Cause] + 帮我养成了 + [Activity] + 的习惯",
        chinese: "父母从小[帮我养成了]阅读[的习惯]。",
        pinyin: "Fù mǔ cóng xiǎo bāng wǒ yǎng chéng le yuè dú de xí guàn.",
        english: "My parents helped me develop a reading habit from childhood.",
      },
      {
        name: "让 (Make) — Develop a Habit",
        formula: "[Cause] + 让我养成了 + [Activity] + 的习惯",
        chinese: "闹钟[让我养成了]早起[的习惯]。",
        pinyin: "Nào zhōng ràng wǒ yǎng chéng le zǎo qǐ de xí guàn.",
        english: "My alarm clock got me into the habit of waking up early.",
      },
      {
        name: "帮 (Help) — A Good Habit",
        formula: "[Cause] + 帮我养成了 + [Activity] + 的好习惯",
        chinese: "我的教练[帮我养成了]热身的好[习惯]。",
        pinyin: "Wǒ de jiào liàn bāng wǒ yǎng chéng le rè shēn de hǎo xí guàn.",
        english: "My coach helped me develop a good habit of warming up.",
      },
      {
        name: "让 (Make) — A Daily Habit",
        formula: "[Cause] + 让我养成了 + [Daily Activity] + 的习惯",
        chinese: "我的狗[让我养成了]每天散步[的习惯]。",
        pinyin: "Wǒ de gǒu ràng wǒ yǎng chéng le měi tiān sàn bù de xí guàn.",
        english: "My dog made me develop a daily walking habit.",
      },
    ],
  },
  {
    id: "dao_muqian_weizhi",
    word: "到目前为止",
    pinyin: "dào mù qián wéi zhǐ",
    english: "so far / up until now",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Progress So Far",
        formula: "到目前为止，+ [Current Progress]",
        chinese: "[到目前为止]，项目已经完成了80%。",
        pinyin: "Dào mù qián wéi zhǐ, xiàng mù yǐ jīng wán chéng le 80%.",
        english: "So far, the project is 80% complete.",
      },
      {
        name: "Nothing Yet (Negative)",
        formula: "到目前为止，+ [还没 + Verb]",
        chinese: "[到目前为止]，他还没有给出任何答复。",
        pinyin: "Dào mù qián wéi zhǐ, tā hái méi yǒu gěi chū rèn hé dá fù.",
        english: "Until now, he hasn't given any reply.",
      },
      {
        name: "Opinion So Far",
        formula: "到目前为止，我觉得 + [Assessment]",
        chinese: "[到目前为止]，我觉得这门课程很有挑战性，但也很有收获。",
        pinyin: "Dào mù qián wéi zhǐ, wǒ jué de zhè mén kè chéng hěn yǒu tiǎo zhàn xìng, dàn yě hěn yǒu shōu huò.",
        english: "Up until now, I find this course very challenging but also very rewarding.",
      },
      {
        name: "General Pattern: 到…为止 (Until X)",
        formula: "[Thing] + 到 + [Time/Point] + 为止",
        chinese: "优惠[到]今天[为止]。",
        pinyin: "Yōu huì dào jīn tiān wéi zhǐ.",
        english: "The discount is valid until today.",
      },
    ],
  },
  {
    id: "qujue_yu",
    word: "A 取决于 B",
    pinyin: "qǔ jué yú",
    english: "A depends on B / is determined by B",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Whether-or-Not Depends On",
        formula: "[V不V] + 取决于 + [Deciding Factor]",
        chinese: "去不去[取决于]你。",
        pinyin: "Qù bú qù qǔ jué yú nǐ.",
        english: "Whether we go or not depends on you.",
      },
      {
        name: "A Decision Depends On",
        formula: "[Decision], 取决于 + [Factor]",
        chinese: "买不买这个，[取决于]价格。",
        pinyin: "Mǎi bú mǎi zhè ge, qǔ jué yú jià gé.",
        english: "Whether I buy this depends on the price.",
      },
      {
        name: "This Depends On",
        formula: "这 + 取决于 + [Factor]",
        chinese: "这[取决于]你的时间。",
        pinyin: "Zhè qǔ jué yú nǐ de shí jiān.",
        english: "This depends on your schedule.",
      },
      {
        name: "Colloquial: 要看 / 看",
        formula: "这 + 要看 + [Factor]  (casual form of 取决于)",
        chinese: "这[要看]你的时间。",
        pinyin: "Zhè yào kàn nǐ de shí jiān.",
        english: "This depends on your schedule. (more colloquial)",
      },
    ],
  },
  {
    id: "hele_erbuwei",
    word: "何乐而不为呢？",
    pinyin: "hé lè ér bù wéi ne?",
    english: "Why not? / If it's enjoyable and beneficial, why not do it? (rhetorical)",
    partOfSpeech: "Phrase",
    structures: [
      {
        name: "Double Benefit → Why Not",
        formula: "[Benefit A], 又 + [Benefit B], 何乐而不为呢？",
        chinese: "能学中文，又能交朋友，[何乐而不为呢]？",
        pinyin: "Néng xué zhōng wén, yòu néng jiāo péng you, hé lè ér bù wéi ne?",
        english: "You can learn Chinese and make friends — why not?",
      },
      {
        name: "Clear Advantage → Why Not",
        formula: "[Clear Advantage], 何乐而不为呢？",
        chinese: "在家工作更方便，[何乐而不为呢]？",
        pinyin: "Zài jiā gōng zuò gèng fāng biàn, hé lè ér bù wéi ne?",
        english: "Working from home is more convenient — why not?",
      },
      {
        name: "Persuading Someone → Why Not",
        formula: "[Reason], 你就 + [Action] + 吧，何乐而不为呢？",
        chinese: "有人帮你，你就接受吧，[何乐而不为呢]？",
        pinyin: "Yǒu rén bāng nǐ, nǐ jiù jiē shòu ba, hé lè ér bù wéi ne?",
        english: "If someone's offering help, just accept it — why not?",
      },
    ],
  },
  {
    id: "chufei_buran",
    word: "除非 A，不然 B",
    pinyin: "chú fēi… bù rán…",
    english: "Unless A (happens), otherwise B  →  B won't happen unless A",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Condition for an Action",
        formula: "除非 + [Condition A], 不然 + [Result B]",
        chinese: "[除非]他亲自邀请我，[不然]我不会去那个聚会。",
        pinyin: "Chú fēi tā qīn zì yāo qǐng wǒ, bù rán wǒ bù huì qù nà ge jù huì.",
        english: "Unless he invites me personally, I won't go to that party.",
      },
      {
        name: "Condition with 绝对 (Absolutely Not)",
        formula: "除非 + [Condition A], 不然 + [绝对不 + Verb]",
        chinese: "[除非]价格再降一半，[不然]这房子我绝对不买。",
        pinyin: "Chú fēi jià gé zài jiàng yī bàn, bù rán zhè fáng zi wǒ jué duì bù mǎi.",
        english: "Unless the price is cut in half again, I absolutely won't buy this house.",
      },
    ],
  },
  {
    id: "dui_yaoqiu_gao",
    word: "对…要求很高",
    pinyin: "duì… yāo qiú hěn gāo",
    english: "to have high standards for… / to be very demanding about…",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "High Standards for Oneself",
        formula: "[Subject] + 对自己 + 的要求很高",
        chinese: "他[对]自己[的要求很高]。",
        pinyin: "Tā duì zì jǐ de yāo qiú hěn gāo.",
        english: "He has high standards for himself.",
      },
      {
        name: "Demanding of Others",
        formula: "[Subject] + 对 + [People] + 的要求很高",
        chinese: "老师[对]学生[的要求很高]。",
        pinyin: "Lǎo shī duì xué shēng de yāo qiú hěn gāo.",
        english: "The teacher is very demanding of students.",
      },
      {
        name: "High Standards for a Skill/Thing",
        formula: "[Subject] + 对 + [Thing] + 的要求很高",
        chinese: "我[对]发音[的要求很高]。",
        pinyin: "Wǒ duì fā yīn de yāo qiú hěn gāo.",
        english: "I have high standards for pronunciation.",
      },
    ],
  },
  {
    id: "haihao_buran",
    word: "还好…不然…",
    pinyin: "hái hǎo… bù rán…",
    english: "Luckily / fortunately… otherwise (something bad would have happened)…",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Lucky Action Avoided Trouble",
        formula: "还好 + [Lucky Action], 不然 + [Bad Outcome] + 了",
        chinese: "[还好]我订了闹钟，[不然]肯定睡过头了。",
        pinyin: "Hái hǎo wǒ dìng le nào zhōng, bù rán kěn dìng shuì guò tóu le.",
        english: "Luckily I set an alarm; otherwise I definitely would have overslept.",
      },
      {
        name: "Quick Reaction Saved the Day",
        formula: "还好 + [Lucky Factor], 不然就 + [Bad Outcome] + 了",
        chinese: "[还好]司机反应快，[不然]就出车祸了。",
        pinyin: "Hái hǎo sī jī fǎn yìng kuài, bù rán jiù chū chē huò le.",
        english: "Thank goodness the driver reacted quickly, or there would have been an accident.",
      },
      {
        name: "Good Thing You Didn't…",
        formula: "还好 + [Subject] + 没 + [Action], 不然就 + [Bad Outcome] + 了",
        chinese: "[还好]你没喝酒，[不然]就没法开车来接我了。",
        pinyin: "Hái hǎo nǐ méi hē jiǔ, bù rán jiù méi fǎ kāi chē lái jiē wǒ le.",
        english: "It's a good thing you didn't drink, otherwise you couldn't have driven to pick me up.",
      },
    ],
  },
  {
    id: "buneng_zhiwangzhe",
    word: "不能指望着…",
    pinyin: "bù néng zhǐ wàng zhe…",
    english: "you can't count on… / you shouldn't rely on… / you can't expect…",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Can't Count on Others",
        formula: "不能指望着 + [Someone] + [Action]",
        chinese: "[不能指望着]别人帮你。",
        pinyin: "Bù néng zhǐ wàng zhe bié ren bāng nǐ.",
        english: "You can't count on others to help you.",
      },
      {
        name: "Can't Rely Only On (加 只)",
        formula: "不能 + 只 + 指望着 + [One Thing]",
        chinese: "学中文[不能只指望着]上课。",
        pinyin: "Xué zhōng wén bù néng zhǐ zhǐ wàng zhe shàng kè.",
        english: "You can't rely only on going to class to learn Chinese.",
      },
      {
        name: "Can't Expect Instant Success",
        formula: "不能指望着 + [Unrealistic Expectation]",
        chinese: "[不能指望着]一次就成功。",
        pinyin: "Bù néng zhǐ wàng zhe yí cì jiù chéng gōng.",
        english: "You can't expect to succeed in one try.",
      },
    ],
  },
  {
    id: "yaoshi_jiuhaole",
    word: "要是…就好了",
    pinyin: "yào shì… jiù hǎo le",
    english: "If only… / I wish… (wishes, regrets, dreamy 'what if' moments)",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Wishing for a Skill",
        formula: "要是 + [Wished Ability] + 就好了",
        chinese: "[要是]我中文说得更流利[就好了]。",
        pinyin: "Yào shì wǒ zhōng wén shuō de gèng liú lì jiù hǎo le.",
        english: "If only I spoke Chinese more fluently.",
      },
      {
        name: "Wishing You Were Elsewhere",
        formula: "要是 + [Wished Situation] + 就好了",
        chinese: "[要是]我现在在北京[就好了]！",
        pinyin: "Yào shì wǒ xiàn zài zài běi jīng jiù hǎo le!",
        english: "I wish I were in Beijing right now!",
      },
      {
        name: "Wishing Away an Obligation",
        formula: "要是 + [不 + Unwanted Thing] + 就好了",
        chinese: "[要是]明天不上班[就好了]。",
        pinyin: "Yào shì míng tiān bù shàng bān jiù hǎo le.",
        english: "If only I didn't have work tomorrow.",
      },
    ],
  },
  {
    id: "zaozhidao_wojiu",
    word: "早知道…我就…了",
    pinyin: "zǎo zhī dào… wǒ jiù… le",
    english: "If I had known (earlier)…, I would have… (hindsight regret)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Regret About a Choice",
        formula: "早知道 + [Past Fact], 我就 + [Different Action] + 了",
        chinese: "[早知道]路上这么堵，[我就]坐地铁[了]。",
        pinyin: "Zǎo zhī dào lù shang zhè me dǔ, wǒ jiù zuò dì tiě le.",
        english: "If I had known the traffic would be this bad, I would have taken the subway.",
      },
      {
        name: "Regret About Not Doing More",
        formula: "早知道 + [Past Fact], 我就 + [多 + Action] + 了",
        chinese: "[早知道]它会涨价，[我就]多买几个[了]。",
        pinyin: "Zǎo zhī dào tā huì zhǎng jià, wǒ jiù duō mǎi jǐ gè le.",
        english: "If I had known the price would go up, I would have bought more.",
      },
      {
        name: "Regret About Overindulging",
        formula: "早知道 + [Bad Consequence], 我就 + [不 + Action] + 了",
        chinese: "[早知道]吃冰的会肚子痛，[我就]不贪嘴[了]。",
        pinyin: "Zǎo zhī dào chī bīng de huì dù zi tòng, wǒ jiù bù tān zuǐ le.",
        english: "If I had known eating cold food would give me a stomachache, I wouldn't have been so greedy.",
      },
    ],
  },
  {
    id: "zhidao_cai",
    word: "直到…才…",
    pinyin: "zhí dào… cái…",
    english: "not… until… / didn't… until… (something happened later than you'd expect)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Didn't Realize Until…",
        formula: "直到 + [Turning Point], 才 + [Realization]",
        chinese: "我[直到]学会了这个句型，[才]意识到它有多常用。",
        pinyin: "Wǒ zhí dào xué huì le zhè ge jù xíng, cái yì shí dào tā yǒu duō cháng yòng.",
        english: "I didn't realize how commonly used it was until I learned this sentence pattern.",
      },
      {
        name: "Didn't Happen Until a Time",
        formula: "直到 + [Time], 才 + [Action]",
        chinese: "他[直到]半夜十二点[才]回家。",
        pinyin: "Tā zhí dào bàn yè shí èr diǎn cái huí jiā.",
        english: "He didn't come home until midnight.",
      },
      {
        name: "Didn't Understand Until an Experience",
        formula: "直到 + [Life Experience], 才 + [Deeper Understanding]",
        chinese: "我[直到]自己当了父母，[才]真正理解他们的辛苦。",
        pinyin: "Wǒ zhí dào zì jǐ dāng le fù mǔ, cái zhēn zhèng lǐ jiě tā men de xīn kǔ.",
        english: "I didn't truly understand their hardship until I became a parent myself.",
      },
      {
        name: "Didn't Finish Until…",
        formula: "直到 + [Time], 才 + [Completion]",
        chinese: "这个项目吧，我们[直到]上周[才]全部完成。",
        pinyin: "Zhè ge xiàng mù ba, wǒ men zhí dào shàng zhōu cái quán bù wán chéng.",
        english: "We didn't fully complete this project until last week.",
      },
    ],
  },
  {
    id: "wo_hen_haoqi",
    word: "我很好奇…",
    pinyin: "wǒ hěn hào qí…",
    english: "I'm curious… (a softening starter before asking a question)",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Curious About How (Someone Does Something)",
        formula: "我很好奇，+ [Question with 怎么…的]",
        chinese: "[我很好奇]，你是怎么保持每天早起这个习惯的？",
        pinyin: "Wǒ hěn hào qí, nǐ shì zěn me bǎo chí měi tiān zǎo qǐ zhè ge xí guàn de?",
        english: "I'm curious, how do you keep up the habit of waking up early every day?",
      },
      {
        name: "Curious About What (Best Method)",
        formula: "我很好奇，对你来说，+ [Question]",
        chinese: "[我很好奇]，对你来说，记忆汉字最有效的方法是什么？",
        pinyin: "Wǒ hěn hào qí, duì nǐ lái shuō, jì yì hàn zì zuì yǒu xiào de fāng fǎ shì shén me?",
        english: "I'm curious, what's the most effective method for you to memorize Chinese characters?",
      },
    ],
  },
  {
    id: "ningyuan_ye",
    word: "宁愿…也…",
    pinyin: "nìng yuàn… yě…",
    english: "would rather… than… (strong preference between contrasting options)",
    partOfSpeech: "Conjunction Pattern",
    structures: [
      {
        name: "Dramatic Preference",
        formula: "宁愿 + [Option A], 也不 + [Option B]",
        chinese: "我[宁愿]饿死，[也不]吃这种垃圾食品。",
        pinyin: "Wǒ nìng yuàn è sǐ, yě bù chī zhè zhǒng lā jī shí pǐn.",
        english: "I would rather starve than eat this kind of junk food.",
      },
      {
        name: "Self-Sacrifice Over Bothering Others",
        formula: "宁愿 + [Hardship A], 也不想 + [Option B]",
        chinese: "她[宁愿]自己辛苦一点，[也不想]麻烦别人。",
        pinyin: "Tā nìng yuàn zì jǐ xīn kǔ yī diǎn, yě bù xiǎng má fan bié rén.",
        english: "She would rather work a bit harder herself than bother others.",
      },
      {
        name: "Choosing the Lesser Inconvenience",
        formula: "宁愿 + [Option A], 也不 + [Option B]",
        chinese: "我们[宁愿]走路，[也不]坐这么拥挤的公交车。",
        pinyin: "Wǒ men nìng yuàn zǒu lù, yě bù zuò zhè me yǒng jǐ de gōng jiāo chē.",
        english: "We would rather walk than take such a crowded bus.",
      },
      {
        name: "Variant: 宁可…也不…",
        formula: "宁可 + [Option A], 也不 + [Option B]",
        chinese: "我[宁可]加班，[也不]把工作带回家。",
        pinyin: "Wǒ nìng kě jiā bān, yě bù bǎ gōng zuò dài huí jiā.",
        english: "I'd rather work overtime than bring work home. (宁可 = same meaning as 宁愿)",
      },
    ],
  },
  {
    id: "bi_ni_xiangxiang_de",
    word: "比你想象得…",
    pinyin: "bǐ nǐ xiǎng xiàng de…",
    english: "more … than you think / than you imagined",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Easier Than You Think",
        formula: "[Topic] + 比你想象得 + [Adjective]",
        chinese: "这个问题[比你想象得]简单。",
        pinyin: "Zhè ge wèn tí bǐ nǐ xiǎng xiàng de jiǎn dān.",
        english: "This problem is easier than you think.",
      },
      {
        name: "More Interesting Than You Think",
        formula: "[Topic] + 比你想象得 + [Adjective]",
        chinese: "学中文[比你想象得]有意思。",
        pinyin: "Xué zhōng wén bǐ nǐ xiǎng xiàng de yǒu yì si.",
        english: "Learning Chinese is more interesting than you think.",
      },
      {
        name: "Further Than You Think",
        formula: "[Topic] + 比你想象得 + [Adjective]",
        chinese: "这个地方[比你想象得]远。",
        pinyin: "Zhè ge dì fang bǐ nǐ xiǎng xiàng de yuǎn.",
        english: "This place is further away than you think.",
      },
    ],
  },
  {
    id: "gen_ni_xiangxiang_yiyang",
    word: "跟你想象得一样…",
    pinyin: "gēn nǐ xiǎng xiàng de yí yàng…",
    english: "exactly how you imagined / just like you thought",
    partOfSpeech: "Sentence Frame",
    structures: [
      {
        name: "Just as Beautiful as Imagined",
        formula: "[Topic] + 跟我/你想象得一样 + [Adjective]",
        chinese: "这个城市[跟我想象得一样]漂亮。",
        pinyin: "Zhè ge chéng shì gēn wǒ xiǎng xiàng de yí yàng piào liang.",
        english: "This city is just as beautiful as I imagined.",
      },
      {
        name: "As Expensive as Imagined",
        formula: "[Topic] + 跟你想象得一样 + [Adjective]",
        chinese: "这家餐厅[跟你想象得一样]贵。",
        pinyin: "Zhè jiā cān tīng gēn nǐ xiǎng xiàng de yí yàng guì.",
        english: "This restaurant is as expensive as you imagined.",
      },
      {
        name: "As Difficult as Expected",
        formula: "[Topic] + 跟我想象得一样 + [Adjective]",
        chinese: "考试[跟我想象得一样]难。",
        pinyin: "Kǎo shì gēn wǒ xiǎng xiàng de yí yàng nán.",
        english: "The exam was just as difficult as I expected.",
      },
    ],
  },
  {
    id: "kaoshi",
    word: "考试",
    pinyin: "kǎo shì",
    english: "exam / to take a test",
    partOfSpeech: "Noun / Verb",
    structures: [
      {
        name: "Standard Usage",
        formula: "准备 / 参加 + 考试",
        chinese: "我明天要参加[考试]。",
        pinyin: "Wǒ míng tiān yào cān jiā kǎo shì.",
        english: "I have to take an exam tomorrow.",
      },
      {
        name: "Integration: Ask for Opinions",
        formula: "你觉得 + [考试] + 怎么样？",
        chinese: "你觉得今天的[考试]怎么样？",
        pinyin: "Nǐ jué de jīn tiān de kǎo shì zěn me yàng?",
        english: "What did you think of today's exam?",
      },
      {
        name: "Integration: Recalling Past Events",
        formula: "如果我没记错的话，+ [关于考试的细节]",
        chinese: "[如果我没记错的话]，[考试]是下个星期一。",
        pinyin: "Rú guǒ wǒ méi jì cuò de huà, kǎo shì shì xià gè xīng qī yī.",
        english: "If I remember correctly, the exam is next Monday.",
      },
      {
        name: "Integration: Conflicting Feelings",
        formula: "一方面 + 想[考试]，另一方面 + [顾虑]",
        chinese: "[一方面]我想快点考完[考试]，[另一方面]我又觉得还没准备好。",
        pinyin: "Yì fāng miàn wǒ xiǎng kuài diǎn kǎo wán kǎo shì, lìng yī fāng miàn wǒ yòu jué de hái méi zhǔn bèi hǎo.",
        english: "On one hand I want to get the exam over with quickly, but on the other hand I feel like I haven't prepared enough.",
      },
    ],
  },
  {
    id: "shuobuding",
    word: "说不定",
    pinyin: "shuō bu dìng",
    english: "maybe / perhaps (you never know — often hopeful)",
    partOfSpeech: "Adverb",
    structures: [
      {
        name: "Speculating about the Future",
        formula: "[Time] + 说不定 + [会 + Verb]",
        chinese: "明天[说不定]会下雨。",
        pinyin: "Míng tiān shuō bu dìng huì xià yǔ.",
        english: "Maybe it will rain tomorrow.",
      },
      {
        name: "Guessing a Current Situation",
        formula: "[Subject] + 说不定 + [已经 + Verb + 了]",
        chinese: "他[说不定]已经到了。",
        pinyin: "Tā shuō bu dìng yǐ jīng dào le.",
        english: "Maybe he's already arrived.",
      },
      {
        name: "Encouraging Someone",
        formula: "[Try it], 说不定 + [能 + Good Outcome]",
        chinese: "你试试，[说不定]能成功！",
        pinyin: "Nǐ shì shi, shuō bu dìng néng chéng gōng!",
        english: "Give it a try — maybe it'll work!",
      },
      {
        name: "Integration: Practical Choice (与其…不如…)",
        formula: "与其 + [A], 不如 + [B], 说不定 + [Good Outcome]",
        chinese: "[与其]在这儿干等，[不如]去找他，[说不定]能碰上。",
        pinyin: "Yǔ qí zài zhèr gān děng, bù rú qù zhǎo tā, shuō bu dìng néng pèng shàng.",
        english: "Rather than waiting around here, better to go find him — maybe you'll run into him.",
      },
      {
        name: "Integration: Reasoning (既然…就…)",
        formula: "既然 + [Fact], 就 + [Action], 说不定 + [Good Outcome]",
        chinese: "[既然]来都来了，[就]进去看看，[说不定]有惊喜。",
        pinyin: "Jì rán lái dōu lái le, jiù jìn qù kàn kàn, shuō bu dìng yǒu jīng xǐ.",
        english: "Since we're already here, let's go in and look — maybe there'll be a nice surprise.",
      },
    ],
  },
  {
    id: "huaiyi",
    word: "怀疑",
    pinyin: "huái yí",
    english: "to suspect / to doubt / to have a feeling that",
    partOfSpeech: "Verb",
    structures: [
      {
        name: "Doubting a Statement",
        formula: "[Subject] + 怀疑 + [Clause]",
        chinese: "我[怀疑]他说的是真的。",
        pinyin: "Wǒ huái yí tā shuō de shì zhēn de.",
        english: "I doubt that what he said is true.",
      },
      {
        name: "Suspecting a Situation",
        formula: "[Subject] + 怀疑 + [Clause + 了]",
        chinese: "我[怀疑]他已经知道了。",
        pinyin: "Wǒ huái yí tā yǐ jīng zhī dào le.",
        english: "I suspect that he already knows.",
      },
      {
        name: "Doubting Oneself",
        formula: "[Subject] + 开始怀疑 + [Object]",
        chinese: "她开始[怀疑]自己的决定。",
        pinyin: "Tā kāi shǐ huái yí zì jǐ de jué dìng.",
        english: "She began to doubt her own decision.",
      },
      {
        name: "Integration: Conflicting Feelings (一方面…另一方面…)",
        formula: "一方面相信，另一方面 + 怀疑",
        chinese: "[一方面]我相信他，[另一方面]我又有点[怀疑]。",
        pinyin: "Yì fāng miàn wǒ xiāng xìn tā, lìng yī fāng miàn wǒ yòu yǒu diǎn huái yí.",
        english: "On one hand I believe him, but on the other hand I'm a little suspicious.",
      },
      {
        name: "Integration: Trigger Reaction (一…就…)",
        formula: "一 + [Trigger] + 就 + 开始怀疑",
        chinese: "我[一]看到那条消息[就]开始[怀疑]。",
        pinyin: "Wǒ yī kàn dào nà tiáo xiāo xī jiù kāi shǐ huái yí.",
        english: "As soon as I saw that message, I started to get suspicious.",
      },
      {
        name: "Integration: Not Taking Seriously (当回事)",
        formula: "怀疑 + [someone] + 没把…当回事",
        chinese: "我[怀疑]他根本[没把]这件事[当回事]。",
        pinyin: "Wǒ huái yí tā gēn běn méi bǎ zhè jiàn shì dàng huí shì.",
        english: "I suspect he didn't take this matter seriously at all.",
      },
      {
        name: "Integration: Better to Act (与其…不如…)",
        formula: "与其 + 瞎怀疑, 不如 + [Action]",
        chinese: "[与其]在这儿瞎[怀疑]，[不如]直接问他。",
        pinyin: "Yǔ qí zài zhèr xiā huái yí, bù rú zhí jiē wèn tā.",
        english: "Rather than sitting here guessing, better to just ask him directly.",
      },
      {
        name: "Integration: Setup + Outcome (当时…结果…)",
        formula: "当时就怀疑 + [Problem], 结果 + [Confirmed]",
        chinese: "我[当时]就[怀疑]有问题，[结果]真的出事了。",
        pinyin: "Wǒ dāng shí jiù huái yí yǒu wèn tí, jié guǒ zhēn de chū shì le.",
        english: "At the time I suspected something was wrong — and sure enough, something went wrong.",
      },
      {
        name: "Integration: Reasoning (既然…就…)",
        formula: "既然 + 怀疑 + [someone], 就 + [Action]",
        chinese: "[既然]你[怀疑]他，[就]去查清楚。",
        pinyin: "Jì rán nǐ huái yí tā, jiù qù chá qīng chu.",
        english: "Since you suspect him, then go and find out for sure.",
      },
      {
        name: "Integration: Softening (只不过…而已)",
        formula: "只不过 + 有点怀疑 + 而已",
        chinese: "我[只不过]有点[怀疑][而已]，没别的意思。",
        pinyin: "Wǒ zhǐ bú guò yǒu diǎn huái yí ér yǐ, méi bié de yì si.",
        english: "I'm just a little suspicious, that's all — I don't mean anything by it.",
      },
      {
        name: "Integration: Either/Or (不是A就是B)",
        formula: "怀疑 + 不是 [A]，就是 [B]",
        chinese: "我[怀疑]他[不是]忘了，[就是]故意的。",
        pinyin: "Wǒ huái yí tā bú shì wàng le, jiù shì gù yì de.",
        english: "I suspect he either forgot or did it on purpose.",
      },
    ],
  },
  {
    id: "youtiaoli",
    word: "有条理",
    pinyin: "yǒu tiáo lǐ",
    english: "organized / methodical / systematic",
    partOfSpeech: "Adjective",
    structures: [
      {
        name: "Describing a Person",
        formula: "[Subject] + 是一个 + 有条理 + 的人",
        chinese: "她是一个非常[有条理]的人。",
        pinyin: "Tā shì yí gè fēi cháng yǒu tiáo lǐ de rén.",
        english: "She is a very well-organized person.",
      },
      {
        name: "Doing Something in an Organized Way",
        formula: "有条理 + 地 + [Verb]  (adverbial use)",
        chinese: "想提高效率，你得学会[有条理]地工作。",
        pinyin: "Xiǎng tí gāo xiào lǜ, nǐ děi xué huì yǒu tiáo lǐ de gōng zuò.",
        english: "To improve efficiency, you need to learn to work in an organized way.",
      },
      {
        name: "Integration: Conflicting Feelings (一方面…另一方面…)",
        formula: "一方面 + 有条理，另一方面 + [Downside]",
        chinese: "他[一方面]做事很[有条理]，[另一方面]又有点死板。",
        pinyin: "Tā yì fāng miàn zuò shì hěn yǒu tiáo lǐ, lìng yī fāng miàn yòu yǒu diǎn sǐ bǎn.",
        english: "On one hand he's very organized, on the other hand he's a bit rigid.",
      },
      {
        name: "Integration: Explaining a Reason (之所以…是因为…)",
        formula: "之所以 + [Result], 是因为 + 有条理",
        chinese: "我[之所以]效率高，[是因为]我做事很[有条理]。",
        pinyin: "Wǒ zhī suǒ yǐ xiào lǜ gāo, shì yīn wèi wǒ zuò shì hěn yǒu tiáo lǐ.",
        english: "The reason I'm efficient is because I work in an organized way.",
      },
      {
        name: "Integration: Reminding Yourself (时刻提醒自己)",
        formula: "时刻提醒自己 + 要 + 有条理",
        chinese: "我[时刻提醒自己]做事要[有条理]。",
        pinyin: "Wǒ shí kè tí xǐng zì jǐ zuò shì yào yǒu tiáo lǐ.",
        english: "I constantly remind myself to be organized in what I do.",
      },
      {
        name: "Integration: Better to Act (与其…不如…)",
        formula: "与其 + [Chaos], 不如 + 有条理地 + [Action]",
        chinese: "[与其]乱忙一通，[不如][有条理]地一步步来。",
        pinyin: "Yǔ qí luàn máng yì tōng, bù rú yǒu tiáo lǐ de yí bù bù lái.",
        english: "Rather than rushing around in a mess, better to go step by step in an organized way.",
      },
      {
        name: "Integration: Develop a Habit (让我养成了…的习惯)",
        formula: "[Cause] + 让我养成了 + 有条理做事 + 的习惯",
        chinese: "这份工作[让我养成了][有条理]做事[的习惯]。",
        pinyin: "Zhè fèn gōng zuò ràng wǒ yǎng chéng le yǒu tiáo lǐ zuò shì de xí guàn.",
        english: "This job got me into the habit of working in an organized way.",
      },
      {
        name: "Integration: Downplaying (只不过…而已)",
        formula: "只不过 + 比较有条理 + 而已",
        chinese: "我[只不过]做事比较[有条理][而已]，没什么特别的。",
        pinyin: "Wǒ zhǐ bú guò zuò shì bǐ jiào yǒu tiáo lǐ ér yǐ, méi shén me tè bié de.",
        english: "I'm just fairly organized in how I work, that's all — nothing special.",
      },
      {
        name: "Integration: Easier Said Than Done (说起来容易，做起来难)",
        formula: "有条理 + ，说起来容易，做起来难",
        chinese: "做事[有条理]，[说起来容易，做起来难]。",
        pinyin: "Zuò shì yǒu tiáo lǐ, shuō qǐ lái róng yì, zuò qǐ lái nán.",
        english: "Being organized is easier said than done.",
      },
      {
        name: "Integration: Depends On (A取决于B)",
        formula: "[Result] + 取决于 + 是否有条理",
        chinese: "工作效率[取决于]你做事是否[有条理]。",
        pinyin: "Gōng zuò xiào lǜ qǔ jué yú nǐ zuò shì shì fǒu yǒu tiáo lǐ.",
        english: "Work efficiency depends on whether you work in an organized way.",
      },
    ],
  },
  {
    id: "yitian_daowan",
    word: "一天到晚",
    pinyin: "yì tiān dào wǎn",
    english: "all day long (usually with an annoyed / 'too much, again?!' tone)",
    partOfSpeech: "Adverb",
    structures: [
      {
        name: "Complaining About a Habit",
        formula: "[Subject] + 一天到晚 + [Verb]",
        chinese: "你[一天到晚]玩手机。",
        pinyin: "Nǐ yì tiān dào wǎn wán shǒu jī.",
        english: "You're on your phone all day long.",
      },
      {
        name: "Someone Always Doing Something",
        formula: "[Subject] + 一天到晚 + [Verb]",
        chinese: "他[一天到晚]抱怨。",
        pinyin: "Tā yì tiān dào wǎn bào yuàn.",
        english: "He complains all day long.",
      },
      {
        name: "Endless Repetition",
        formula: "[Subject] + 一天到晚 + [Verb + Object]",
        chinese: "孩子[一天到晚]问问题。",
        pinyin: "Hái zi yì tiān dào wǎn wèn wèn tí.",
        english: "The kid asks questions all day long.",
      },
      {
        name: "Integration: Better to Act (与其…不如…)",
        formula: "与其 + 一天到晚 + [Complaint], 不如 + [Action]",
        chinese: "[与其][一天到晚]抱怨，[不如]想办法解决。",
        pinyin: "Yǔ qí yì tiān dào wǎn bào yuàn, bù rú xiǎng bàn fǎ jiě jué.",
        english: "Rather than complaining all day long, better to find a way to solve it.",
      },
      {
        name: "Integration: Either/Or (不是A就是B)",
        formula: "一天到晚 + 不是 [A]，就是 [B]",
        chinese: "他[一天到晚][不是]打游戏，[就是]睡觉。",
        pinyin: "Tā yì tiān dào wǎn bú shì dǎ yóu xì, jiù shì shuì jiào.",
        english: "All day long he's either gaming or sleeping.",
      },
      {
        name: "Integration: Explaining a Reason (之所以…是因为…)",
        formula: "之所以 + [Bad Result], 是因为 + 一天到晚 + [Behavior]",
        chinese: "他[之所以]成绩差，[是因为][一天到晚]打游戏。",
        pinyin: "Tā zhī suǒ yǐ chéng jì chà, shì yīn wèi yì tiān dào wǎn dǎ yóu xì.",
        english: "The reason his grades are bad is that he plays games all day long.",
      },
      {
        name: "Integration: Plan vs Reality (本来…结果…)",
        formula: "本来 + [Good Plan], 结果 + 一天到晚 + [Distraction]",
        chinese: "我[本来]想好好学习，[结果][一天到晚]刷手机。",
        pinyin: "Wǒ běn lái xiǎng hǎo hǎo xué xí, jié guǒ yì tiān dào wǎn shuā shǒu jī.",
        english: "I originally meant to study hard, but ended up on my phone all day.",
      },
      {
        name: "Integration: Bad Habit (让我养成了…的习惯)",
        formula: "[Cause] + 让我养成了 + 一天到晚 + [Behavior] + 的坏习惯",
        chinese: "手机[让我养成了][一天到晚]刷视频的坏[习惯]。",
        pinyin: "Shǒu jī ràng wǒ yǎng chéng le yì tiān dào wǎn shuā shì pín de huài xí guàn.",
        english: "My phone got me into the bad habit of scrolling videos all day long.",
      },
      {
        name: "Integration: Conflicting Feelings (一方面…另一方面…)",
        formula: "一方面 + 一天到晚 + [Talk], 另一方面 + [Contradiction]",
        chinese: "他[一方面][一天到晚]说要减肥，[另一方面]又管不住嘴。",
        pinyin: "Tā yì fāng miàn yì tiān dào wǎn shuō yào jiǎn féi, lìng yī fāng miàn yòu guǎn bú zhù zuǐ.",
        english: "On one hand he goes on all day about losing weight, on the other hand he can't control his eating.",
      },
    ],
  },
];

// Helper to render the Chinese sentence with the target word highlighted
function HighlightedSentence({ text }: { text: string }) {
  // Split by brackets, e.g., "我是九点[才]吃晚饭的" -> ["我是九点", "才", "吃晚饭的"]
  const parts = text.split(/\[(.*?)\]/g);
  return (
    <Text size="body" weight="normal" style={{ fontSize: 18, lineHeight: 1.6 }}>
      {parts.map((part, index) => {
        // Even indices are normal text, odd indices are the highlighted word
        if (index % 2 === 1) {
          return (
            <Text key={index} as="span" weight="bold" tone="primary" style={{ fontSize: 18, color: "var(--color-primary-accent)" }}>
              {part}
            </Text>
          );
        }
        return (
          <Text key={index} as="span" tone="primary" style={{ fontSize: 18 }}>
            {part}
          </Text>
        );
      })}
    </Text>
  );
}

// Renders a single sentence structure (formula + example).
function StructureBlock({ struct }: { struct: Structure }) {
  return (
    <Card variant="borderless" style={{ background: "var(--color-surface-raised)", padding: 16, borderRadius: 8 }}>
      <Stack gap={12}>
        <Row justify="space-between" align="center" gap={8}>
          <Text weight="semibold" size="small" tone="secondary">{struct.name}</Text>
          <Pill size="sm" tone="neutral">{struct.formula}</Pill>
        </Row>

        <Stack gap={4}>
          <HighlightedSentence text={struct.chinese} />
          <Text tone="secondary" size="small" italic>{struct.pinyin}</Text>
          <Text tone="secondary" size="small">{struct.english}</Text>
        </Stack>
      </Stack>
    </Card>
  );
}

// A self-contained flashcard. Core usage is always visible; chunk
// integrations are collapsed behind a toggle so cards stay compact
// even when the chunk library grows large.
function FlashcardCard({ card, onDelete }: { card: Flashcard; onDelete: () => void }) {
  const [showIntegrations, setShowIntegrations] = useState(false);

  const baseStructures = card.structures.filter((s) => !s.name.startsWith("Integration"));
  const integrationStructures = card.structures.filter((s) => s.name.startsWith("Integration"));
  const count = integrationStructures.length;

  return (
    <Card size="lg">
      <CardHeader trailing={<Pill tone="info" active>{card.partOfSpeech}</Pill>} style={{ fontSize: 18 }}>
        {card.word}
        <Text as="span" tone="quaternary" style={{ fontSize: 10 }}> · {card.pinyin}</Text>
      </CardHeader>
      <CardBody>
        <Stack gap={20}>
          <Row align="center" gap={12}>
            <Text tone="secondary">Meaning:</Text>
            <Text weight="semibold">{card.english}</Text>
            <Spacer />
            <IconButton title="Delete word" variant="circle" onClick={onDelete}>✕</IconButton>
          </Row>

          <Stack gap={12}>
            <Text tone="secondary" weight="semibold">Sentence Structures</Text>
            {baseStructures.map((struct, i) => (
              <StructureBlock key={i} struct={struct} />
            ))}
          </Stack>

          {count > 0 && (
            <Stack gap={12}>
              <Row>
                <Pill
                  active={showIntegrations}
                  onClick={() => setShowIntegrations((v) => !v)}
                >
                  {showIntegrations ? "▾ Hide" : "▸ Show"} {count} chunk combination{count === 1 ? "" : "s"}
                </Pill>
              </Row>
              {showIntegrations &&
                integrationStructures.map((struct, i) => (
                  <StructureBlock key={i} struct={struct} />
                ))}
            </Stack>
          )}
        </Stack>
      </CardBody>
    </Card>
  );
}

export default function ChunkingChineseApp() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [activeTab, setActiveTab] = useState<"chunk" | "vocabulary">("chunk");

  const filteredCards = cards.filter((card) => {
    // Define what constitutes a "Chunk" vs "Vocabulary" based on our current dataset
    const isChunk = ["Phrase", "Sentence Frame", "Conjunction Pattern"].includes(card.partOfSpeech);
    const matchesTab = activeTab === "chunk" ? isChunk : !isChunk;
    
    if (!matchesTab) return false;

    return (
      card.word.includes(searchQuery) ||
      card.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.english.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 800, margin: "0 auto" }}>
      <Stack gap={8}>
        <H1>Chunking Chinese Builder</H1>
        <Text tone="secondary">
          Learn vocabulary through structural chunks and sentence frames.
        </Text>
      </Stack>

      <Callout tone="info" title="How it works">
        When you encounter a new word, ask the AI to add it to this canvas! The AI will automatically generate the structural formulas, pinyin, and example sentences to lock it into your memory.
      </Callout>

      <Row align="center">
        <TextInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by Hanzi, pinyin, or English..."
          style={{ width: 300 }}
        />
        <Spacer />
        <Text tone="tertiary" size="small">{filteredCards.length} {activeTab === "chunk" ? "chunks" : "words"} found</Text>
      </Row>

      <Row gap={12}>
        <Pill 
          active={activeTab === "chunk"} 
          onClick={() => setActiveTab("chunk")}
        >
          🧩 Sentence Chunks
        </Pill>
        <Pill 
          active={activeTab === "vocabulary"} 
          onClick={() => setActiveTab("vocabulary")}
        >
          📚 Vocabulary Words
        </Pill>
      </Row>

      <Divider />

      <Grid columns={1} gap={24}>
        {filteredCards.map((card) => (
          <FlashcardCard
            key={card.id}
            card={card}
            onDelete={() => setCards((prev) => prev.filter((c) => c.id !== card.id))}
          />
        ))}
        {filteredCards.length === 0 && (
          <Callout tone="neutral">No words found matching your search.</Callout>
        )}
      </Grid>
    </Stack>
  );
}
