export const PASS_SCORE = 60;
export const LOCK_HOURS = 4;
export const MAX_FAILS_BEFORE_LOCK = 3;

export const introScenes = [
  {
    id: 'healthy',
    eyebrow: 'SYSTEM MEMORY: BEFORE THE BREACH',
    title: 'DataLand was alive with blue energy.',
    text:
      'DataLand was bright, safe, and connected. Four NoSQL towns kept the kingdom alive: Key-Value, Document, Wide-Column, and Graph.'
  },
  {
    id: 'attack',
    eyebrow: 'SECURITY ALERT: VOID CACHE LEAK',
    title: 'NullLord entered through a broken protection layer.',
    text:
      'A weak protection rule opened a leak. NullLord entered. Dark clouds fired red corruption sparks, and the towns lost their light.'
  },
  {
    id: 'hero',
    eyebrow: 'RECOVERY PROTOCOL: DATA EXPLORER FOUND',
    title: 'The last crystal chose you.',
    text:
      'One blue crystal survived. It chose Nova, the Data Explorer. Restore each town, earn stars, and bring DataLand back to life.'
  }
];

export const levels = [
  {
    id: 'redis',
    order: 0,
    name: 'Redis',
    townName: 'Key-Value Town',
    subtitle: 'Fast memory, key-value logic, TTL, and cache patterns',
    icon: '🔑',
    color: '#ffd65c',
    accent: '#35e9ff',
    mission:
      'Spark Town used to answer instantly. NullLord scrambled its keys and disabled expiration timers. Restore the vault by proving you understand Redis key-value storage and caching behavior.',
    crystal: 'Ruby Key Crystal',
    notes: [
      'Redis stores data mainly as key-value pairs, but the values can be strings, hashes, lists, sets, and sorted sets.',
      'TTL means Time To Live. It lets a key expire automatically after a chosen duration.',
      'Redis is often used for caching because it keeps data in memory for very fast access.',
      'Use SET to store a value, GET to read a value, DEL to remove a key, and EXPIRE or EX to control expiration.'
    ],
    island: 'redis',
    challenges: [
      {
        id: 'redis-mcq',
        type: 'mcq',
        label: 'Choose the Right Answer',
        story: 'A red bug froze the cache gate. Pick the answer that restores its timing module.',
        question: 'In Redis, what is the main purpose of setting a TTL on a key?',
        options: [
          'To make the key expire automatically after a specific time',
          'To convert the key into a relational table',
          'To permanently protect the key from deletion',
          'To create a relationship between two graph nodes'
        ],
        answer: 0,
        explanation:
          'TTL means Time To Live. It is useful for sessions, temporary tokens, and cached values that should disappear after a delay.'
      },
      {
        id: 'redis-drag',
        type: 'drag',
        label: 'Glide & Match',
        story: 'Glide the command chips into the correct energy sockets.',
        question: 'Match each Redis command with its correct role.',
        pairs: [
          { id: 'set', term: 'SET user:7 "Nova"', target: 'stores a value under a key' },
          { id: 'get', term: 'GET user:7', target: 'reads the value of a key' },
          { id: 'del', term: 'DEL user:7', target: 'removes a key' },
          { id: 'expire', term: 'EXPIRE session:7 3600', target: 'adds an expiration timer' }
        ],
        explanation:
          'Redis commands are simple, but choosing the correct command matters when designing cache behavior.'
      },
      {
        id: 'redis-code',
        type: 'code',
        label: 'Code Completion',
        story: 'The session portal needs a command that stores a temporary login state.',
        question: 'Complete the Redis command that stores a session for one hour.',
        before: 'SET session:42 "active" ',
        blanks: [
          { id: 'ex', answer: 'EX', placeholder: 'expiration option' },
          { id: 'seconds', answer: '3600', placeholder: 'seconds' }
        ],
        after: '',
        hint: 'Use the Redis SET expiration option followed by the number of seconds.',
        explanation:
          'SET session:42 "active" EX 3600 stores the value and makes it expire after 3600 seconds.'
      },
      {
        id: 'redis-debug',
        type: 'debug',
        label: 'Fix the Error',
        story: 'NullLord changed a hash-reading command into an invalid form.',
        question: 'The player wants to read the field name from a Redis hash called user:42. Which fix is correct?',
        brokenCode: 'GET user:42 name',
        options: [
          'HGET user:42 name',
          'GET name FROM user:42',
          'MATCH (user:42)-[:name]->(value)',
          'SELECT name FROM user:42'
        ],
        answer: 0,
        explanation:
          'GET reads a string value by key. HGET reads one field from a Redis hash.'
      }
    ]
  },
  {
    id: 'mongodb',
    order: 1,
    name: 'MongoDB',
    townName: 'Document Town',
    subtitle: 'Documents, collections, embedding, references, and query filters',
    icon: '🌲',
    color: '#39e58c',
    accent: '#5fffd7',
    mission:
      'The living documents of the forest lost their structure. Restore the archive trees by identifying good document modeling choices and repairing MongoDB queries.',
    crystal: 'Emerald Document Crystal',
    notes: [
      'MongoDB stores data as flexible JSON-like documents inside collections.',
      'Embedding is useful when related data is usually read together and has a bounded size.',
      'Referencing is useful when data grows independently, is shared, or would create repeated large documents.',
      'MongoDB query operators use a dollar sign, such as $gte, $in, and $set.'
    ],
    island: 'mongo',
    challenges: [
      {
        id: 'mongo-mcq',
        type: 'mcq',
        label: 'Choose the Right Answer',
        story: 'A document tree asks how to store small comments that are always loaded with an article.',
        question: 'When is embedding data inside a MongoDB document usually a good choice?',
        options: [
          'When the related data is commonly read together and does not grow without limit',
          'When every field must be normalized into a separate table',
          'When the data must only be queried with SQL joins',
          'When relationships are unknown and never accessed together'
        ],
        answer: 0,
        explanation:
          'Embedding works well for closely related data that is often fetched together, such as an address inside a user profile.'
      },
      {
        id: 'mongo-drag',
        type: 'drag',
        label: 'Glide & Match',
        story: 'The forest labels were mixed. Place each concept on the correct branch.',
        question: 'Match each MongoDB concept with its meaning.',
        pairs: [
          { id: 'collection', term: 'Collection', target: 'group of related documents' },
          { id: 'document', term: 'Document', target: 'JSON-like data record' },
          { id: 'field', term: 'Field', target: 'named value inside a document' },
          { id: 'index', term: 'Index', target: 'structure that helps queries run faster' }
        ],
        explanation:
          'MongoDB uses collections and documents instead of relational tables and rows.'
      },
      {
        id: 'mongo-code',
        type: 'code',
        label: 'Code Completion',
        story: 'Complete the filter rune to find paid orders with a high total.',
        question: 'Complete this MongoDB query to find paid orders with total greater than or equal to 100.',
        before: 'db.orders.find({ status: "paid", total: { ',
        blanks: [
          { id: 'operator', answer: '$gte', placeholder: 'operator' },
          { id: 'value', answer: '100', placeholder: 'value' }
        ],
        after: ' } })',
        hint: 'MongoDB comparison operators start with $.',
        explanation:
          'The $gte operator means greater than or equal to.'
      },
      {
        id: 'mongo-debug',
        type: 'debug',
        label: 'Fix the Error',
        story: 'NullLord removed a dollar sign from the query spell.',
        question: 'Which correction fixes the MongoDB query operator?',
        brokenCode: 'db.users.find({ age: { gte: 18 } })',
        options: [
          'db.users.find({ age: { $gte: 18 } })',
          'db.users.find({ age: >= 18 })',
          'db.users.find(age $gte 18)',
          'SELECT * FROM users WHERE age >= 18'
        ],
        answer: 0,
        explanation:
          'MongoDB comparison operators use a dollar sign, so gte must be written as $gte.'
      }
    ]
  },
  {
    id: 'cassandra',
    order: 2,
    name: 'Cassandra',
    townName: 'Wide-Column Town',
    subtitle: 'Wide-column modeling, partition keys, clustering columns, and distribution',
    icon: '🏛️',
    color: '#ffe08a',
    accent: '#6ae8ff',
    mission:
      'The temple columns stored huge records across many machines. NullLord shattered the partition stones. Rebuild them by thinking in distributed, query-first design.',
    crystal: 'Golden Column Crystal',
    notes: [
      'Cassandra is a wide-column distributed database designed for large-scale availability and write-heavy workloads.',
      'The partition key decides where rows are distributed in the cluster.',
      'Clustering columns control the order of rows inside a partition.',
      'Cassandra modeling is query-first: design tables around the queries you need to run.'
    ],
    island: 'cassandra',
    challenges: [
      {
        id: 'cass-mcq',
        type: 'mcq',
        label: 'Choose the Right Answer',
        story: 'The temple asks which stone decides where data lives in the cluster.',
        question: 'In Cassandra, why is the partition key so important?',
        options: [
          'It determines how data is distributed across nodes and which partition stores the row',
          'It makes Cassandra behave exactly like a relational join table',
          'It disables replication to save memory',
          'It stores only images and binary files'
        ],
        answer: 0,
        explanation:
          'The partition key is central to Cassandra performance because it affects distribution and query access.'
      },
      {
        id: 'cass-drag',
        type: 'drag',
        label: 'Glide & Match',
        story: 'The temple inscriptions are scattered. Match each Cassandra term to its role.',
        question: 'Match each Cassandra concept with its meaning.',
        pairs: [
          { id: 'partition', term: 'Partition key', target: 'chooses the data partition and node distribution' },
          { id: 'cluster', term: 'Clustering column', target: 'orders rows inside a partition' },
          { id: 'replication', term: 'Replication factor', target: 'number of copies stored in the cluster' },
          { id: 'cql', term: 'CQL', target: 'query language used with Cassandra' }
        ],
        explanation:
          'Cassandra has SQL-like syntax, but its modeling rules are based on distribution and query access.'
      },
      {
        id: 'cass-code',
        type: 'code',
        label: 'Code Completion',
        story: 'Rebuild the primary key that groups events by user and sorts them by time.',
        question: 'Complete the Cassandra PRIMARY KEY for a table queried by user_id and ordered by created_at.',
        before: 'PRIMARY KEY ((',
        blanks: [
          { id: 'partition', answer: 'user_id', placeholder: 'partition key', suffix: '), ' },
          { id: 'cluster', answer: 'created_at', placeholder: 'clustering column' }
        ],
        after: ')',
        hint: 'Use a composite primary key: ((partition_key), clustering_column).',
        explanation:
          'PRIMARY KEY ((user_id), created_at) makes user_id the partition key and created_at the clustering column.'
      },
      {
        id: 'cass-debug',
        type: 'debug',
        label: 'Fix the Error',
        story: 'A query rune tries to search a large table without using its partition key.',
        question: 'For a Cassandra table designed with user_id as the partition key, which query is safer and more aligned with Cassandra modeling?',
        brokenCode: "SELECT * FROM events WHERE status = 'DONE';",
        options: [
          "SELECT * FROM events_by_user WHERE user_id = 'u7';",
          "SELECT * FROM events WHERE status != 'DONE';",
          'JOIN events WITH users ON user_id;',
          'MATCH (u)-[:HAS_EVENT]->(e) RETURN e'
        ],
        answer: 0,
        explanation:
          'Cassandra queries should be designed around partition keys. Searching by a non-key column on a huge table is usually a poor model.'
      }
    ]
  },
  {
    id: 'neo4j',
    order: 3,
    name: 'Neo4j',
    townName: 'Graph Town',
    subtitle: 'Nodes, relationships, labels, properties, and Cypher traversal',
    icon: '🌐',
    color: '#b88cff',
    accent: '#61f2ff',
    mission:
      'Graph Nexus City used to glow with relationship lines between towers. NullLord cut the edges and isolated every node. Restore the network by reasoning through graph patterns.',
    crystal: 'Sapphire Graph Crystal',
    notes: [
      'Neo4j is a graph database that stores data as nodes and relationships.',
      'Relationships are first-class parts of the model and can have types and properties.',
      'Cypher uses pattern matching, such as MATCH (a)-[:KNOWS]->(b).',
      'Graph databases are useful when relationships and traversals are central to the problem.'
    ],
    island: 'neo4j',
    challenges: [
      {
        id: 'neo-mcq',
        type: 'mcq',
        label: 'Choose the Right Answer',
        story: 'A city tower asks when a graph model is the strongest choice.',
        question: 'Neo4j is especially useful when the application needs to:',
        options: [
          'explore relationships and paths between connected entities',
          'store only temporary key-value cache entries',
          'avoid modeling relationships completely',
          'store fixed rows only with strict relational joins'
        ],
        answer: 0,
        explanation:
          'Graph databases shine when connections, paths, and relationship traversal are important.'
      },
      {
        id: 'neo-drag',
        type: 'drag',
        label: 'Glide & Match',
        story: 'Reconnect the graph symbols to their meaning.',
        question: 'Match each Neo4j concept with its role.',
        pairs: [
          { id: 'node', term: 'Node', target: 'entity such as a User or Product' },
          { id: 'relationship', term: 'Relationship', target: 'connection between two nodes' },
          { id: 'label', term: 'Label', target: 'category assigned to a node' },
          { id: 'property', term: 'Property', target: 'key-value detail stored on a node or relationship' }
        ],
        explanation:
          'Neo4j models connected data using nodes, relationships, labels, and properties.'
      },
      {
        id: 'neo-code',
        type: 'code',
        label: 'Code Completion',
        story: 'Complete the Cypher bridge from users to products.',
        question: 'Complete the Cypher query that returns products bought by users.',
        before: 'MATCH (u:User)-[:',
        blanks: [
          { id: 'rel', answer: 'BOUGHT', placeholder: 'relationship', suffix: ']->(p:Product) RETURN ' },
          { id: 'return', answer: 'p.name', placeholder: 'return value' }
        ],
        after: '',
        hint: 'Use the relationship type and return the product name.',
        explanation:
          'MATCH (u:User)-[:BOUGHT]->(p:Product) RETURN p.name follows BOUGHT relationships to Product nodes.'
      },
      {
        id: 'neo-debug',
        type: 'debug',
        label: 'Fix the Error',
        story: 'NullLord broke the direction and type of a relationship query.',
        question: 'Which Cypher query correctly finds movies directed by a director named Lina?',
        brokenCode: "MATCH (d:Director)(m:Movie) WHERE d.name = 'Lina' RETURN m",
        options: [
          "MATCH (d:Director)-[:DIRECTED]->(m:Movie) WHERE d.name = 'Lina' RETURN m",
          "MATCH Director JOIN Movie ON DIRECTED WHERE name = 'Lina'",
          "GET d:Director -> m:Movie WHERE d.name = 'Lina'",
          "SELECT m FROM Movie m WHERE Director.name = 'Lina'"
        ],
        answer: 0,
        explanation:
          'Cypher uses graph patterns. The relationship pattern -[:DIRECTED]-> connects the director node to movie nodes.'
      }
    ]
  }
];

export const finalBoss = {
  id: 'boss',
  name: 'NullLord Core',
  townName: 'The Corruption Core',
  subtitle: 'Final mixed recovery protocol',
  icon: '🟣',
  color: '#ff4d9d',
  accent: '#8bf6ff',
  mission:
    'All towns are glowing again, but NullLord still hides inside the Corruption Core. Complete the final mixed protocol to seal the breach.',
  crystal: 'DataLand Restored',
  notes: [
    'Review the difference between key-value, document, wide-column, and graph databases.',
    'Choose the database model based on access patterns and the shape of the data.',
    'Redis is fast for cache/key-value needs; MongoDB is flexible for documents; Cassandra scales distributed wide-column workloads; Neo4j focuses on relationships.'
  ],
  challenges: [
    {
      id: 'boss-mcq',
      type: 'mcq',
      label: 'Choose the Right Answer',
      story: 'NullLord disguises database models. Identify the best fit.',
      question: 'A recommendation system must explore paths such as users → products → categories → similar users. Which NoSQL model fits best?',
      options: ['Graph database', 'Key-value cache only', 'Flat file storage', 'Single counter in Redis'],
      answer: 0,
      explanation: 'Relationship traversal is a graph strength, making Neo4j-like databases a strong fit.'
    },
    {
      id: 'boss-drag',
      type: 'drag',
      label: 'Glide & Match',
      story: 'Match every restored town to its strongest use case.',
      question: 'Match each database type with a good use case.',
      pairs: [
        { id: 'redis', term: 'Redis', target: 'temporary sessions and fast cache' },
        { id: 'mongo', term: 'MongoDB', target: 'flexible product documents' },
        { id: 'cass', term: 'Cassandra', target: 'large distributed time-series writes' },
        { id: 'neo', term: 'Neo4j', target: 'friend-of-friend relationship traversal' }
      ],
      explanation: 'Different NoSQL databases solve different modeling and access-pattern problems.'
    },
    {
      id: 'boss-code',
      type: 'code',
      label: 'Code Completion',
      story: 'The final query needs a MongoDB operator and a Neo4j relationship idea.',
      question: 'Complete the MongoDB filter for active users with score at least 80.',
      before: 'db.users.find({ active: true, score: { ',
      blanks: [
        { id: 'op', answer: '$gte', placeholder: 'operator' },
        { id: 'score', answer: '80', placeholder: 'score' }
      ],
      after: ' } })',
      hint: 'Greater than or equal in MongoDB starts with $.',
      explanation: '$gte means greater than or equal to.'
    },
    {
      id: 'boss-debug',
      type: 'debug',
      label: 'Fix the Error',
      story: 'NullLord mixes SQL, Redis, and Cypher. Pick the valid graph spell.',
      question: 'Which query correctly follows a KNOWS relationship in Cypher?',
      brokenCode: 'SELECT * FROM Person JOIN Person ON KNOWS',
      options: [
        'MATCH (a:Person)-[:KNOWS]->(b:Person) RETURN a, b',
        'GET Person KNOWS Person',
        'db.people.find({ KNOWS: true })',
        'HGET Person KNOWS'
      ],
      answer: 0,
      explanation: 'Cypher represents graph traversals with node and relationship patterns.'
    }
  ]
};
