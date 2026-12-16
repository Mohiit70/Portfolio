// Each event belongs to one response. Its sequence number survives retries.
type Chunk = readonly [sequence: number, text: string];
type Scenario = {
  name: string;
  events: Chunk[];
  expected: string;
  reason: string;
};
export const cases: Scenario[] = [
  {
    name: "Ordered stream",
    events: [
      [0, "Hello"],
      [1, ", "],
      [2, "world"],
    ],
    expected: "Hello, world",
    reason: "Each chunk arrives once, in order.",
  },
  {
    name: "Reconnect replay",
    events: [
      [0, "return "],
      [1, "x"],
      [1, "x"],
      [2, ";"],
    ],
    expected: "return x;",
    reason:
      "The server replayed event 1 after a reconnect. Count that event only once.",
  },
  {
    name: "Repeated code",
    events: [
      [0, "i"],
      [1, "+"],
      [2, "+"],
      [3, ";"],
    ],
    expected: "i++;",
    reason:
      "The two plus signs have different IDs. Dropping one turns a valid increment into invalid JavaScript.",
  },
  {
    name: "Late arrival",
    events: [
      [0, "return "],
      [2, "b"],
      [1, "a + "],
      [3, ";"],
    ],
    expected: "return a + b;",
    reason:
      "Event 2 arrived before event 1. Sequence numbers preserve the intended order.",
  },
  {
    name: "Replay after a gap",
    events: [
      [0, "say("],
      [1, "name"],
      [2, ")"],
      [1, "name"],
    ],
    expected: "say(name)",
    reason:
      "A replay can arrive several events later. Comparing only adjacent chunks misses it.",
  },
  {
    name: "Conflicting replay",
    events: [
      [0, "let "],
      [1, "x"],
      [1, "y"],
    ],
    expected: "[conflict]",
    reason:
      "One ID carries two different payloads. Reject the stream instead of silently choosing a value.",
  },
  {
    name: "Missing chunk",
    events: [
      [0, "if ("],
      [2, ")"],
    ],
    expected: "[incomplete]",
    reason:
      "At the end of the stream, a missing sequence number means the output is incomplete.",
  },
  {
    name: "Repeated whitespace",
    events: [
      [0, "if ok:\n"],
      [1, "  "],
      [2, "  "],
      [3, "run()"],
    ],
    expected: "if ok:\n    run()",
    reason: "Two distinct indentation chunks must preserve all four spaces.",
  },
];

export const strategies = [
  {
    name: "Append all",
    description: "Append chunks in arrival order.",
    run: (events: Chunk[]) => events.map(([, text]) => text).join(""),
  },
  {
    name: "Filter text",
    description: "Skip text identical to the previous chunk.",
    run: (events: Chunk[]) =>
      events
        .filter(([, text], i) => text !== events[i - 1]?.[1])
        .map(([, text]) => text)
        .join(""),
  },
  {
    name: "Sequence IDs",
    description:
      "Group by event ID, check for conflicts, then assemble in order.",
    run: (events: Chunk[]) => {
      const chunks = new Map<number, string>();
      for (const [id, text] of events) {
        if (chunks.has(id) && chunks.get(id) !== text) return "[conflict]";
        chunks.set(id, text);
      }
      let output = "";
      for (let n = 0; n < chunks.size; n++) {
        if (!chunks.has(n)) return "[incomplete]";
        output += chunks.get(n);
      }
      return output;
    },
  },
];

export function evaluate(index: number) {
  return cases.map((test) => {
    const actual = strategies[index].run(test.events);
    return { ...test, actual, passed: actual === test.expected };
  });
}
