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
