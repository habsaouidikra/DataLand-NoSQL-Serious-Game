import LandingPage from "./LandingPage";
import puzzleImage from "./assets/dataland-landing-hero.png";
import React, { useEffect, useMemo, useState } from 'react';
import { finalBoss, introScenes, levels, LOCK_HOURS, MAX_FAILS_BEFORE_LOCK, PASS_SCORE } from './data/levels.js';

const SAVE_KEY = 'dataquest-dataland-2d-save-v2';
const CHALLENGE_POINTS = 25;


const LESSONS = {
  redis: {
    title: 'Key-Value NoSQL Summary',
    intro: 'Key-value databases store data as a key and a value. They are excellent for fast access, sessions, counters, temporary tokens, and cache layers.',
    table: [
      ['Core idea', 'Every value is found using a unique key.'],
      ['Best use', 'Fast cache, session storage, temporary values, rate limits.'],
      ['Important concept', 'TTL lets keys expire automatically.'],
      ['Commands to know', 'SET, GET, DEL, EXPIRE, HGET.']
    ]
  },
  mongodb: {
    title: 'Document NoSQL Summary',
    intro: 'Document databases store JSON-like documents inside collections. They are flexible and useful when data has nested fields or changes over time.',
    table: [
      ['Core idea', 'Data is stored as documents with fields and values.'],
      ['Best use', 'Profiles, products, orders, content, flexible records.'],
      ['Modeling choice', 'Embed when data is read together; reference when it grows separately.'],
      ['Operators to know', '$gte, $in, $set, find, updateOne.']
    ]
  },
  cassandra: {
    title: 'Wide-Column NoSQL Summary',
    intro: 'Wide-column databases are designed for huge distributed data. Cassandra is query-first: tables are modeled around the queries you need.',
    table: [
      ['Core idea', 'Rows are distributed using a partition key.'],
      ['Best use', 'Large-scale writes, logs, time-series, high availability.'],
      ['Important concept', 'Partition keys distribute data; clustering columns order data inside a partition.'],
      ['Rule to know', 'Design tables for access patterns, not joins.']
    ]
  },
  neo4j: {
    title: 'Graph NoSQL Summary',
    intro: 'Graph databases store entities as nodes and connections as relationships. They are powerful when the relationship path matters.',
    table: [
      ['Core idea', 'Nodes are entities; relationships connect them.'],
      ['Best use', 'Recommendations, social networks, fraud links, routes.'],
      ['Query style', 'Cypher uses patterns such as MATCH (a)-[:TYPE]->(b).'],
      ['Important concept', 'Relationships can have types and properties.']
    ]
  },
  boss: {
    title: 'Final Mixed NoSQL Summary',
    intro: 'The final core tests whether you can choose the right NoSQL family based on the data shape and access pattern.',
    table: [
      ['Key-Value', 'Fast lookup using a key.'],
      ['Document', 'Flexible JSON-like records.'],
      ['Wide-Column', 'Huge distributed data with query-first design.'],
      ['Graph', 'Connected entities and relationship traversal.']
    ]
  }
};

const QUESTION_BANK = {
  redis: {
    mcqSet: [
      {
        question: 'What is a key-value database best at?',
        options: ['Fast lookup by key', 'Complex graph traversal', 'SQL joins only', 'Image editing'],
        answer: 0
      },
      {
        question: 'What does TTL mean in Redis?',
        options: ['Time To Live', 'Table Transfer Link', 'Total Type List', 'Temporary Table Lock'],
        answer: 0
      },
      {
        question: 'Which Redis structure stores fields inside one key?',
        options: ['Hash', 'Graph edge', 'Column family only', 'HTML page'],
        answer: 0
      }
    ],
    code: [
      {
        id: 'redis-code-a', type: 'code', label: 'Code Completion', story: 'Complete a temporary session command.',
        question: 'Store a session for one hour.', before: 'SET session:42 "active" ',
        blanks: [{ id: 'ex', answer: 'EX', placeholder: 'expiration option' }, { id: 'seconds', answer: '3600', placeholder: 'seconds' }], after: '',
        hint: 'Use EX followed by seconds.', explanation: 'EX 3600 makes the key expire after one hour.'
      },
      {
        id: 'redis-code-b', type: 'code', label: 'Code Completion', story: 'Read a cached profile value.',
        question: 'Complete the command that reads key user:7.', before: '',
        blanks: [{ id: 'cmd', answer: 'GET', placeholder: 'command' }, { id: 'key', answer: 'user:7', placeholder: 'key' }], after: '',
        hint: 'Redis reads a string value using GET.', explanation: 'GET user:7 reads the value stored under the key.'
      },
      {
        id: 'redis-code-c', type: 'code', label: 'Code Completion', story: 'Read one field from a user hash.',
        question: 'Complete the command that reads the name field from hash user:42.', before: '',
        blanks: [{ id: 'cmd', answer: 'HGET', placeholder: 'command' }, { id: 'key', answer: 'user:42', placeholder: 'hash key' }, { id: 'field', answer: 'name', placeholder: 'field' }], after: '',
        hint: 'Hash fields are read with HGET.', explanation: 'HGET user:42 name reads one field from a Redis hash.'
      }
    ],
    debug: [
      {
        id: 'redis-debug-a', type: 'debug', label: 'Fix the Error', story: 'A hash command was corrupted.', question: 'Read field name from hash user:42.', brokenCode: 'GET user:42 name',
        options: ['HGET user:42 name', 'GET name FROM user:42', 'MATCH (u)-[:name]->(v)', 'SELECT name FROM user:42'], answer: 0,
        explanation: 'GET reads a full string key. HGET reads a field from a hash.'
      },
      {
        id: 'redis-debug-b', type: 'debug', label: 'Fix the Error', story: 'The expiration command is wrong.', question: 'Set session:9 to expire in 600 seconds.', brokenCode: 'TTL session:9 600',
        options: ['EXPIRE session:9 600', 'SETTTL 600 session:9', 'DELETE session:9 AFTER 600', 'MATCH session:9 TTL 600'], answer: 0,
        explanation: 'EXPIRE key seconds sets an expiration timer.'
      }
    ]
  },
  mongodb: {
    mcqSet: [
      { question: 'MongoDB stores data mainly as:', options: ['Documents in collections', 'Only graph nodes', 'Only key strings', 'Spreadsheet formulas'], answer: 0 },
      { question: 'Embedding is usually good when data is:', options: ['Read together and bounded', 'Never related', 'Always larger than memory', 'Only connected by graph paths'], answer: 0 },
      { question: 'Which operator means greater than or equal?', options: ['$gte', '$join', '$edge', '$ttl'], answer: 0 }
    ],
    code: [
      { id: 'mongo-code-a', type: 'code', label: 'Code Completion', story: 'Complete a filter.', question: 'Find paid orders with total >= 100.', before: 'db.orders.find({ status: "paid", total: { ', blanks: [{ id: 'op', answer: '$gte', placeholder: 'operator' }, { id: 'value', answer: '100', placeholder: 'value' }], after: ' } })', hint: 'MongoDB comparison operators start with $.', explanation: '$gte means greater than or equal.' },
      { id: 'mongo-code-b', type: 'code', label: 'Code Completion', story: 'Complete an update.', question: 'Set user status to active.', before: 'db.users.updateOne({ _id: 7 }, { ', blanks: [{ id: 'op', answer: '$set', placeholder: 'update operator' }, { id: 'field', answer: 'status', placeholder: 'field' }, { id: 'value', answer: 'active', placeholder: 'value' }], after: ' })', hint: 'Use $set to change a field.', explanation: '$set updates selected fields without replacing the whole document.' },
      { id: 'mongo-code-c', type: 'code', label: 'Code Completion', story: 'Complete an array filter.', question: 'Find products whose category is in two values.', before: 'db.products.find({ category: { ', blanks: [{ id: 'op', answer: '$in', placeholder: 'operator' }, { id: 'arr', answer: '["book","tech"]', placeholder: 'array' }], after: ' } })', hint: 'Use $in with an array.', explanation: '$in matches any value from the provided array.' }
    ],
    debug: [
      { id: 'mongo-debug-a', type: 'debug', label: 'Fix the Error', story: 'The dollar sign vanished.', question: 'Fix the age filter.', brokenCode: 'db.users.find({ age: { gte: 18 } })', options: ['db.users.find({ age: { $gte: 18 } })', 'db.users.find({ age: >= 18 })', 'db.users.find(age $gte 18)', 'SELECT * FROM users'], answer: 0, explanation: 'MongoDB operators use $.' },
      { id: 'mongo-debug-b', type: 'debug', label: 'Fix the Error', story: 'The update replaces too much.', question: 'Change only the city field.', brokenCode: 'db.users.updateOne({name:"Nova"}, {city:"Rabat"})', options: ['db.users.updateOne({name:"Nova"}, {$set:{city:"Rabat"}})', 'db.users.updateOne({$set:name:"Nova"})', 'UPDATE users SET city', 'MATCH (u) SET u.city'], answer: 0, explanation: 'Use $set to update a field without replacing the document.' }
    ]
  },
  cassandra: {
    mcqSet: [
      { question: 'Cassandra is strongest for:', options: ['Large distributed write-heavy data', 'Small single-player drawings', 'Only graph paths', 'HTML styling'], answer: 0 },
      { question: 'The partition key decides:', options: ['Where data is distributed', 'Button color', 'Browser size', 'Only document nesting'], answer: 0 },
      { question: 'Cassandra modeling is mostly:', options: ['Query-first', 'Join-first', 'Random-first', 'Image-first'], answer: 0 }
    ],
    code: [
      { id: 'cass-code-a', type: 'code', label: 'Code Completion', story: 'Build a user events key.', question: 'Group by user and order by creation time.', before: 'PRIMARY KEY ((', blanks: [{ id: 'partition', answer: 'user_id', placeholder: 'partition key', suffix: '), ' }, { id: 'cluster', answer: 'created_at', placeholder: 'clustering column' }], after: ')', hint: 'Use ((partition), clustering).', explanation: 'user_id distributes rows; created_at orders rows inside each partition.' },
      { id: 'cass-code-b', type: 'code', label: 'Code Completion', story: 'Create a query-first table name.', question: 'Complete a table name for orders queried by customer.', before: 'CREATE TABLE ', blanks: [{ id: 'name', answer: 'orders_by_customer', placeholder: 'table name' }], after: ' (...)', hint: 'Cassandra table names often reflect the query.', explanation: 'Query-first modeling often creates tables like orders_by_customer.' },
      { id: 'cass-code-c', type: 'code', label: 'Code Completion', story: 'Select by partition key.', question: 'Complete a safe Cassandra WHERE clause.', before: "SELECT * FROM events_by_user WHERE ", blanks: [{ id: 'key', answer: 'user_id', placeholder: 'partition key' }, { id: 'value', answer: "'u7'", placeholder: 'value' }], after: ';', hint: 'Query by partition key.', explanation: 'Querying by partition key is aligned with Cassandra design.' }
    ],
    debug: [
      { id: 'cass-debug-a', type: 'debug', label: 'Fix the Error', story: 'A query ignores the partition key.', question: 'Choose the safer Cassandra query.', brokenCode: "SELECT * FROM events WHERE status = 'DONE';", options: ["SELECT * FROM events_by_user WHERE user_id = 'u7';", 'JOIN events WITH users;', 'MATCH (e)-[:STATUS]->(s)', 'SELECT * FROM all_events_scan'], answer: 0, explanation: 'Cassandra queries should match the partition-key access pattern.' },
      { id: 'cass-debug-b', type: 'debug', label: 'Fix the Error', story: 'A primary key is poorly formed.', question: 'Choose the primary key that partitions by device and orders by time.', brokenCode: 'PRIMARY KEY (device_id, created_at) -- unclear partitioning', options: ['PRIMARY KEY ((device_id), created_at)', 'PRIMARY KEY ((created_at), device_id)', 'PRIMARY KEY (JOIN device_id)', 'MATCH (device)-[:TIME]->(event)'], answer: 0, explanation: 'Double parentheses mark the partition key.' }
    ]
  },
  neo4j: {
    mcqSet: [
      { question: 'Graph databases are best when you need:', options: ['Relationship traversal', 'Only temporary cache', 'No connections', 'CSS animations only'], answer: 0 },
      { question: 'In Neo4j, a node usually represents:', options: ['An entity', 'A CSS class', 'A TTL timer', 'A Cassandra partition only'], answer: 0 },
      { question: 'Cypher patterns look like:', options: ['(a)-[:REL]->(b)', 'SET key value', 'SELECT * JOIN', 'PRIMARY KEY ((x), y)'], answer: 0 }
    ],
    code: [
      { id: 'neo-code-a', type: 'code', label: 'Code Completion', story: 'Connect users to products.', question: 'Return products bought by users.', before: 'MATCH (u:User)-[:', blanks: [{ id: 'rel', answer: 'BOUGHT', placeholder: 'relationship', suffix: ']->(p:Product) RETURN ' }, { id: 'return', answer: 'p.name', placeholder: 'return value' }], after: '', hint: 'Use a relationship type and return product name.', explanation: 'Cypher follows BOUGHT relationships to Product nodes.' },
      { id: 'neo-code-b', type: 'code', label: 'Code Completion', story: 'Find friends of a user.', question: 'Complete the Cypher pattern.', before: 'MATCH (u:User)-[:', blanks: [{ id: 'rel', answer: 'FRIEND_OF', placeholder: 'relationship', suffix: ']->(f:User) RETURN ' }, { id: 'return', answer: 'f.name', placeholder: 'return value' }], after: '', hint: 'Return the friend name.', explanation: 'Graph traversal is natural in Cypher patterns.' },
      { id: 'neo-code-c', type: 'code', label: 'Code Completion', story: 'Find directed movies.', question: 'Complete the relation from Director to Movie.', before: 'MATCH (d:Director)-[:', blanks: [{ id: 'rel', answer: 'DIRECTED', placeholder: 'relationship', suffix: ']->(m:Movie) RETURN ' }, { id: 'return', answer: 'm.title', placeholder: 'return value' }], after: '', hint: 'Use DIRECTED.', explanation: 'Relationships are first-class in graph databases.' }
    ],
    debug: [
      { id: 'neo-debug-a', type: 'debug', label: 'Fix the Error', story: 'A relationship is missing.', question: 'Find movies directed by Lina.', brokenCode: "MATCH (d:Director)(m:Movie) WHERE d.name = 'Lina' RETURN m", options: ["MATCH (d:Director)-[:DIRECTED]->(m:Movie) WHERE d.name = 'Lina' RETURN m", 'SELECT * FROM movies JOIN directors', 'GET Director -> Movie', 'HGET director Lina'], answer: 0, explanation: 'Cypher uses relationship patterns between nodes.' },
      { id: 'neo-debug-b', type: 'debug', label: 'Fix the Error', story: 'The graph pattern is written like SQL.', question: 'Choose the Cypher query.', brokenCode: 'SELECT friends FROM users WHERE name = Nova', options: ["MATCH (u:User {name:'Nova'})-[:FRIEND_OF]->(f:User) RETURN f", 'GET Nova FRIEND_OF', 'PRIMARY KEY ((Nova), friend)', 'SET Nova EX 3600'], answer: 0, explanation: 'Cypher expresses paths with node and relationship patterns.' }
    ]
  },
  boss: {
    mcqSet: [
      { question: 'A recommendation system needs relationship paths. Best model?', options: ['Graph', 'Key-value only', 'Single CSS file', 'Flat counter'], answer: 0 },
      { question: 'A fast session cache fits best with:', options: ['Key-Value', 'Graph only', 'Wide-column only', 'Document images'], answer: 0 },
      { question: 'Massive time-series writes usually fit:', options: ['Wide-Column', 'Only localStorage', 'DOM nodes', 'Single graph label'], answer: 0 }
    ],
    code: [
      { id: 'boss-code-a', type: 'code', label: 'Code Completion', story: 'Choose a model by use case.', question: 'Complete: relationship traversal is a ____ strength.', before: 'relationship traversal => ', blanks: [{ id: 'model', answer: 'graph', placeholder: 'model' }], after: ' database', hint: 'Think Neo4j.', explanation: 'Graph databases are designed for connected data.' },
      { id: 'boss-code-b', type: 'code', label: 'Code Completion', story: 'Choose the right Redis feature.', question: 'Complete: temporary cache values often use ____.', before: 'Redis temporary value => ', blanks: [{ id: 'ttl', answer: 'TTL', placeholder: 'feature' }], after: '', hint: 'Time To Live.', explanation: 'TTL removes temporary keys automatically.' }
    ],
    debug: [
      { id: 'boss-debug-a', type: 'debug', label: 'Fix the Error', story: 'NullLord mixed all models.', question: 'Which choice best matches product catalog documents?', brokenCode: 'Use graph traversal for every product field', options: ['Use a document model for flexible product records', 'Use only a TTL counter', 'Use only relationship paths', 'Use no database'], answer: 0, explanation: 'Document databases are good for flexible product records.' },
      { id: 'boss-debug-b', type: 'debug', label: 'Fix the Error', story: 'The wrong database is chosen.', question: 'Which model fits friend-of-friend discovery?', brokenCode: 'Use a key-value cache as the only model', options: ['Use a graph database', 'Use only SET user value', 'Use only CSS grid', 'Use only a Cassandra partition key'], answer: 0, explanation: 'Friend-of-friend traversal is a graph problem.' }
    ]
  }
};

function shuffle(items) {
  const array = [...items];

  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

function shuffleQuestionOptions(question) {
  if (!question?.options || typeof question.answer !== "number") {
    return question;
  }

  const shuffledOptions = shuffle(
    question.options.map((option, originalIndex) => ({
      option,
      originalIndex,
    }))
  );

  return {
    ...question,
    options: shuffledOptions.map((item) => item.option),
    answer: shuffledOptions.findIndex(
      (item) => item.originalIndex === question.answer
    ),
  };
}

function pickOne(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function buildChallengeSession(level) {
  const bank = QUESTION_BANK[level.id];

  if (!bank) {
    return level.challenges.map((challenge) => {
      if (challenge.type === "mcq" || challenge.type === "debug") {
        return shuffleQuestionOptions(challenge);
      }

      return challenge;
    });
  }

  const originalDrag = level.challenges.find((item) => item.type === "drag");

  return [
    {
      id: `${level.id}-mcq-set-${Date.now()}`,
      type: "mcqSet",
      label: "Choose the Right Answer",
      story: "Answer three quick checks to activate the town gate.",
      question: "Choose the correct answer for each NoSQL checkpoint.",
      questions: shuffle(bank.mcqSet).map(shuffleQuestionOptions),
      explanation: "These questions check the core concept before the interactive trials.",
    },
    originalDrag,
    pickOne(bank.code),
    shuffleQuestionOptions(pickOne(bank.debug)),
  ].filter(Boolean);
}

function createDefaultSave() {
  return {
    sceneSeen: false,
    howToSeen: false,
    endingSeen: false,
    levels: Object.fromEntries(
      [...levels, finalBoss].map((level) => [
        level.id,
        {
          completed: false,
          bestScore: 0,
          stars: 0,
          failStreak: 0,
          lockUntil: 0,
          attempts: 0,
          lastScore: 0
        }
      ])
    )
  };
}

function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw);
    const base = createDefaultSave();
    return {
      ...base,
      ...parsed,
      levels: {
        ...base.levels,
        ...(parsed.levels || {})
      }
    };
  } catch {
    return createDefaultSave();
  }
}

function normalize(value) {
  return String(value || '')
    .trim()
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function getStars(score) {
  if (score >= 85) return 3;
  if (score >= 70) return 2;
  if (score >= PASS_SCORE) return 1;
  return 0;
}

function formatRemaining(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, '0')}m`;
  if (minutes > 0) return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
  return `${seconds}s`;
}

function useBackgroundMusic(enabled) {
  const engineRef = React.useRef({ ctx: null, gain: null, timer: null, unlocked: false });

  useEffect(() => {
    function ensureEngine() {
      if (engineRef.current.ctx) return engineRef.current;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return engineRef.current;
      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.value = 0.15;
      gain.connect(ctx.destination);
      engineRef.current = { ctx, gain, timer: null, unlocked: false };
      return engineRef.current;
    }

    function playNote(freq, duration = 0.55, type = 'sine', volume = 0.18, offset = 0) {
      const engine = ensureEngine();
      if (!engine.ctx) return;
      const { ctx, gain } = engine;
      const osc = ctx.createOscillator();
      const node = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      node.gain.value = 0;
      osc.connect(node);
      node.connect(gain);
      const start = ctx.currentTime + offset;
      node.gain.setValueAtTime(0.0001, start);
      node.gain.linearRampToValueAtTime(volume, start + 0.05);
      node.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    }

    function scheduleLoop() {
      const engine = ensureEngine();
      if (!engine.ctx || engine.timer) return;
      const lead = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 493.88, 440.0];
      let step = 0;
      const runStep = () => {
        const note = lead[step % lead.length];
        playNote(note, 0.58, 'sine', 0.34, 0);
        playNote(note / 2, 1.2, 'triangle', 0.14, 0);
        if (step % 2 === 0) playNote(note * 1.5, 0.32, 'triangle', 0.1, 0.14);
        step += 1;
      };
      runStep();
      engine.timer = window.setInterval(runStep, 820);
    }

    async function unlockAndStart() {
      const engine = ensureEngine();
      if (!engine.ctx) return;
      try {
        if (engine.ctx.state === 'suspended') await engine.ctx.resume();
      } catch {}
      engine.unlocked = true;
      if (enabled) scheduleLoop();
    }

    function stopLoop() {
      const engine = engineRef.current;
      if (engine.timer) {
        window.clearInterval(engine.timer);
        engine.timer = null;
      }
    }

    function playSoundEffect(kind = 'click') {
      const engine = ensureEngine();
      if (!engine.ctx) return;
      if (engine.ctx.state === 'suspended') engine.ctx.resume().catch(() => {});
      if (kind === 'good') {
        playNote(659.25, 0.18, 'triangle', 0.45, 0);
        playNote(987.77, 0.2, 'sine', 0.38, 0.08);
        playNote(1318.51, 0.28, 'sine', 0.32, 0.18);
        return;
      }
      if (kind === 'bad') {
        playNote(220, 0.22, 'sawtooth', 0.28, 0);
        playNote(155.56, 0.33, 'sawtooth', 0.22, 0.1);
        return;
      }
      playNote(880, 0.08, 'triangle', 0.28, 0);
      playNote(1174.66, 0.1, 'sine', 0.2, 0.04);
    }

    window.__dqSound = playSoundEffect;

    function onButtonClick(event) {
      if (event.target.closest('button')) playSoundEffect('click');
    }

    const onFirstGesture = () => unlockAndStart();
    window.addEventListener('pointerdown', onFirstGesture);
    window.addEventListener('click', onButtonClick, true);

    if (enabled) unlockAndStart();
    else stopLoop();

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('click', onButtonClick, true);
      delete window.__dqSound;
      stopLoop();
    };
  }, [enabled]);
}

export default function App() {
  const [showLandingPage, setShowLandingPage] = useState(true);
  const [save, setSave] = useState(readSave);
  const [screen, setScreen] = useState(save.sceneSeen ? 'map' : 'intro');
  const [introIndex, setIntroIndex] = useState(0);
  const [activeLevelId, setActiveLevelId] = useState(null);
  const [result, setResult] = useState(null);
  const [puzzleContext, setPuzzleContext] = useState(null);
  const [tick, setTick] = useState(Date.now());
  const [musicEnabled, setMusicEnabled] = useState(() => localStorage.getItem('dataquest-music-enabled') !== 'false');

  useBackgroundMusic(musicEnabled);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save]);

  useEffect(() => {
    localStorage.setItem('dataquest-music-enabled', String(musicEnabled));
  }, [musicEnabled]);

  useEffect(() => {
    const interval = window.setInterval(() => setTick(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const totalScore = useMemo(
    () => [...levels, finalBoss].reduce((sum, level) => sum + (save.levels[level.id]?.bestScore || 0), 0),
    [save]
  );

  const completedCount = levels.filter((level) => save.levels[level.id]?.completed).length;
  const allTownsRestored = completedCount === levels.length;

  function updateSave(updater) {
    setSave((old) => {
      const next = typeof updater === 'function' ? updater(old) : updater;
      return next;
    });
  }

  function resetProgress() {
    
    const next = createDefaultSave();
    localStorage.removeItem(SAVE_KEY);
    setSave(next);
    setIntroIndex(0);
    setActiveLevelId(null);
    setResult(null);
    setPuzzleContext(null);
    setShowLandingPage(true);
    setScreen('intro');
  }

  function markIntroDone() {
    updateSave((old) => ({ ...old, sceneSeen: true }));
    setScreen('howto');
  }

  function startLevel(levelId) {
    const level = getLevelById(levelId);
    const status = getLevelStatus(level, save, tick);
    setActiveLevelId(levelId);
    if (status.locked) {
      setScreen('locked');
      return;
    }
    if (!status.playable) return;
    setScreen('town');
  }

  function handleLevelCompleted(levelId, score, breakdown) {
    const passed = score >= PASS_SCORE;
    const stars = getStars(score);
    const now = Date.now();
    let lockedUntil = 0;
    let locked = false;
    const level = getLevelById(levelId);

    updateSave((old) => {
      const previous = old.levels[levelId] || createDefaultSave().levels[levelId];
      let failStreak = previous.failStreak || 0;
      if (passed) {
        failStreak = 0;
      } else {
        failStreak += 1;
        if (failStreak >= MAX_FAILS_BEFORE_LOCK) {
          lockedUntil = now + LOCK_HOURS * 60 * 60 * 1000;
          locked = true;
          failStreak = 0;
        }
      }

      return {
        ...old,
        levels: {
          ...old.levels,
          [levelId]: {
            ...previous,
            completed: previous.completed || passed,
            bestScore: Math.max(previous.bestScore || 0, score),
            stars: Math.max(previous.stars || 0, stars),
            failStreak,
            lockUntil: lockedUntil || previous.lockUntil || 0,
            attempts: (previous.attempts || 0) + 1,
            lastScore: score
          }
        },
        endingSeen: old.endingSeen || (levelId === finalBoss.id && passed)
      };
    });

    setResult({ level, score, stars, passed, breakdown, locked, lockedUntil });
    setScreen('result');
  }

  function openPuzzleAfterSuccess() {
    if (!result?.passed) {
      setScreen('map');
      return;
    }

    if (result.level.id === finalBoss.id) {
      setPuzzleContext({
        type: 'final',
        title: 'Final Puzzle Border',
        subtitle: "The four town pieces are complete. Finish the border to unlock Nova's weapon.",
      });
      setScreen('puzzle');
      return;
    }

    const townIndex = levels.findIndex((level) => level.id === result.level.id);
    const next = getNextLevel(result.level.id, save);

    setPuzzleContext({
      type: 'town',
      pieceNumber: Math.max(1, townIndex + 1),
      title: `${result.level.townName} Puzzle Piece`,
      subtitle: next?.id === finalBoss.id
        ? 'Last town restored. Place the fourth piece before opening the Final Core.'
        : 'Place this new piece to reveal more of the DataLand image.',
      nextLevelId: next?.id || null,
    });
    setScreen('puzzle');
  }

  function continueAfterPuzzle() {
    const context = puzzleContext;
    setPuzzleContext(null);

    if (context?.type === 'final') {
      setScreen('ending');
      return;
    }

    const next = context?.nextLevelId ? getLevelById(context.nextLevelId) : null;
    if (next) {
      startLevel(next.id);
      return;
    }

    setScreen('map');
  }

  if (showLandingPage) {
    return (
      <LandingPage
        onWatchIntro={() => {
          setIntroIndex(0);
          setScreen('intro');
          setShowLandingPage(false);
        }}
      />
    );
  }
  return (
    <main className="app-shell">
      <TopNav
        screen={screen}
        totalScore={totalScore}
        completedCount={completedCount}
        musicEnabled={musicEnabled}
        onHome={() => setScreen(save.sceneSeen ? 'map' : 'intro')}
        onHowTo={() => setScreen('howto')}
        onReset={resetProgress}
        onToggleMusic={() => setMusicEnabled((value) => !value)}
      />

      {screen === 'intro' && (
        <IntroScreen
          scene={introScenes[introIndex]}
          index={introIndex}
          onNext={() => {
            if (introIndex < introScenes.length - 1) setIntroIndex((i) => i + 1);
            else markIntroDone();
          }}
        />
      )}

      {screen === 'howto' && (
        <HowToScreen
          onStart={() => {
            updateSave((old) => ({ ...old, sceneSeen: true, howToSeen: true }));
            setScreen('map');
          }}
        />
      )}

      {screen === 'map' && (
        <WorldMap
          save={save}
          now={tick}
          totalScore={totalScore}
          completedCount={completedCount}
          allTownsRestored={allTownsRestored}
          onSelect={startLevel}
          onHowTo={() => setScreen('howto')}
        />
      )}

      {screen === 'town' && activeLevelId && (
        <TownIntro
          level={getLevelById(activeLevelId)}
          onStart={() => setScreen('challenge')}
          onMap={() => setScreen('map')}
        />
      )}

      {screen === 'challenge' && activeLevelId && (
        <ChallengeRunner
          level={getLevelById(activeLevelId)}
          onExit={() => setScreen('map')}
          onComplete={handleLevelCompleted}
        />
      )}

      {screen === 'locked' && activeLevelId && (
        <LockedScreen
          level={getLevelById(activeLevelId)}
          status={getLevelStatus(getLevelById(activeLevelId), save, tick)}
          now={tick}
          onMap={() => setScreen('map')}
        />
      )}

      {screen === 'result' && result && (
        <ResultScreen
          result={result}
          allTownsRestored={allTownsRestored || (result.level.id === levels.at(-1).id && result.passed)}
          onRetry={() => {
            const status = getLevelStatus(result.level, save, Date.now());
            setActiveLevelId(result.level.id);
            setScreen(status.locked ? 'locked' : 'challenge');
          }}
          onNext={openPuzzleAfterSuccess}
          onMap={() => setScreen('map')}
          onEnding={openPuzzleAfterSuccess}
        />
      )}

      {screen === 'puzzle' && puzzleContext && (
        <PuzzleScreen
          context={puzzleContext}
          image={puzzleImage}
          onContinue={continueAfterPuzzle}
        />
      )}

      {screen === 'ending' && (
        <EndingScreen onReplay={resetProgress} onMap={() => setScreen('map')} />
      )}
    </main>
  );
}

function getLevelById(id) {
  return [...levels, finalBoss].find((level) => level.id === id);
}

function getNextLevel(id, save) {
  const index = levels.findIndex((level) => level.id === id);
  if (index >= 0 && index < levels.length - 1) return levels[index + 1];
  if (id === levels.at(-1).id && levels.every((level) => save.levels[level.id]?.completed)) return finalBoss;
  return null;
}

function getFirstIncompleteIndex(save) {
  const index = levels.findIndex((level) => !save.levels[level.id]?.completed);
  return index === -1 ? levels.length : index;
}

function getLevelStatus(level, save, now) {
  const progress = save.levels[level.id] || {};
  const locked = (progress.lockUntil || 0) > now;

  if (level.id === finalBoss.id) {
    const allDone = levels.every((town) => save.levels[town.id]?.completed);
    return { playable: allDone && !locked, locked, progress, lockedRemaining: (progress.lockUntil || 0) - now };
  }

  const firstIncompleteIndex = getFirstIncompleteIndex(save);
  const playable = level.order <= firstIncompleteIndex && !locked;
  return { playable, locked, progress, lockedRemaining: (progress.lockUntil || 0) - now };
}

function TopNav({ screen, totalScore, completedCount, musicEnabled, onHome, onHowTo, onReset, onToggleMusic }) {
  return (
    <header className="top-nav">
      <button className="brand-button" onClick={onHome} aria-label="Go to map">
        <span className="brand-gem" />
        <span>DataQuest</span>
      </button>
      <div className="nav-right">
        <span className="score-pill">Score {totalScore}</span>
        <span className="score-pill">Towns {completedCount}/4</span>
        <button className="small-btn" onClick={onToggleMusic}>{musicEnabled ? 'Music On' : 'Music Off'}</button>
        <button className="small-btn" onClick={onHowTo}>How to Play</button>
        <button className="small-btn ghost" onClick={onReset}>Reset</button>
      </div>
    </header>
  );
}

function CyberButton({ children, onClick, variant = 'primary', disabled = false }) {
  return (
    <button className={`cyber-btn ${variant}`} onClick={onClick} disabled={disabled}>
      <span>{children}</span>
    </button>
  );
}

function Typewriter({ text, sceneId }) {
  const [visible, setVisible] = useState('');

  useEffect(() => {
    setVisible('');
    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setVisible(text.slice(0, i));
      if (i >= text.length) window.clearInterval(interval);
    }, 28);
    return () => window.clearInterval(interval);
  }, [text, sceneId]);

  return <p className="typewriter-text">{visible}<span className="cursor">_</span></p>;
}

function IntroScreen({ scene, index, onNext }) {
  return (
    <section className={`intro-screen scene-${scene.id}`}>
      <div className="intro-stage">
        <DatalandScene mode={scene.id} />
      </div>
      <div className="story-terminal">
        <p className="eyebrow">{scene.eyebrow}</p>
        <h1>{scene.title}</h1>
        <Typewriter text={scene.text} sceneId={scene.id} />
        <div className="story-actions">
          <span className="scene-count">Scene {index + 1}/3</span>
          <CyberButton onClick={onNext}>{index === 2 ? 'Begin Mission' : 'Next'}</CyberButton>
        </div>
      </div>
    </section>
  );
}

function DatalandScene({ mode = 'healthy', restored = [] }) {
  const healthy = mode === 'healthy';
  const attack = mode === 'attack';
  const hero = mode === 'hero';
  const ending = mode === 'ending';
  const activeIds = ending ? ['redis', 'mongodb', 'cassandra', 'neo4j'] : restored;

  return (
    <div className={`dataland-scene ${mode}`}>
      <div className="sky-grid" />
      {(healthy || ending) && <><div className="sun" /><Clouds peaceful /><Birds /></>}
      {(attack || hero) && <StormClouds firing={attack} />}
      <div className="electric-lines">
        <span className="line line-1" />
        <span className="line line-2" />
        <span className="line line-3" />
      </div>
      <MiniTown type="redis" label="Key-Value" left="12%" bottom="20%" active={healthy || ending || activeIds.includes('redis')} corrupted={attack || (hero && !activeIds.includes('redis'))} />
      <MiniTown type="mongo" label="Document" left="34%" bottom="36%" active={healthy || ending || activeIds.includes('mongodb')} corrupted={attack || (hero && !activeIds.includes('mongodb'))} />
      <MiniTown type="cassandra" label="Wide-Column" left="57%" bottom="24%" active={healthy || ending || activeIds.includes('cassandra')} corrupted={attack || (hero && !activeIds.includes('cassandra'))} />
      <MiniTown type="neo4j" label="Graph" left="78%" bottom="42%" active={healthy || ending || activeIds.includes('neo4j')} corrupted={attack || (hero && !activeIds.includes('neo4j'))} />
      {(attack || hero) && <NullLord large defeated={false} />}
      {ending && <NullLord large defeated />}
      {hero && <NovaHero />}
      {healthy && <div className="peace-aura">CONNECTED</div>}
      {ending && <div className="peace-aura">RESTORED</div>}
    </div>
  );
}

function Sun() { return null; }

function Clouds({ peaceful = false }) {
  return <div className={`clouds ${peaceful ? 'peaceful' : ''}`}>{Array.from({ length: 4 }).map((_, i) => <span key={i} className={`cloud c${i + 1}`} />)}</div>;
}

function Birds() {
  return <div className="birds">{Array.from({ length: 4 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}</div>;
}

function StormClouds({ firing = false }) {
  return (
    <div className="storm-system">
      <div className="storm-clouds">{Array.from({ length: 4 }).map((_, i) => <span key={i} className={`scloud s${i + 1}`} />)}</div>
      {firing && <div className="red-shots">{Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}</div>}
    </div>
  );
}

function MiniTown({ type, label, left, bottom, active, corrupted }) {
  return (
    <div className={`mini-town ${type} ${active ? 'active' : ''} ${corrupted ? 'corrupted' : ''}`} style={{ left, bottom }}>
      <div className="town-buildings">
        <i /><i /><i />
      </div>
      <div className="town-base" />
      <span>{label}</span>
    </div>
  );
}

function MiniBugs() {
  return (
    <div className="mini-bugs">
      {Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}
    </div>
  );
}

function NullLord({ large = false, defeated = false }) {
  return (
    <div className={`nulllord ${large ? 'large' : ''} ${defeated ? 'defeated' : ''}`} aria-label="NullLord villain">
      <span className="wing w1" />
      <span className="wing w2" />
      <span className="eye e1" />
      <span className="eye e2" />
      <span className="mouth" />
      <span className="glitch g1" />
      <span className="glitch g2" />
      <span className="glitch g3" />
      {defeated && <span className="burst" />}
    </div>
  );
}

function NovaHero({ small = false }) {
  return (
    <div className={`nova ${small ? 'small' : ''}`}>
      <span className="nova-head" />
      <span className="nova-hair" />
      <span className="nova-body" />
      <span className="nova-cape" />
      <span className="nova-backpack" />
      <span className="nova-staff" />
      <span className="nova-crystal" />
    </div>
  );
}

function HowToScreen({ onStart }) {
  const cards = [
    ['1', 'Travel town by town', 'Redis unlocks first, then MongoDB, Cassandra, and Neo4j. You cannot skip ahead.'],
    ['2', 'Complete four trials', 'Each town has MCQ, Glide & Match, Code Completion, and Fix the Error.'],
    ['3', 'Earn stars', '60% unlocks the next town. 70% gives two stars. 85% gives three stars.'],
    ['4', 'Study after repeated failure', 'After three failed attempts, the town locks for four hours and gives you revision notes.']
  ];

  return (
    <section className="howto-screen page-card">
      <div>
        <p className="eyebrow">MISSION RULES</p>
        <h1>How to Restore DataLand</h1>
        <p className="lead">
          This is a story-based NoSQL serious game. Every town teaches one database family through interactive challenges, feedback, and progression.
        </p>
      </div>
      <div className="howto-grid">
        {cards.map(([num, title, body]) => (
          <article className="rule-card" key={title}>
            <span>{num}</span>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <div className="mechanics-strip">
        <Badge>✅ Choose the right answer</Badge>
        <Badge>🧩 Glide & Match</Badge>
        <Badge>💻 Code completion</Badge>
        <Badge>🛠️ Fix the error</Badge>
      </div>
      <div className="center-actions">
        <CyberButton onClick={onStart}>Enter DataLand</CyberButton>
      </div>
    </section>
  );
}

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

function WorldMap({ save, now, totalScore, completedCount, allTownsRestored, onSelect, onHowTo }) {
  const restored = levels.filter((level) => save.levels[level.id]?.completed).map((level) => level.id);
  const bossStatus = getLevelStatus(finalBoss, save, now);

  return (
    <section className="map-screen">
      <div className="map-header page-card compact">
        <div>
          <p className="eyebrow">2D PLATFORM WORLD</p>
          <h1>DataLand Town Map</h1>
          <p>Move from left to right. Restore each town to reactivate the electric network.</p>
        </div>
        <div className="map-stats">
          <span>{completedCount}/4 towns restored</span>
          <span>{totalScore} total points</span>
        </div>
      </div>

      <div className={`platform-world progress-${completedCount} ${save.levels[finalBoss.id]?.completed ? 'all-restored' : ''}`}>
        <div className="world-sky" />
        <div className="world-lines">
          {levels.slice(0, -1).map((level, index) => {
            const energized = save.levels[level.id]?.completed;
            return <span className={`world-line segment-${index} ${energized ? 'energized' : ''}`} key={level.id} />;
          })}
        </div>
        {!save.levels[finalBoss.id]?.completed && <NullLord />}
        <NovaHero small />
        {completedCount >= 2 && <Clouds peaceful />}
        {completedCount >= 3 && <Birds />}
        {completedCount === 4 && <div className="sun small-sun" />}
        {levels.map((level, index) => (
          <TownIsland
            key={level.id}
            level={level}
            index={index}
            save={save}
            now={now}
            onSelect={onSelect}
          />
        ))}
        <BossGate playable={bossStatus.playable} restored={save.levels[finalBoss.id]?.completed} onClick={() => onSelect(finalBoss.id)} />
        <div className="ground-strip" />
      </div>

      <div className="town-panel-row">
        {levels.map((level) => {
          const status = getLevelStatus(level, save, now);
          const p = save.levels[level.id];
          return (
            <button
              className={`town-status-card ${p.completed ? 'done' : ''} ${status.playable ? 'playable' : 'locked'}`}
              key={level.id}
              onClick={() => onSelect(level.id)}
              disabled={!status.playable && !status.locked}
            >
              <span className="town-status-icon">{level.icon}</span>
              <span>
                <strong>{level.townName}</strong>
                <small>{p.completed ? `${p.bestScore}% • ${'★'.repeat(p.stars)}` : status.locked ? `Locked ${formatRemaining(status.lockedRemaining)}` : level.subtitle}</small>
              </span>
            </button>
          );
        })}
      </div>

      {allTownsRestored && !save.levels[finalBoss.id]?.completed && (
        <div className="boss-callout page-card compact">
          <div>
            <p className="eyebrow">FINAL AREA UNLOCKED</p>
            <h2>The Corruption Core is open.</h2>
            <p>All towns are restored. Enter the final boss area to seal NullLord.</p>
          </div>
          <CyberButton onClick={() => onSelect(finalBoss.id)}>Fight NullLord</CyberButton>
        </div>
      )}

      {save.levels[finalBoss.id]?.completed && (
        <div className="boss-callout page-card compact victory">
          <div>
            <p className="eyebrow">DATALAND RESTORED</p>
            <h2>The network glows again.</h2>
            <p>You restored every town and sealed the corrupted core.</p>
          </div>
          <CyberButton variant="secondary" onClick={onHowTo}>Review Rules</CyberButton>
        </div>
      )}
    </section>
  );
}

function TownIsland({ level, index, save, now, onSelect }) {
  const status = getLevelStatus(level, save, now);
  const progress = save.levels[level.id];
  const restored = progress.completed;
  const classes = `town-island island-${level.island} ${restored ? 'restored' : ''} ${status.locked ? 'locked' : ''} ${status.playable ? 'playable' : 'blocked'}`;

  return (
    <button className={classes} onClick={() => onSelect(level.id)} disabled={!status.playable && !status.locked} style={{ '--i': index }}>
      <div className="island-glow" />
      <div className="corruption-specks"><span /><span /><span /></div>
      <div className="island-top">
        <div className="island-buildings">
          <i /><i /><i /><i />
        </div>
        <div className="island-symbol">{level.icon}</div>
      </div>
      <div className="floating-base" />
      <div className="island-label">
        <strong>{level.townName}</strong>
        <small>{restored ? `Restored • ${progress.bestScore}%` : status.locked ? `Locked ${formatRemaining(status.lockedRemaining)}` : status.playable ? 'Enter town' : 'Locked'}</small>
      </div>
    </button>
  );
}

function BossGate({ playable, restored, onClick }) {
  return (
    <button className={`boss-gate ${playable ? 'playable' : ''} ${restored ? 'restored' : ''}`} onClick={onClick} disabled={!playable && !restored}>
      <span className="core-ring" />
      <span className="core-orb" />
      <strong>{restored ? 'SEALED' : 'CORE'}</strong>
    </button>
  );
}

function TownIntro({ level, onStart, onMap }) {
  const [showSummary, setShowSummary] = useState(false);
  const lesson = LESSONS[level.id] || LESSONS.boss;

  return (
    <section className="town-intro page-card mission-card" style={{ '--level-color': level.color, '--level-accent': level.accent }}>
      <div className="mission-copy">
        <p className="eyebrow">MISSION BRIEF</p>
        <h1>{level.townName}</h1>
        <p className="lead">{level.mission}</p>
        <div className="mission-badges">
          <Badge>Score needed: {PASS_SCORE}%</Badge>
          <Badge>Reward: {level.crystal}</Badge>
          <Badge>Challenges: 4 types</Badge>
        </div>
        <div className="mission-actions">
          <CyberButton variant="secondary" onClick={() => setShowSummary(true)}>Summary of {level.townName}</CyberButton>
          <CyberButton onClick={onStart}>Start Mission</CyberButton>
          <CyberButton variant="secondary" onClick={onMap}>Return to Map</CyberButton>
        </div>
      </div>
      <div className="mission-visual">
        <TownPreview level={level} />
        <NullLord />
      </div>
      {showSummary && <SummaryOverlay level={level} lesson={lesson} onClose={() => setShowSummary(false)} />}
    </section>
  );
}

function SummaryOverlay({ level, lesson, onClose }) {
  return (
    <div className="summary-overlay">
      <article className="summary-card" style={{ '--level-color': level.color, '--level-accent': level.accent }}>
        <p className="eyebrow">STUDY SUMMARY</p>
        <h2>{lesson.title}</h2>
        <p className="summary-intro">{lesson.intro}</p>
        <table className="summary-table">
          <tbody>
            {lesson.table.map(([key, value]) => (
              <tr key={key}>
                <th>{key}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="summary-notes">
          {level.notes.map((note) => <p key={note}>• {note}</p>)}
        </div>
        <div className="center-actions">
          <CyberButton onClick={onClose}>I’m Ready</CyberButton>
        </div>
      </article>
    </div>
  );
}

function TownPreview({ level }) {
  return (
    <div className={`preview-island island-${level.island}`}>
      <div className="preview-lines"><i /><i /><i /></div>
      <div className="preview-buildings"><i /><i /><i /><i /></div>
      <div className="preview-base" />
      <span>{level.icon}</span>
    </div>
  );
}

function ChallengeRunner({ level, onExit, onComplete }) {
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState([]);
  const [sessionChallenges] = useState(() => buildChallengeSession(level));
  const challenge = sessionChallenges[index];
  const progress = ((index + 1) / sessionChallenges.length) * 100;
  const runningScore = scores.reduce((sum, item) => sum + item.points, 0);

  function submitChallenge(points, correct, answerSummary) {
    const nextScores = [...scores, { id: challenge.id, label: challenge.label, points, correct, answerSummary }];
    if (index < sessionChallenges.length - 1) {
      setScores(nextScores);
      setIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const total = nextScores.reduce((sum, item) => sum + item.points, 0);
      onComplete(level.id, total, nextScores);
    }
  }

  return (
    <section className="challenge-screen" style={{ '--level-color': level.color, '--level-accent': level.accent }}>
      <div className="challenge-topbar">
        <button className="small-btn" onClick={onExit}>← Map</button>
        <div className="challenge-progress">
          <span>{level.townName} • Challenge {index + 1}/4</span>
          <div><i style={{ width: `${progress}%` }} /></div>
        </div>
        <strong>{runningScore} pts</strong>
      </div>
      <ChallengeCard key={challenge.id} challenge={challenge} onSubmit={submitChallenge} />
    </section>
  );
}

function ChallengeCard({ challenge, onSubmit }) {
  if (challenge.type === 'mcqSet') return <MCQSetChallenge challenge={challenge} onSubmit={onSubmit} />;
  if (challenge.type === 'mcq') return <MCQChallenge challenge={challenge} onSubmit={onSubmit} />;
  if (challenge.type === 'drag') return <DragChallenge challenge={challenge} onSubmit={onSubmit} />;
  if (challenge.type === 'code') return <CodeChallenge challenge={challenge} onSubmit={onSubmit} />;
  if (challenge.type === 'debug') return <DebugChallenge challenge={challenge} onSubmit={onSubmit} />;
  return null;
}

function ChallengeShell({ challenge, children, feedback }) {
  return (
    <article className="challenge-card">
      <div className="challenge-type">{challenge.label}</div>
      <p className="challenge-story">{challenge.story}</p>
      <h1>{challenge.question}</h1>
      {children}
      {feedback && <FeedbackPanel feedback={feedback} explanation={challenge.explanation} />}
    </article>
  );
}

function FeedbackPanel({ feedback, explanation }) {
  useEffect(() => {
    window.__dqSound?.(feedback.correct ? 'good' : feedback.points > 0 ? 'click' : 'bad');
  }, [feedback]);

  return (
    <div className={`feedback ${feedback.correct ? 'good' : feedback.points > 0 ? 'partial' : 'bad'}`}>
      <strong>{feedback.correct ? 'Correct!' : feedback.points > 0 ? 'Partial recovery' : 'Not yet'}</strong>
      <span>{feedback.message}</span>
      <p>{explanation}</p>
    </div>
  );
}


function MCQSetChallenge({ challenge, onSubmit }) {
  const [selected, setSelected] = useState({});
  const [feedback, setFeedback] = useState(null);

  function check() {
    const correctCount = challenge.questions.reduce((sum, item, idx) => sum + (selected[idx] === item.answer ? 1 : 0), 0);
    const points = Math.round((CHALLENGE_POINTS * correctCount) / challenge.questions.length);
    setFeedback({
      correct: correctCount === challenge.questions.length,
      points,
      message: `${correctCount}/${challenge.questions.length} answers correct. +${points} pts.`
    });
  }

  return (
    <ChallengeShell challenge={challenge} feedback={feedback}>
      <div className="mcq-set-grid">
        {challenge.questions.map((item, qIndex) => (
          <div className="mcq-mini-card" key={item.question}>
            <h3>{qIndex + 1}. {item.question}</h3>
            <div className="mini-options">
              {item.options.map((option, idx) => (
                <button
                  key={option}
                  className={`mini-option ${selected[qIndex] === idx ? 'selected' : ''} ${feedback && idx === item.answer ? 'correct' : ''} ${feedback && selected[qIndex] === idx && idx !== item.answer ? 'wrong' : ''}`}
                  onClick={() => !feedback && setSelected((old) => ({ ...old, [qIndex]: idx }))}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <SubmitRow
        feedback={feedback}
        canSubmit={Object.keys(selected).length === challenge.questions.length}
        onCheck={check}
        onContinue={() => onSubmit(feedback.points, feedback.correct, `${feedback.points} points`)}
      />
    </ChallengeShell>
  );
}

function MCQChallenge({ challenge, onSubmit }) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  function check() {
    if (selected === null) return;
    const correct = selected === challenge.answer;
    const points = correct ? CHALLENGE_POINTS : 0;
    setFeedback({ correct, points, message: correct ? `+${points} pts. The town lights flicker back.` : 'No points for this trial. Read the explanation and continue.' });
  }

  return (
    <ChallengeShell challenge={challenge} feedback={feedback}>
      <div className="option-grid">
        {challenge.options.map((option, idx) => (
          <button
            key={option}
            className={`option-card ${selected === idx ? 'selected' : ''} ${feedback && idx === challenge.answer ? 'correct' : ''} ${feedback && selected === idx && idx !== challenge.answer ? 'wrong' : ''}`}
            onClick={() => !feedback && setSelected(idx)}
          >
            <span>✦</span>
            {option}
          </button>
        ))}
      </div>
      <SubmitRow feedback={feedback} canSubmit={selected !== null} onCheck={check} onContinue={() => onSubmit(feedback.points, feedback.correct, challenge.options[selected])} />
    </ChallengeShell>
  );
}

function DragChallenge({ challenge, onSubmit }) {
  const [assignments, setAssignments] = useState({});
  const [feedback, setFeedback] = useState(null);
  const assignedIds = Object.values(assignments).filter(Boolean);
  const targets = challenge.pairs.map((pair) => pair.target);
  const terms = challenge.pairs;

  function onDrop(target, event) {
    event.preventDefault();
    if (feedback) return;
    const id = event.dataTransfer.getData('text/plain');
    setAssignments((old) => {
      const cleaned = Object.fromEntries(Object.entries(old).filter(([, value]) => value !== id));
      return { ...cleaned, [target]: id };
    });
  }

  function check() {
    let correctCount = 0;
    targets.forEach((target) => {
      const id = assignments[target];
      const pair = challenge.pairs.find((item) => item.id === id);
      if (pair?.target === target) correctCount += 1;
    });
    const points = Math.round((CHALLENGE_POINTS * correctCount) / challenge.pairs.length);
    setFeedback({
      correct: correctCount === challenge.pairs.length,
      points,
      message: `${correctCount}/${challenge.pairs.length} matches correct. +${points} pts.`
    });
  }

  return (
    <ChallengeShell challenge={challenge} feedback={feedback}>
      <div className="drag-layout">
        <div className="drag-bank">
          <h3>Command chips</h3>
          {terms.map((term) => (
            <button
              key={term.id}
              draggable={!feedback && !assignedIds.includes(term.id)}
              className={`drag-chip ${assignedIds.includes(term.id) ? 'used' : ''}`}
              onDragStart={(event) => event.dataTransfer.setData('text/plain', term.id)}
              onClick={() => {
                if (!feedback && assignedIds.includes(term.id)) {
                  setAssignments((old) => Object.fromEntries(Object.entries(old).filter(([, value]) => value !== term.id)));
                }
              }}
            >
              {term.term}
            </button>
          ))}
        </div>
        <div className="drop-zone-grid">
          {targets.map((target) => {
            const id = assignments[target];
            const pair = challenge.pairs.find((item) => item.id === id);
            const isCorrect = feedback && pair?.target === target;
            const isWrong = feedback && id && pair?.target !== target;
            return (
              <div
                key={target}
                className={`drop-slot ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => onDrop(target, event)}
              >
                <small>{target}</small>
                <strong>{pair?.term || 'Drop here'}</strong>
              </div>
            );
          })}
        </div>
      </div>
      <p className="helper-text">Tip: drag chips into sockets. Click a used chip to return it to the bank.</p>
      <SubmitRow feedback={feedback} canSubmit={assignedIds.length === challenge.pairs.length} onCheck={check} onContinue={() => onSubmit(feedback.points, feedback.correct, `${feedback.points} points`)} />
    </ChallengeShell>
  );
}

function CodeChallenge({ challenge, onSubmit }) {
  const [values, setValues] = useState(Object.fromEntries(challenge.blanks.map((blank) => [blank.id, ''])));
  const [feedback, setFeedback] = useState(null);

  function check() {
    let correctCount = 0;
    challenge.blanks.forEach((blank) => {
      if (normalize(values[blank.id]) === normalize(blank.answer)) correctCount += 1;
    });
    const points = Math.round((CHALLENGE_POINTS * correctCount) / challenge.blanks.length);
    setFeedback({
      correct: correctCount === challenge.blanks.length,
      points,
      message: `${correctCount}/${challenge.blanks.length} blanks correct. +${points} pts.`
    });
  }

  return (
    <ChallengeShell challenge={challenge} feedback={feedback}>
      <div className="code-box completion-box">
        <code>{challenge.before}</code>
        {challenge.blanks.map((blank) => {
          const correct = feedback && normalize(values[blank.id]) === normalize(blank.answer);
          const wrong = feedback && normalize(values[blank.id]) !== normalize(blank.answer);
          return (
            <span className="code-blank-group" key={blank.id}>
              {blank.prefix && <code>{blank.prefix}</code>}
              <input
                value={values[blank.id]}
                placeholder={blank.placeholder}
                disabled={!!feedback}
                className={`${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`}
                onChange={(event) => setValues((old) => ({ ...old, [blank.id]: event.target.value }))}
              />
              {blank.suffix && <code>{blank.suffix}</code>}
            </span>
          );
        })}
        <code>{challenge.after}</code>
      </div>
      <p className="helper-text">Hint: {challenge.hint}</p>
      <SubmitRow feedback={feedback} canSubmit={Object.values(values).every((value) => value.trim())} onCheck={check} onContinue={() => onSubmit(feedback.points, feedback.correct, Object.values(values).join(', '))} />
    </ChallengeShell>
  );
}

function DebugChallenge({ challenge, onSubmit }) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  function check() {
    if (selected === null) return;
    const correct = selected === challenge.answer;
    const points = correct ? CHALLENGE_POINTS : 0;
    setFeedback({
      correct,
      points,
      message: correct ? `Bug removed. +${points} pts.` : 'The bug survived this fix. Study the correction below.'
    });
  }

  return (
    <ChallengeShell challenge={challenge} feedback={feedback}>
      <div className="broken-code">
        <span>Corrupted code</span>
        <pre>{challenge.brokenCode}</pre>
      </div>
      <div className="debug-options">
        {challenge.options.map((option, idx) => (
          <button
            key={option}
            className={`debug-option ${selected === idx ? 'selected' : ''} ${feedback && idx === challenge.answer ? 'correct' : ''} ${feedback && selected === idx && idx !== challenge.answer ? 'wrong' : ''}`}
            onClick={() => !feedback && setSelected(idx)}
          >
            <code>{option}</code>
          </button>
        ))}
      </div>
      <SubmitRow feedback={feedback} canSubmit={selected !== null} onCheck={check} onContinue={() => onSubmit(feedback.points, feedback.correct, challenge.options[selected])} />
    </ChallengeShell>
  );
}

function SubmitRow({ feedback, canSubmit, onCheck, onContinue }) {
  return (
    <div className="submit-row">
      {!feedback ? (
        <CyberButton disabled={!canSubmit} onClick={onCheck}>Check Answer</CyberButton>
      ) : (
        <CyberButton onClick={onContinue}>Continue</CyberButton>
      )}
    </div>
  );
}

function ResultScreen({ result, onRetry, onNext, onMap, onEnding, allTownsRestored }) {
  const { level, score, stars, passed, breakdown, locked, lockedUntil } = result;
  const isBoss = level.id === finalBoss.id;

  return (
    <section className="result-screen">
      <div className={`result-card ${passed ? 'passed' : 'failed'}`}>
        <div className="ribbon">{passed ? 'COMPLETED' : 'TRY AGAIN'}</div>
        <div className="level-medal">{level.icon}</div>
        <h1>{passed ? `${level.name} Restored` : `${level.name} Still Corrupted`}</h1>
        <div className="star-row">
          {[0, 1, 2].map((i) => <span className={i < stars ? 'on' : ''} key={i}>★</span>)}
        </div>
        <strong className="score-big">{score}%</strong>
        <p>
          {passed
            ? isBoss
              ? 'NullLord is sealed. DataLand is restored.'
              : `${level.crystal} recovered. The town lights up with blue energy.`
            : score >= 40
              ? 'Close, but you need at least 60% to unlock the next town.'
              : 'The corrupted bugs are still active. Review the notes and try again.'}
        </p>
        {locked && <p className="lock-warning">This town is now locked until {new Date(lockedUntil).toLocaleTimeString()} after repeated failed attempts.</p>}
        <div className="breakdown-list">
          {breakdown.map((item) => (
            <span key={item.id} className={item.correct ? 'ok' : item.points > 0 ? 'some' : 'no'}>
              {item.label}: {item.points}/25
            </span>
          ))}
        </div>
        <div className="result-actions">
          {!locked && <CyberButton variant="secondary" onClick={onRetry}>Retry Level</CyberButton>}
          {passed && !isBoss && <CyberButton onClick={onNext}>{allTownsRestored ? 'Open Final Core' : 'Next Town'}</CyberButton>}
          {passed && isBoss && <CyberButton onClick={onEnding}>Watch Ending</CyberButton>}
          {!passed && <CyberButton onClick={onMap}>Back to Map</CyberButton>}
        </div>
      </div>
      <div className="result-notes page-card compact">
        <p className="eyebrow">STUDY NOTES</p>
        <h2>Review before replaying</h2>
        <ul>
          {level.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </div>
    </section>
  );
}

function LockedScreen({ level, status, now, onMap }) {
  return (
    <section className="locked-screen page-card">
      <div className="locked-icon">⏳</div>
      <p className="eyebrow">STUDY MODE ACTIVATED</p>
      <h1>{level.townName} is temporarily locked</h1>
      <p className="lead">
        You reached the maximum failed attempts. This town reopens in <strong>{formatRemaining(status.lockedRemaining)}</strong>.
        Use the time to review the notes below.
      </p>
      <div className="notes-grid">
        {level.notes.map((note, idx) => (
          <article key={note} className="note-card">
            <span>{idx + 1}</span>
            <p>{note}</p>
          </article>
        ))}
      </div>
      <div className="center-actions">
        <CyberButton onClick={onMap}>Return to Map</CyberButton>
      </div>
    </section>
  );
}


function PuzzleScreen({ context, image, onContinue }) {
  const [placed, setPlaced] = useState(false);
  const [borderDone, setBorderDone] = useState(false);
  const [weaponShown, setWeaponShown] = useState(false);

  const isFinal = context.type === 'final';
  const currentPiece = context.pieceNumber || 4;
  const revealedPieces = isFinal ? 4 : Math.max(0, currentPiece - 1) + (placed ? 1 : 0);
  const pieces = [1, 2, 3, 4];
  const positions = {
    1: 'left top',
    2: 'right top',
    3: 'left bottom',
    4: 'right bottom',
  };

  const styles = {
    screen: {
      minHeight: 'calc(100vh - 80px)',
      padding: '28px',
      display: 'grid',
      gridTemplateColumns: 'minmax(320px, 1.05fr) minmax(300px, 0.95fr)',
      gap: '24px',
      alignItems: 'center',
    },
    panel: {
      borderRadius: '28px',
      padding: '28px',
      background: 'rgba(8, 24, 65, 0.76)',
      border: '1px solid rgba(121, 229, 255, 0.45)',
      boxShadow: '0 20px 60px rgba(5, 18, 54, 0.28), inset 0 1px 0 rgba(255,255,255,0.12)',
      color: '#eefaff',
      backdropFilter: 'blur(16px)',
    },
    eyebrow: {
      margin: '0 0 8px',
      color: '#8ce8ff',
      letterSpacing: '0.26em',
      textTransform: 'uppercase',
      fontWeight: 900,
      fontSize: '0.82rem',
    },
    title: {
      margin: 0,
      fontSize: 'clamp(2rem, 4vw, 3.25rem)',
      lineHeight: 1,
      color: '#ffffff',
    },
    subtitle: {
      color: 'rgba(230, 248, 255, 0.88)',
      fontSize: '1.05rem',
      lineHeight: 1.5,
      margin: '16px 0 0',
    },
    puzzleWrap: {
      borderRadius: '26px',
      padding: '18px',
      background: 'linear-gradient(135deg, rgba(142,246,255,0.22), rgba(112,150,255,0.18))',
      border: '1px solid rgba(143,235,255,0.42)',
      boxShadow: borderDone
        ? '0 0 0 6px rgba(141,237,255,0.18), 0 0 44px rgba(122,226,255,0.66)'
        : '0 18px 48px rgba(7,24,70,0.25)',
    },
    board: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      width: '100%',
      aspectRatio: '16 / 9',
      overflow: 'hidden',
      borderRadius: '20px',
      background: 'rgba(7, 19, 52, 0.78)',
      border: borderDone ? '6px solid #9cf5ff' : '2px dashed rgba(158,238,255,0.5)',
    },
    piece: {
      minHeight: 0,
      backgroundImage: `url(${image})`,
      backgroundSize: '200% 200%',
      border: '1px solid rgba(255,255,255,0.14)',
      transition: 'opacity 0.35s ease, filter 0.35s ease, transform 0.35s ease',
    },
    hiddenPiece: {
      backgroundImage: 'none',
      background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.08), rgba(255,255,255,0.08) 10px, rgba(100,190,255,0.06) 10px, rgba(100,190,255,0.06) 20px)',
      opacity: 0.5,
    },
    pieceBank: {
      display: 'grid',
      gap: '12px',
      marginTop: '18px',
    },
    actionButton: {
      border: 0,
      borderRadius: '18px',
      padding: '14px 18px',
      cursor: 'pointer',
      color: '#0d326b',
      fontWeight: 950,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      background: 'linear-gradient(135deg, #8ef6ff, #7ab3ff)',
      boxShadow: '0 0 24px rgba(130,229,255,0.46)',
    },
    ghostButton: {
      border: '1px solid rgba(142, 232, 255, 0.4)',
      borderRadius: '18px',
      padding: '14px 18px',
      cursor: 'pointer',
      color: '#eefdff',
      fontWeight: 850,
      background: 'rgba(255,255,255,0.08)',
    },
    weapon: {
      marginTop: '18px',
      padding: '18px',
      borderRadius: '22px',
      background: 'rgba(255,255,255,0.1)',
      border: '1px solid rgba(163,239,255,0.48)',
      boxShadow: '0 0 32px rgba(118,238,255,0.42)',
    },
    weaponIcon: {
      display: 'inline-grid',
      placeItems: 'center',
      width: '70px',
      height: '70px',
      borderRadius: '20px',
      background: 'linear-gradient(135deg, #eaffff, #85eaff, #788dff)',
      color: '#102e68',
      fontSize: '2.3rem',
      boxShadow: '0 0 28px rgba(133,234,255,0.86)',
      marginRight: '14px',
      verticalAlign: 'middle',
    },
  };

  function placeCurrentPiece() {
    setPlaced(true);
  }

  function finishBorder() {
    setBorderDone(true);
    setWeaponShown(true);
  }

  return (
    <section style={styles.screen}>
      <div style={styles.panel}>
        <p style={styles.eyebrow}>{isFinal ? 'FINAL CORE REWARD' : 'DATALAND PUZZLE'}</p>
        <h1 style={styles.title}>{context.title}</h1>
        <p style={styles.subtitle}>{context.subtitle}</p>

        {!isFinal && (
          <div style={styles.pieceBank}>
            <p style={styles.subtitle}>
              Puzzle progress: <strong>{revealedPieces}/4 image pieces restored</strong>.
            </p>
            {!placed ? (
              <button style={styles.actionButton} onClick={placeCurrentPiece}>
                Place Piece {currentPiece}
              </button>
            ) : (
              <button style={styles.actionButton} onClick={onContinue}>
                Continue Journey
              </button>
            )}
          </div>
        )}

        {isFinal && (
          <div style={styles.pieceBank}>
            <p style={styles.subtitle}>
              The four image pieces are complete. The Final Core now asks Nova to complete the glowing border.
            </p>
            {!weaponShown ? (
              <button style={styles.actionButton} onClick={finishBorder}>
                Finish Glowing Border
              </button>
            ) : (
              <div style={styles.weapon}>
                <span style={styles.weaponIcon}>⚔</span>
                <strong>Nova received the DataBlade.</strong>
                <p style={styles.subtitle}>
                  The completed puzzle unlocks the weapon needed to destroy NullLord.
                </p>
                <button style={styles.actionButton} onClick={onContinue}>
                  Use Weapon on NullLord
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={styles.puzzleWrap}>
        <div style={styles.board}>
          {pieces.map((piece) => {
            const visible = isFinal || piece < currentPiece || (piece === currentPiece && placed);
            return (
              <div
                key={piece}
                style={{
                  ...styles.piece,
                  ...(visible ? {} : styles.hiddenPiece),
                  backgroundPosition: positions[piece],
                  filter: visible ? 'saturate(1.08) contrast(1.02)' : 'none',
                  transform: visible ? 'scale(1)' : 'scale(0.98)',
                }}
              />
            );
          })}
        </div>
        {!isFinal && !placed && (
          <button style={{ ...styles.ghostButton, marginTop: '14px', width: '100%' }} onClick={placeCurrentPiece}>
            Click to solve this quarter of the puzzle
          </button>
        )}
      </div>
    </section>
  );
}

function EndingScreen({ onReplay, onMap }) {
  return (
    <section className="ending-screen">
      <div className="intro-stage ending-stage">
        <DatalandScene mode="ending" />
      </div>
      <div className="story-terminal ending-terminal">
        <p className="eyebrow">FINAL RECOVERY: DATALAND ONLINE</p>
        <h1>NullLord has been destroyed. DataLand shines again.</h1>
        <Typewriter
          sceneId="ending"
          text="The final pulse destroys NullLord. DataLand reconnects. The sky turns blue again. Every NoSQL town is restored. Mission complete, Data Explorer."
        />
        <div className="story-actions">
          <span className="scene-count">Victory sequence</span>
          <div className="ending-actions">
            <CyberButton variant="secondary" onClick={onMap}>Restored Map</CyberButton>
            <CyberButton onClick={onReplay}>Replay</CyberButton>
          </div>
        </div>
      </div>
    </section>
  );
}
