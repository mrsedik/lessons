/* ============================================================
   Mr Sedik — lesson games
   A game is not a test: the child does the steps by hand
   (tap the tens digit, cross it out, add ten, then subtract).
   Loaded after app.js; uses the same S state and CSS tokens.
   ============================================================ */

/* ---------- game definitions (one per lesson) ---------- */

var GAME_DEFS = {
  "u9tens-lab": {
    "title": "Tens Lab",
    "lessonId": "ls_b9b574400c",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Find the tens and the ones in each number. 8 questions with a timer.",
    "cheer": "Place value star!",
    "rounds": [
      {
        "data": "34",
        "q": "In 34, what is the tens digit?",
        "opts": [
          "3",
          "4",
          "30"
        ],
        "correct": 0,
        "why": "The 3 is in the tens place, so 34 has 3 tens (30)."
      },
      {
        "data": "34",
        "q": "In 34, what is the ones digit?",
        "opts": [
          "4",
          "3",
          "34"
        ],
        "correct": 0,
        "why": "The 4 is in the ones place."
      },
      {
        "data": "34 = 30 + ?",
        "q": "34 is 3 tens and how many ones?",
        "opts": [
          "4",
          "3",
          "34"
        ],
        "correct": 0,
        "why": "34 = 30 + 4, so there are 4 ones."
      },
      {
        "data": "58",
        "q": "What is the 5 in 58 worth?",
        "opts": [
          "50",
          "5",
          "8"
        ],
        "correct": 0,
        "why": "The 5 is in the tens place, so it is worth 50."
      },
      {
        "data": "7 tens and 2 ones",
        "q": "Which number is 7 tens and 2 ones?",
        "opts": [
          "72",
          "27",
          "70"
        ],
        "correct": 0,
        "why": "7 tens = 70, plus 2 ones = 72."
      },
      {
        "data": "46",
        "q": "Which digit is in the ones place of 46?",
        "opts": [
          "6",
          "4",
          "0"
        ],
        "correct": 0,
        "why": "The 6 is in the ones place; the 4 is the tens."
      },
      {
        "data": "90 + 3",
        "q": "What number is 9 tens and 3 ones?",
        "opts": [
          "93",
          "39",
          "903"
        ],
        "correct": 0,
        "why": "90 + 3 = 93."
      },
      {
        "data": "25",
        "q": "Which one is the same as 25?",
        "opts": [
          "2 tens and 5 ones",
          "5 tens and 2 ones",
          "2 tens and 5 tens"
        ],
        "correct": 0,
        "why": "25 has 2 tens (20) and 5 ones."
      }
    ]
  },
  "u9maketens-lab": {
    "title": "Make Tens Lab",
    "lessonId": "ls_fc4ab3a846",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Count in tens and ones, then say the number. 8 questions with a timer.",
    "cheer": "Tens and ones champion!",
    "rounds": [
      {
        "data": "3 tens",
        "q": "3 tens is how many?",
        "opts": [
          "30",
          "13",
          "3"
        ],
        "correct": 0,
        "why": "Each ten is 10, so 3 tens = 30."
      },
      {
        "data": "4 tens and 6 ones",
        "q": "Which number is 4 tens and 6 ones?",
        "opts": [
          "46",
          "64",
          "40"
        ],
        "correct": 0,
        "why": "4 tens = 40, plus 6 ones = 46."
      },
      {
        "data": "20 + 7",
        "q": "20 + 7 = ?",
        "opts": [
          "27",
          "207",
          "72"
        ],
        "correct": 0,
        "why": "20 + 7 = 27."
      },
      {
        "data": "5 tens and 0 ones",
        "q": "Which number is 5 tens and 0 ones?",
        "opts": [
          "50",
          "5",
          "05"
        ],
        "correct": 0,
        "why": "5 tens = 50, and no ones, so 50."
      },
      {
        "data": "10, 20, 30, ?",
        "q": "Counting in tens, what comes next?",
        "opts": [
          "40",
          "35",
          "31"
        ],
        "correct": 0,
        "why": "Add ten each time: 10, 20, 30, 40."
      },
      {
        "data": "60, 70, ?, 90",
        "q": "Which number is missing?",
        "opts": [
          "80",
          "75",
          "100"
        ],
        "correct": 0,
        "why": "60, 70, 80, 90: the missing number is 80."
      },
      {
        "data": "8 tens and 3 ones",
        "q": "Which number is 8 tens and 3 ones?",
        "opts": [
          "83",
          "38",
          "80"
        ],
        "correct": 0,
        "why": "8 tens = 80, plus 3 ones = 83."
      },
      {
        "data": "70 + 9",
        "q": "70 + 9 = ?",
        "opts": [
          "79",
          "97",
          "709"
        ],
        "correct": 0,
        "why": "70 + 9 = 79."
      }
    ]
  },
  "u9fives-lab": {
    "title": "Fives Lab",
    "lessonId": "ls_fd0a7d5664",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Count in fives and find what comes next. 8 questions with a timer.",
    "cheer": "Fives star!",
    "rounds": [
      {
        "data": "5, 10, 15, ?",
        "q": "Counting in fives, what comes next?",
        "opts": [
          "20",
          "16",
          "25"
        ],
        "correct": 0,
        "why": "Add five: 15 + 5 = 20."
      },
      {
        "data": "20, 25, 30, ?",
        "q": "What comes next?",
        "opts": [
          "35",
          "31",
          "40"
        ],
        "correct": 0,
        "why": "30 + 5 = 35."
      },
      {
        "data": "40",
        "q": "How many fives make 40?",
        "opts": [
          "8",
          "5",
          "4"
        ],
        "correct": 0,
        "why": "5, 10, 15, 20, 25, 30, 35, 40: that is 8 fives."
      },
      {
        "data": "40, 45, 50, ?",
        "q": "What comes next?",
        "opts": [
          "55",
          "51",
          "60"
        ],
        "correct": 0,
        "why": "50 + 5 = 55."
      },
      {
        "data": "55, 60, ?",
        "q": "What comes next counting in fives?",
        "opts": [
          "65",
          "61",
          "70"
        ],
        "correct": 0,
        "why": "60 + 5 = 65."
      },
      {
        "data": "32",
        "q": "Do we say 32 when we count in fives?",
        "opts": [
          "No",
          "Yes",
          "Only at the start"
        ],
        "correct": 0,
        "why": "Counting in fives gives 30, 35, 40 … so 32 is skipped."
      },
      {
        "data": "10, 15, ?, 25",
        "q": "Which number is missing?",
        "opts": [
          "20",
          "21",
          "30"
        ],
        "correct": 0,
        "why": "10, 15, 20, 25: the missing number is 20."
      },
      {
        "data": "25",
        "q": "How many fives are in 25?",
        "opts": [
          "5",
          "4",
          "6"
        ],
        "correct": 0,
        "why": "5 + 5 + 5 + 5 + 5 = 25, so 5 fives."
      }
    ]
  },
  "u9twos-lab": {
    "title": "Twos Lab",
    "lessonId": "ls_70df040f38",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Count in twos and spot even and odd numbers. 8 questions with a timer.",
    "cheer": "Even and odd star!",
    "rounds": [
      {
        "data": "2, 4, 6, ?",
        "q": "Counting in twos, what comes next?",
        "opts": [
          "8",
          "7",
          "10"
        ],
        "correct": 0,
        "why": "6 + 2 = 8."
      },
      {
        "data": "8, 7, 9",
        "q": "Which one is even?",
        "opts": [
          "8",
          "7",
          "9"
        ],
        "correct": 0,
        "why": "8 can be split into two equal groups, so it is even."
      },
      {
        "data": "5, 6, 10",
        "q": "Which one is odd?",
        "opts": [
          "5",
          "6",
          "10"
        ],
        "correct": 0,
        "why": "5 ends in 5, so it is odd."
      },
      {
        "data": "even numbers",
        "q": "An even number ends in …",
        "opts": [
          "0, 2, 4, 6 or 8",
          "1, 3, 5, 7 or 9",
          "only 5"
        ],
        "correct": 0,
        "why": "Even numbers end in 0, 2, 4, 6 or 8."
      },
      {
        "data": "14, 16, 18, ?",
        "q": "What comes next?",
        "opts": [
          "20",
          "19",
          "21"
        ],
        "correct": 0,
        "why": "18 + 2 = 20."
      },
      {
        "data": "23",
        "q": "Is 23 even or odd?",
        "opts": [
          "Odd",
          "Even",
          "Both"
        ],
        "correct": 0,
        "why": "23 ends in 3, so it is odd."
      },
      {
        "data": "18",
        "q": "How many twos make 18?",
        "opts": [
          "9",
          "8",
          "18"
        ],
        "correct": 0,
        "why": "2, 4, 6, 8, 10, 12, 14, 16, 18: that is 9 twos."
      },
      {
        "data": "21, 23, 25, ?",
        "q": "What comes next?",
        "opts": [
          "27",
          "26",
          "24"
        ],
        "correct": 0,
        "why": "These are odd numbers, add two: 25 + 2 = 27."
      }
    ]
  },
  "u9patterns-lab": {
    "title": "Patterns Lab",
    "lessonId": "ls_8c2232c70b",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Find the rule, then say what comes next. 8 questions with a timer.",
    "cheer": "Pattern detective!",
    "rounds": [
      {
        "data": "5, 10, 15, 20, ?",
        "q": "What comes next?",
        "opts": [
          "25",
          "21",
          "30"
        ],
        "correct": 0,
        "why": "The rule is add 5, so 20 + 5 = 25."
      },
      {
        "data": "40, 35, 30, ?",
        "q": "What comes next?",
        "opts": [
          "25",
          "26",
          "20"
        ],
        "correct": 0,
        "why": "The rule is subtract 5, so 30 - 5 = 25."
      },
      {
        "data": "11, 21, 31, ?",
        "q": "What comes next?",
        "opts": [
          "41",
          "32",
          "51"
        ],
        "correct": 0,
        "why": "The rule is add 10, so 31 + 10 = 41."
      },
      {
        "data": "18, 16, 14, ?",
        "q": "What comes next?",
        "opts": [
          "12",
          "13",
          "10"
        ],
        "correct": 0,
        "why": "The rule is subtract 2, so 14 - 2 = 12."
      },
      {
        "data": "2, 4, 8, 16, ?",
        "q": "What comes next?",
        "opts": [
          "32",
          "24",
          "20"
        ],
        "correct": 0,
        "why": "Each number doubles: 16 + 16 = 32."
      },
      {
        "data": "Rule: add 10",
        "q": "7, 17, 27, ?",
        "opts": [
          "37",
          "28",
          "47"
        ],
        "correct": 0,
        "why": "27 + 10 = 37."
      },
      {
        "data": "Rule: subtract 5",
        "q": "45, 40, 35, ?",
        "opts": [
          "30",
          "31",
          "25"
        ],
        "correct": 0,
        "why": "35 - 5 = 30."
      },
      {
        "data": "3, 6, 9, 12, ?",
        "q": "What comes next?",
        "opts": [
          "15",
          "13",
          "18"
        ],
        "correct": 0,
        "why": "The rule is add 3, so 12 + 3 = 15."
      }
    ]
  },
  "u9factor-lab": {
    "title": "Factor Lab",
    "lessonId": "ls_ba912fcf26",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Find the factor pair, the missing factor or the multiple. 8 questions with a timer.",
    "cheer": "Factor star!",
    "rounds": [
      {
        "data": "35 → 5 and ?",
        "q": "What is the other factor of 35?",
        "opts": [
          "7",
          "6",
          "9"
        ],
        "correct": 0,
        "why": "5 × 7 = 35, so the other factor is 7."
      },
      {
        "data": "30 is the multiple. One factor is 6.",
        "q": "30 is the multiple and one factor is 6. What is the other factor?",
        "opts": [
          "4",
          "5",
          "6"
        ],
        "correct": 1,
        "why": "30 ÷ 6 = 5, so the other factor is 5."
      },
      {
        "data": "24 is the multiple. One factor is 8.",
        "q": "24 is the multiple and one factor is 8. What is the other factor?",
        "opts": [
          "3",
          "4",
          "2"
        ],
        "correct": 0,
        "why": "8 × 3 = 24, so the other factor is 3."
      },
      {
        "data": "18 → 3 and ?",
        "q": "What is the other factor of 18?",
        "opts": [
          "5",
          "6",
          "8"
        ],
        "correct": 1,
        "why": "3 × 6 = 18, so the other factor is 6."
      },
      {
        "data": "28 → 4 and ?",
        "q": "What is the other factor of 28?",
        "opts": [
          "6",
          "7",
          "8"
        ],
        "correct": 1,
        "why": "4 × 7 = 28, so the other factor is 7."
      },
      {
        "data": "42 and the number 4",
        "q": "Is 42 a multiple of 4?",
        "opts": [
          "Yes",
          "No",
          "Only when you round"
        ],
        "correct": 1,
        "why": "42 ÷ 4 = 10 remainder 2, so 42 is not a multiple of 4."
      },
      {
        "data": "56 and the number 8",
        "q": "Is 56 a multiple of 8?",
        "opts": [
          "No",
          "Yes",
          "Only with a remainder"
        ],
        "correct": 1,
        "why": "56 ÷ 8 = 7 with no remainder, so yes."
      },
      {
        "data": "90 → 10 and ?",
        "q": "What is the other factor of 90?",
        "opts": [
          "8",
          "9",
          "10"
        ],
        "correct": 1,
        "why": "10 × 9 = 90, so the other factor is 9."
      }
    ]
  },
  "u9evenodd-lab": {
    "title": "Even Odd Lab",
    "lessonId": "ls_2b1ac92e14",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Decide if the answer is even or odd, then check yourself. 8 questions with a timer.",
    "cheer": "Even odd star!",
    "rounds": [
      {
        "data": "10 − 4",
        "q": "Work out 10 − 4. Is the answer even or odd?",
        "opts": [
          "even",
          "odd",
          "both"
        ],
        "correct": 0,
        "why": "10 − 4 = 6, and 6 is even."
      },
      {
        "data": "10 − 3",
        "q": "Work out 10 − 3. Is the answer even or odd?",
        "opts": [
          "even",
          "odd",
          "cannot tell"
        ],
        "correct": 1,
        "why": "10 − 3 = 7, and 7 is odd."
      },
      {
        "data": "6 + 3",
        "q": "Work out 6 + 3. Is the answer even or odd?",
        "opts": [
          "odd",
          "even",
          "both"
        ],
        "correct": 0,
        "why": "6 + 3 = 9, and 9 is odd."
      },
      {
        "data": "even + even",
        "q": "An even number plus an even number: what kind of answer?",
        "opts": [
          "odd",
          "even",
          "it depends"
        ],
        "correct": 1,
        "why": "Two even numbers add to an even number: 4 + 6 = 10."
      },
      {
        "data": "odd + odd",
        "q": "An odd number plus an odd number: what kind of answer?",
        "opts": [
          "even",
          "odd",
          "it depends"
        ],
        "correct": 0,
        "why": "Two odd numbers add to an even number: 3 + 5 = 8."
      },
      {
        "data": "63 − 24",
        "q": "Work out 63 − 24. Is the answer even or odd?",
        "opts": [
          "even",
          "odd",
          "cannot tell"
        ],
        "correct": 1,
        "why": "63 − 24 = 39, and 39 is odd."
      },
      {
        "data": "144 − 78",
        "q": "Work out 144 − 78. Is the answer even or odd?",
        "opts": [
          "odd",
          "even",
          "cannot tell"
        ],
        "correct": 1,
        "why": "144 − 78 = 66, and 66 is even."
      },
      {
        "data": "268 − 135",
        "q": "Work out 268 − 135. Is the answer even or odd?",
        "opts": [
          "even",
          "odd",
          "both"
        ],
        "correct": 1,
        "why": "268 − 135 = 133, and 133 is odd."
      }
    ]
  },
  "u9seq-lab": {
    "title": "Sequence Lab",
    "lessonId": "ls_48d37f6684",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Read the sequence, find the rule, then give the next term. 8 questions with a timer.",
    "cheer": "Sequence star!",
    "rounds": [
      {
        "data": "22, 17, 12, 7, …",
        "q": "What is the term-to-term rule?",
        "opts": [
          "subtract 5",
          "add 5",
          "divide by 2"
        ],
        "correct": 0,
        "why": "22 − 5 = 17 and 17 − 5 = 12, so the rule is subtract 5."
      },
      {
        "data": "22, 17, 12, 7, …",
        "q": "Rule: subtract 5. What is the next term?",
        "opts": [
          "2",
          "3",
          "5"
        ],
        "correct": 0,
        "why": "7 − 5 = 2."
      },
      {
        "data": "3, 6, 12, 24, …",
        "q": "Rule: multiply by 2. What is the next term?",
        "opts": [
          "36",
          "48",
          "96"
        ],
        "correct": 1,
        "why": "The rule is multiply by 2, so 24 × 2 = 48."
      },
      {
        "data": "25, 30, 35, 40, …",
        "q": "Rule: add 5. What is the next term?",
        "opts": [
          "45",
          "44",
          "50"
        ],
        "correct": 0,
        "why": "The rule is add 5, so 40 + 5 = 45."
      },
      {
        "data": "160, 80, 40, …",
        "q": "Rule: divide by 2. What is the next term?",
        "opts": [
          "20",
          "30",
          "10"
        ],
        "correct": 0,
        "why": "The rule is divide by 2, so 40 ÷ 2 = 20."
      },
      {
        "data": "−16, −12, −8, −4, …",
        "q": "What is the term-to-term rule?",
        "opts": [
          "add 4",
          "subtract 4",
          "multiply by 2"
        ],
        "correct": 0,
        "why": "Each term goes up by 4."
      },
      {
        "data": "11, 31, 51, 71, …",
        "q": "Rule: add 20. What is the next term?",
        "opts": [
          "91",
          "81",
          "101"
        ],
        "correct": 0,
        "why": "The rule is add 20, so 71 + 20 = 91."
      },
      {
        "data": "95, 90, 85, 80, …",
        "q": "Will this sequence reach 0?",
        "opts": [
          "Yes",
          "No",
          "Only if it stops at 5"
        ],
        "correct": 0,
        "why": "Subtract 5 each time: 95, 90, … 5, 0. It lands on 0."
      }
    ]
  },
  'borrowing-lab': {
    title: 'Borrowing Lab',
    lessonId: 'ls_577e334f63',
    intro: 'Borrow ten, then take away.',
    rounds: [
      {
        a: 45, b: 17, borrow: true,
        ones: 5, newOnes: 15, onesQ: 'What is 15 - 7?', onesOpts: ['9', '8', '7'], onesCorrect: 1,
        tens: 4, newTens: 3, tensQ: 'What is 3 - 1?', tensOpts: ['2', '3', '1'], tensCorrect: 0,
        answer: 28
      },
      {
        a: 58, b: 24, borrow: false,
        ones: 8, newOnes: 8, onesQ: 'What is 8 - 4?', onesOpts: ['3', '4', '5'], onesCorrect: 1,
        tens: 5, newTens: 5, tensQ: 'What is 5 - 2?', tensOpts: ['4', '2', '3'], tensCorrect: 2,
        answer: 34
      },
      {
        a: 63, b: 28, borrow: true,
        ones: 3, newOnes: 13, onesQ: 'What is 13 - 8?', onesOpts: ['6', '5', '4'], onesCorrect: 1,
        tens: 6, newTens: 5, tensQ: 'What is 5 - 2?', tensOpts: ['3', '2', '4'], tensCorrect: 0,
        answer: 35
      },
      {
        a: 72, b: 45, borrow: true,
        ones: 2, newOnes: 12, onesQ: 'What is 12 - 5?', onesOpts: ['8', '7', '6'], onesCorrect: 1,
        tens: 7, newTens: 6, tensQ: 'What is 6 - 4?', tensOpts: ['3', '2', '1'], tensCorrect: 1,
        answer: 27
      }
    ]
  },
  "shapes-lab": {
    title: "Shapes Lab",
    lessonId: "ls_5916106621",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Flat or solid? Faces, edges and corners.",
    cheer: "Shape star!",
    rounds: [
      { q: "Which one is a solid (3D) shape?", opts: ["circle", "cube", "square"], correct: 1,
        why: "A cube takes up space. A circle and a square are flat." },
      { q: "Which one is flat (2D)?", opts: ["ball", "box", "triangle"], correct: 2,
        why: "A triangle is flat. A ball and a box are solid." },
      { data: "Shape: a cube", q: "How many faces does it have?", opts: ["4", "6", "8"], correct: 1,
        why: "A cube has 6 square faces." },
      { data: "Shape: a cube", q: "How many corners does it have?", opts: ["6", "8", "12"], correct: 1,
        why: "A cube has 8 corners." },
      { data: "Shape: a cube", q: "How many edges does it have?", opts: ["8", "10", "12"], correct: 2,
        why: "A cube has 12 edges." },
      { data: "Shape: a triangle", q: "How many sides does it have?", opts: ["3", "4", "5"], correct: 0,
        why: "A triangle has 3 sides and 3 corners." },
      { data: "Shape: a circle", q: "How many corners does it have?", opts: ["0", "1", "2"], correct: 0,
        why: "A circle is round, so it has no corners." },
      { data: "Shapes: a cube, a cylinder, a sphere", q: "Which one has 2 flat faces and can roll?", opts: ["cube", "cylinder", "sphere"], correct: 1,
        why: "A cylinder has 2 flat faces and a curved side, so it rolls." },
      { data: "Shape: a square pyramid", q: "How many faces does it have?", opts: ["4", "5", "6"], correct: 1,
        why: "A square pyramid has 1 square base and 4 triangles: 5 faces." },
      { data: "Shape: a rectangle", q: "What is true about it?", opts: ["4 sides and 4 corners", "3 sides and 3 corners", "4 sides and 2 corners"], correct: 0,
        why: "A rectangle has 4 sides and 4 corners." }
    ]
  },
  "chance-lab": {
    title: "Chance Lab",
    lessonId: "ls_56de87b991",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Impossible, unlikely, likely or certain?",
    cheer: "Chance star!",
    rounds: [
      { q: "Which word means it can never happen?", opts: ["impossible", "likely", "certain"], correct: 0,
        why: "Impossible means it can never happen." },
      { q: "Which word means it always happens?", opts: ["unlikely", "certain", "impossible"], correct: 1,
        why: "Certain means it always happens." },
      { data: "The sun will come up tomorrow.", q: "Which word fits?", opts: ["certain", "unlikely", "impossible"], correct: 0,
        why: "The sun comes up every day, so it is certain." },
      { data: "You will fly to the moon on a green table.", q: "Which word fits?", opts: ["likely", "impossible", "certain"], correct: 1,
        why: "That can never happen, so it is impossible." },
      { data: "A bag has 5 red cubes and 1 blue cube.", q: "Which colour is more likely?", opts: ["red", "blue", "the same"], correct: 0,
        why: "There are more red cubes, so red is more likely." },
      { data: "Jin has 5 cards: 2 black triangles, 1 black hexagon, 1 black circle, 1 white square.", q: "How many of the 5 cards are black?", opts: ["2 of 5", "4 of 5", "1 of 5"], correct: 1,
        why: "2 triangles + 1 hexagon + 1 circle = 4 black cards." },
      { data: "Jin has 5 cards: 2 black triangles, 1 black hexagon, 1 black circle, 1 white square.", q: "Which is more likely: a triangle or a square?", opts: ["a triangle", "a square", "the same"], correct: 0,
        why: "There are 2 triangles and only 1 square, so a triangle is more likely." },
      { data: "Banko has 4 different cards.", q: "How many possible cards can he pick?", opts: ["3", "4", "5"], correct: 1,
        why: "There are 4 cards, so there are 4 possible cards to pick." },
      { data: "A dot plot shows 1, 1, 2, 3, 3, 3.", q: "How many times was 3 scored?", opts: ["2", "3", "4"], correct: 1,
        why: "The 3 appears three times on the dot plot." },
      { data: "In 10 spins, 6 landed on red and 4 on blue.", q: "Which colour is more likely?", opts: ["red", "blue", "the same"], correct: 0,
        why: "Red came up more often, so red is more likely." }
    ]
  },
  "number-lab": {
    title: "Number Lab",
    lessonId: "ls_3013d623ea",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Big numbers: place value parts.",
    cheer: "Number star!",
    rounds: [
      { data: "Number: 481 953", q: "What is the value of the digit 4?", opts: ["400", "4 000", "400 000"], correct: 2,
        why: "The 4 is in the hundred-thousands place, so it is worth 400 000." },
      { data: "Number: 54 203", q: "What do you add to 50 000 to make 54 203?", opts: ["4 000 + 200 + 3", "400 + 20 + 3", "40 000 + 200 + 3"], correct: 0,
        why: "54 203 = 50 000 + 4 000 + 200 + 3." },
      { data: "Number: 4 375 069", q: "Which digit is in the hundreds place?", opts: ["0", "7", "6"], correct: 0,
        why: "The digits are 4 375 069: the hundreds digit is 0." },
      { data: "Two hundred and fifty thousand, three hundred", q: "Which number is it?", opts: ["250 300", "25 300", "253 000"], correct: 0,
        why: "Two hundred and fifty thousand is 250 000, plus three hundred is 250 300." },
      { data: "Number: 4 942 836", q: "What is the value of the digit 9?", opts: ["9 000", "90 000", "900 000"], correct: 2,
        why: "The 9 is in the hundred-thousands place, so it is worth 900 000." },
      { data: "Number: 254 135", q: "Which digit is in the thousands place?", opts: ["4", "5", "1"], correct: 0,
        why: "254 135: the thousands digit is 4." },
      { data: "232 640 and 2 325 404", q: "Which is greater?", opts: ["232 640", "2 325 404", "the same"], correct: 1,
        why: "2 325 404 has more digits, so it is the greater number." },
      { data: "135 345 and 135 435", q: "135 345 > 135 435. True or false?", opts: ["true", "false"], correct: 1,
        why: "The hundreds digits are 3 and 4, so 135 435 is greater: the statement is false." },
      { data: "Number: 326 400", q: "How many hundreds is that?", opts: ["326", "3 264", "32 640"], correct: 1,
        why: "326 400 / 100 = 3 264, so it is 3 264 hundreds." },
      { data: "four million, nine hundred and forty-two thousand, eight hundred and thirty-six", q: "Which number is it?", opts: ["4 942 836", "494 283", "4 942 863"], correct: 0,
        why: "4 942 836 is four million, nine hundred and forty-two thousand, eight hundred and thirty-six." }
    ]
  },
  "rounding-lab": {
    title: "Rounding Lab",
    lessonId: "ls_b32dc8cb8e",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Round big numbers to the nearest place.",
    cheer: "Rounding star!",
    rounds: [
      { q: "What do you find first when you round a number?", opts: ["the digit in the place you are rounding to", "the biggest digit", "the last digit"], correct: 0,
        why: "First find the digit in the place you are rounding to, then look at the digit on its right." },
      { q: "The digit on the right is 5 or more. What do you do?", opts: ["round up", "keep the digit the same", "change it to zero"], correct: 0,
        why: "5 or more means round up." },
      { q: "The digit on the right is less than 5. What do you do?", opts: ["round up", "keep the digit the same", "add ten"], correct: 1,
        why: "Less than 5 means keep the digit the same." },
      { q: "What do the digits on the right of the place become?", opts: ["the same", "zero", "bigger"], correct: 1,
        why: "They become zero." },
      { data: "Number: 494 283. Round it to the nearest 100 000.", q: "What is the answer?", opts: ["400 000", "490 000", "500 000"], correct: 2,
        why: "The digit on the right of the hundred-thousands is 9, so round up to 500 000." },
      { data: "Number: 494 283. Round it to the nearest 10 000.", q: "What is the answer?", opts: ["490 000", "500 000", "480 000"], correct: 0,
        why: "The digit on the right of the ten-thousands is 4, so keep it: 490 000." },
      { data: "Number: 3 246 358. Round it to the nearest 1 000.", q: "What is the answer?", opts: ["3 246 000", "3 247 000", "3 250 000"], correct: 0,
        why: "The digit on the right of the thousands is 3, so keep it: 3 246 000." },
      { data: "Number: 3 246 358. Round it to the nearest 10 000.", q: "What is the answer?", opts: ["3 240 000", "3 250 000", "3 200 000"], correct: 1,
        why: "The digit on the right of the ten-thousands is 6, so round up: 3 250 000." },
      { data: "Number: 65 324. Round it to the nearest 1 000.", q: "What is the answer?", opts: ["65 000", "66 000", "70 000"], correct: 0,
        why: "The digit on the right of the thousands is 3, so keep it: 65 000." },
      { data: "Number: 273 052. Round it to the nearest 10 000.", q: "What is the answer?", opts: ["270 000", "273 000", "280 000"], correct: 0,
        why: "The digit on the right of the ten-thousands is 3, so keep it: 270 000." }
    ]
  },
  "even-odd-lab": {
    title: "Even Odd Lab",
    lessonId: "ls_7eb6581a9a",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Odd or even? Add and subtract to find out.",
    cheer: "Number star!",
    rounds: [
      { q: "What is left over when you make pairs with an odd number?", opts: ["one left over", "nothing left over", "two left over"], correct: 0,
        why: "An odd number has one left over when you make pairs." },
      { q: "odd + even = ?", opts: ["even", "odd", "the same"], correct: 1,
        why: "An odd number plus an even number is odd: the odd one is left with one over." },
      { data: "7 + 6 = 13", q: "Is 13 odd or even?", opts: ["odd", "even", "both"], correct: 0,
        why: "13 has one left over when you make pairs, so it is odd." },
      { data: "5 + 8 = 13", q: "Why is 13 odd?", opts: ["an even number plus one more", "two odd numbers", "a big number"], correct: 0,
        why: "8 is even and 5 is 4 + 1, so 13 is an even number plus one more." },
      { data: "10 - 4 = 6", q: "Is 6 odd or even?", opts: ["even", "odd", "both"], correct: 0,
        why: "6 makes pairs with nothing left over, so it is even." },
      { data: "10 - 3 = 7", q: "Is 7 odd or even?", opts: ["even", "odd", "neither"], correct: 1,
        why: "7 has one left over, so it is odd." },
      { data: "63 - 24", q: "Is the answer odd or even?", opts: ["odd", "even", "it could be either"], correct: 0,
        why: "63 - 24 = 39. Odd minus even leaves an odd answer." },
      { data: "144 - 78", q: "Is the answer odd or even?", opts: ["odd", "even", "it could be either"], correct: 1,
        why: "144 - 78 = 66. Even minus even leaves an even answer." },
      { data: "87 - 49", q: "Is the answer odd or even?", opts: ["even", "odd", "it could be either"], correct: 0,
        why: "87 - 49 = 38. Odd minus odd leaves an even answer." },
      { data: "268 - 135", q: "Is the answer odd or even?", opts: ["even", "it could be either", "odd"], correct: 2,
        why: "268 - 135 = 133. Even minus odd leaves an odd answer." }
    ]
  },
  "factor-lab": {
    title: "Factor Lab",
    lessonId: "ls_6219c86ea2",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Factor pairs, multiples and remainders.",
    cheer: "Factor star!",
    rounds: [
      { q: "What do we call two numbers that multiply to give a number?", opts: ["multiple", "factor pair", "sequence"], correct: 1,
        why: "Two numbers that multiply to give a number are a factor pair." },
      { data: "1 x 35 = 35", q: "Which is true about 1 and 35?", opts: ["a factor pair of 35", "a multiple of 35", "not factors"], correct: 0,
        why: "1 x 35 = 35, so 1 and 35 are a factor pair of 35." },
      { data: "5 x ? = 35", q: "What is the missing number?", opts: ["6", "7", "8"], correct: 1,
        why: "5 x 7 = 35 with no remainder." },
      { data: "The factor pair 1 and 35 gives 35.", q: "What is the other factor pair of 35?", opts: ["2 and 17", "5 and 7", "3 and 11"], correct: 1,
        why: "The factor pairs of 35 are 1 and 35, and 5 and 7." },
      { data: "30 is the multiple. One factor is 6.", q: "What is the other factor?", opts: ["5", "6", "4"], correct: 0,
        why: "30 / 6 = 5, and 6 x 5 = 30, so the other factor is 5." },
      { data: "42 and 4", q: "Is 42 a multiple of 4?", opts: ["Yes", "No, there is a remainder", "Yes, 4 x 10 = 40"], correct: 1,
        why: "42 / 4 = 10 remainder 2, so 42 is not a multiple of 4." },
      { data: "42 / 4 = 10 remainder ?", q: "What is the remainder?", opts: ["1", "2", "3"], correct: 1,
        why: "42 / 4 = 10 remainder 2." },
      { data: "A factor pair diagram shows 9 and 4.", q: "What is the multiple?", opts: ["36", "13", "94"], correct: 0,
        why: "9 x 4 = 36, so 36 is the multiple." },
      { data: "A diagram shows 24 with the factor 8.", q: "What is the other factor?", opts: ["3", "4", "6"], correct: 0,
        why: "24 / 8 = 3, and 3 x 8 = 24." },
      { data: "25 and 3", q: "Why is 25 not a multiple of 3?", opts: ["25 / 3 = 8 remainder 1", "3 x 8 = 25", "25 / 3 = 7 remainder 4"], correct: 0,
        why: "25 / 3 = 8 remainder 1. There is a remainder, so 25 is not a multiple of 3." }
    ]
  },
  "sequence-lab": {
    title: "Sequence Lab",
    lessonId: "ls_037f646f91",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Find the rule and the next number.",
    cheer: "Sequence star!",
    rounds: [
      { data: "2, 4, 6, 8", q: "What is the rule?", opts: ["multiply by 2", "add 2", "subtract 2"], correct: 1,
        why: "Each number is 2 more than the one before, so the rule is add 2." },
      { data: "2, 4, 6, 8", q: "What comes next?", opts: ["9", "12", "10"], correct: 2,
        why: "8 + 2 = 10." },
      { data: "10, 8, 6", q: "What is the rule?", opts: ["subtract 2", "add 2", "divide by 2"], correct: 0,
        why: "Each number is 2 less than the one before, so the rule is subtract 2." },
      { data: "10, 8, 6", q: "What comes next?", opts: ["5", "4", "8"], correct: 1,
        why: "6 - 2 = 4." },
      { data: "2, 4, 8, 16", q: "What is the rule?", opts: ["add 2", "multiply by 4", "multiply by 2"], correct: 2,
        why: "Each number is double the one before, so the rule is multiply by 2." },
      { data: "2, 4, 8, 16", q: "What comes next?", opts: ["32", "24", "18"], correct: 0,
        why: "16 x 2 = 32." },
      { data: "8, 4, 2", q: "What is the rule?", opts: ["subtract 2", "divide by 2", "subtract 4"], correct: 1,
        why: "Each number is half the one before, so the rule is divide by 2." },
      { data: "8, 4, 2", q: "What comes next?", opts: ["0", "4", "1"], correct: 2,
        why: "2 / 2 = 1." },
      { data: "19, 14, 9", q: "What comes next?", opts: ["4", "5", "14"], correct: 0,
        why: "The rule is subtract 5, so 9 - 5 = 4." },
      { data: "6, 12, 24", q: "What comes next?", opts: ["26", "30", "48"], correct: 2,
        why: "The rule is multiply by 2, so 24 x 2 = 48." },
      { data: "Rule: add 3, then multiply by 10. Start at 2.", q: "What is the third number?", opts: ["5", "50", "23"], correct: 1,
        why: "2, then 2 + 3 = 5, then 5 x 10 = 50." }
    ]
  },
  "data-lab": {
    title: "Data Lab",
    lessonId: "ls_82ee8f6d4d",
    kind: 'quiz',
    intro: "Read the data, then answer. 8 questions with a timer.",
    cheer: "Data champion!",
    shuffle: true,
    timer: 30,
    rounds: [
      { data: "Ice creams sold: chocolate 4, strawberry 2, coconut 1, mango 3", q: "How many ice creams altogether?", opts: ["10", "9", "11"], correct: 0,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Ice creams sold: chocolate 4, strawberry 2, coconut 1, mango 3", q: "How many chocolate ice creams?", opts: ["2", "4", "3"], correct: 1,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Ice creams sold: chocolate 4, strawberry 2, coconut 1, mango 3", q: "How many mango ice creams?", opts: ["4", "1", "3"], correct: 2,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Bugs found: worms 5, spiders 2, ants 7, beetles 3", q: "How many ants?", opts: ["7", "5", "2"], correct: 0,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Bugs found: worms 5, spiders 2, ants 7, beetles 3", q: "How many bugs altogether?", opts: ["15", "17", "16"], correct: 1,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Fruit in a shop: apples 3, bananas 5, pears 2", q: "How many fruits altogether?", opts: ["9", "11", "10"], correct: 2,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Books read: Sara 6, Omar 4, Lina 2, Yusuf 5", q: "How many books altogether?", opts: ["17", "16", "18"], correct: 0,
        why: "Read the numbers in the data, then add or pick the row." },
      { data: "Balloons at the fair: red 4, blue 6, yellow 3, green 2", q: "How many balloons altogether?", opts: ["14", "15", "16"], correct: 1,
        why: "Read the numbers in the data, then add or pick the row." }
    ]
  },
  "sort-lab": {
    title: "Sort Lab",
    lessonId: "ls_df16737a78",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Venn diagrams and Carroll diagrams.",
    cheer: "Sorting star!",
    rounds: [
      { q: "Which diagram has one hoop and a rule on it?", opts: ["Carroll diagram", "Venn diagram", "table"], correct: 1,
        why: "A hoop with a rule is a Venn diagram." },
      { data: "Numbers on the table: 6, 4, 3, 2, 9, 7, 1. Rule on the hoop: more than 5.", q: "Which numbers go inside?", opts: ["1, 2, 3 and 4", "6, 7 and 9", "4, 6 and 7"], correct: 1,
        why: "6, 7 and 9 are more than 5, so they go inside." },
      { data: "Numbers on the table: 6, 4, 3, 2, 9, 7, 1. Rule on the hoop: more than 5.", q: "Which numbers stay outside?", opts: ["1, 2, 3 and 4", "6, 7 and 9", "2, 3 and 9"], correct: 0,
        why: "1, 2, 3 and 4 are not more than 5, so they stay outside." },
      { data: "Numbers on the table: 12, 2, 9, 15, 4, 7. Rule on the hoop: less than 10.", q: "Which numbers go inside?", opts: ["12 and 15", "2, 4, 7 and 9", "2 and 12"], correct: 1,
        why: "2, 4, 7 and 9 are less than 10." },
      { data: "Numbers on the table: 12, 2, 9, 15, 4, 7. Rule on the hoop: less than 10.", q: "Which numbers go outside?", opts: ["2 and 9", "12 and 15", "7 and 9"], correct: 1,
        why: "12 and 15 are not less than 10, so they go outside." },
      { q: "What is the writing above the hoop that sets the rule called?", opts: ["a heading", "a table", "a total"], correct: 0,
        why: "The writing that sets the rule is a heading." },
      { q: "How many boxes does a Carroll diagram have?", opts: ["one box", "two boxes", "no boxes"], correct: 1,
        why: "A Carroll diagram has two boxes with two headings." },
      { data: "Carroll diagram headings: More than 5 | Not more than 5. The number is 8.", q: "Which box does 8 go in?", opts: ["Not more than 5", "More than 5", "Both boxes"], correct: 1,
        why: "8 is more than 5, so it goes in the More than 5 box." },
      { data: "Numbers on the table: 2, 5, 11, 14. Rule on the hoop: greater than 10.", q: "How many numbers go inside?", opts: ["2 (11 and 14)", "1 (5)", "3 numbers"], correct: 0,
        why: "11 and 14 are greater than 10, so 2 numbers go inside." },
      { q: "If we change the rule, does the data change?", opts: ["Yes, all of it", "No, only the place changes", "We add new numbers"], correct: 1,
        why: "The data stays the same. Only the place of each number changes." }
    ]
  },
  "tally-lab": {
    title: "Tally Lab",
    lessonId: "ls_2805415e67",
    kind: 'quiz',
    shuffle: true,
    timer: 30,
    intro: "Tallies, block graphs and collecting data.",
    cheer: "Data collector!",
    rounds: [
      { q: "How is a group of 5 answers drawn in a tally?", opts: ["a circle", "four lines with one line across", "five dots"], correct: 1,
        why: "Four lines with one line across show 5." },
      { data: "Tally of favourite fruit: apple 4, orange 6, grapes 3.", q: "Which fruit is the most?", opts: ["grapes", "apple", "orange"], correct: 2,
        why: "Orange has 6, more than any other fruit." },
      { data: "Tally of favourite fruit: apple 4, orange 6, grapes 3.", q: "How many children answered altogether?", opts: ["12", "13", "14"], correct: 1,
        why: "4 + 6 + 3 = 13." },
      { data: "Block graph of skips in one minute: Annay 8, Zara 5, Viti 9, David 6, Maris 7.", q: "Who did the most skips?", opts: ["Annay", "Maris", "Viti"], correct: 2,
        why: "Viti's bar is the tallest: 9 skips." },
      { data: "Block graph of skips in one minute: Annay 8, Zara 5, Viti 9, David 6, Maris 7.", q: "Who did the least skips?", opts: ["Zara", "David", "Maris"], correct: 0,
        why: "Zara's bar is the shortest: 5 skips." },
      { data: "Block graph of skips in one minute: Annay 8, Zara 5, Viti 9, David 6, Maris 7.", q: "How many skips altogether?", opts: ["34", "35", "36"], correct: 1,
        why: "8 + 5 + 9 + 6 + 7 = 35." },
      { data: "A block graph bar reaches 6.", q: "What number does it show?", opts: ["5", "6", "7"], correct: 1,
        why: "The top of the bar lines up with 6." },
      { data: "Second round of skips: Annay 9, Zara 8, Viti 5, David 8, Maris 7.", q: "Who did the same number of skips?", opts: ["Zara and David", "Annay and Viti", "Maris and Zara"], correct: 0,
        why: "Zara and David both did 8 skips." },
      { data: "Tally of votes: mango 5, apple 7, banana 4.", q: "How many children voted altogether?", opts: ["16", "15", "17"], correct: 0,
        why: "5 + 7 + 4 = 16." },
      { q: "When we collect data, what do we ask everyone?", opts: ["different questions", "no question", "the same question"], correct: 2,
        why: "We ask the same question so all the answers are about the same thing." }
    ]
  },
  "shape-lab": {
    title: "Shape Lab",
    lessonId: "ls_00528fabd8",
    kind: 'quiz',
    intro: "2D and 3D shapes, sides, corners, faces and edges.",
    cheer: "Shape expert!",
    rounds: [
      { q: "A shape with 3 straight sides and 3 corners is a ...", opts: ["square", "triangle", "pentagon"], correct: 1,
        why: "Three sides and three corners make a triangle." },
      { q: "How many corners does a rectangle have?", opts: ["4", "3", "5"], correct: 0,
        why: "A rectangle has 4 straight sides and 4 corners." },
      { q: "A shape with 6 straight sides is a ...", opts: ["pentagon", "hexagon", "square"], correct: 1,
        why: "Six sides and six corners make a hexagon." },
      { q: "How many straight sides does a circle have?", opts: ["1", "4", "0"], correct: 2,
        why: "A circle has 1 curved side and no straight sides." },
      { q: "How many faces does a cube have?", opts: ["6", "8", "12"], correct: 0,
        why: "A cube has 6 faces, 12 edges and 8 corners." },
      { q: "How many faces does a cylinder have?", opts: ["1", "2", "6"], correct: 1,
        why: "A cylinder has 2 faces and 1 curved surface." },
      { q: "The line where two faces of a solid meet is called ...", opts: ["a corner", "an edge", "a side"], correct: 1,
        why: "An edge is where two faces meet." },
      { q: "A ball is a sphere. Is a sphere flat or solid?", opts: ["flat", "solid", "both"], correct: 1,
        why: "A sphere is solid (3D). A circle is flat (2D)." }
    ]
  },
  "pattern-lab": {
    title: "Pattern Lab",
    lessonId: "ls_0d9410621e",
    kind: 'quiz',
    intro: "Repeating patterns with 2D and 3D shapes.",
    cheer: "Pattern spotter!",
    rounds: [
      { q: "Pattern: circle, square, circle, square, ... what comes next?", opts: ["a square", "a circle", "a triangle"], correct: 1,
        why: "The rule is circle then square, so after square comes circle." },
      { q: "How do we find the rule of a pattern?", opts: ["count the shapes only", "read it out loud and see what repeats", "measure it"], correct: 1,
        why: "Say it out loud and listen for what comes back." },
      { q: "Pattern: square, triangle, triangle, square, triangle, triangle, ... what comes after square?", opts: ["a square", "a triangle", "a circle"], correct: 1,
        why: "After each square come two triangles." },
      { q: "Pattern with solids: cylinder, cube, cylinder, cube, ... what comes after cube?", opts: ["a cube", "a cylinder", "a cone"], correct: 1,
        why: "Two shapes repeat, so after cube comes cylinder." },
      { q: "Pattern: cube, cone, pyramid, cube, cone, pyramid, ... what comes after pyramid?", opts: ["a cube", "a cone", "a sphere"], correct: 0,
        why: "Three shapes repeat, so after pyramid comes cube again." },
      { q: "What does repeat mean?", opts: ["to stop", "to happen again", "to change"], correct: 1,
        why: "To repeat is to happen again and again." },
      { q: "Why can a pattern carry on for ever?", opts: ["because of the rule that repeats", "because of the colours", "because of the size"], correct: 0,
        why: "The rule tells you what comes next every time." },
      { q: "Pattern: 1, 2, 1, 2, 1, ... what comes next?", opts: ["1", "3", "2"], correct: 2,
        why: "The rule is 1 then 2, so after 1 comes 2." }
    ]
  },
  "direction-lab": {
    title: "Direction Lab",
    lessonId: "ls_abdc8e842d",
    kind: 'quiz',
    intro: "Up, down, left, right and position words.",
    cheer: "Right this way!",
    rounds: [
      { q: "An arrow pointing up means ...", opts: ["down", "up", "left"], correct: 1,
        why: "The point of the arrow shows the way: up." },
      { q: "Up and down go ...", opts: ["across", "tall", "round"], correct: 1,
        why: "Up and down go tall; left and right go across." },
      { q: "Left and right go ...", opts: ["across", "tall", "up"], correct: 0,
        why: "Left and right go across." },
      { q: "The starfish is under the bridge. So the bridge is ... the starfish.", opts: ["under", "above", "behind"], correct: 1,
        why: "If the starfish is under, the bridge is above it." },
      { q: "The red fish is in front of the spotty fish. So the spotty fish is ... the red fish.", opts: ["behind", "above", "in front of"], correct: 0,
        why: "In front of and behind are opposites." },
      { q: "A ball rolls down. Which way does it go?", opts: ["up", "down", "left"], correct: 1,
        why: "A ball rolls down." },
      { q: "Two things side by side are ...", opts: ["next to each other", "above each other", "under each other"], correct: 0,
        why: "Side by side means next to." },
      { q: "Which word means higher up than something?", opts: ["under", "above", "behind"], correct: 1,
        why: "Above means higher up than something." }
    ]
  },
  "tenframe-lab": {
    title: "Ten Frame Lab",
    lessonId: "ls_849a47ac3d",
    kind: 'quiz',
    intro: "Ten frames, tens and ones, estimate then count.",
    cheer: "Ten out of ten!",
    rounds: [
      { q: "A full ten frame and 4 more counters make ...", opts: ["4", "14", "40"], correct: 1,
        why: "10 and 4 more make 14." },
      { q: "14 is one ten and how many ones?", opts: ["4 ones", "1 one", "10 ones"], correct: 0,
        why: "14 = 1 ten and 4 ones." },
      { q: "How many boxes are in a full ten frame?", opts: ["5", "10", "20"], correct: 1,
        why: "A ten frame has 10 boxes." },
      { q: "17 is one ten and ...", opts: ["1 one", "7 ones", "17 ones"], correct: 1,
        why: "17 = 1 ten and 7 ones." },
      { q: "After filling one ten frame, we count on: 10, 11, 12, ... what comes next?", opts: ["14", "13", "20"], correct: 1,
        why: "Counting on from 10 gives 11, 12, 13." },
      { q: "What do we do first when there are a lot of things to count?", opts: ["guess", "make ten first then count on", "count one by one to the end"], correct: 1,
        why: "Make ten first, then count on." },
      { q: "We have 10 counters and 9 more. How many altogether?", opts: ["19", "9", "90"], correct: 0,
        why: "10 and 9 more make 19." },
      { q: "In the number 15, what does the 5 mean?", opts: ["5 tens", "5 ones", "half"], correct: 1,
        why: "15 is 1 ten and 5 ones." }
    ]
  },
  "breakup-lab": {
    title: "Break Up Lab",
    lessonId: "ls_7a82ce8ea1",
    kind: 'quiz',
    intro: "Whole and parts: break numbers into 10 and some ones.",
    cheer: "Number splitter!",
    rounds: [
      { q: "16 = 10 + ...", opts: ["6", "10", "16"], correct: 0,
        why: "16 is 10 and 6." },
      { q: "When we break a number up, the ten goes ...", opts: ["first", "last", "in the middle"], correct: 0,
        why: "Always put the ten first." },
      { q: "13 = ...", opts: ["10 + 3", "1 + 3", "3 + 10 + 10"], correct: 0,
        why: "13 is 1 ten and 3 ones." },
      { q: "10 and 5 together make ...", opts: ["5", "15", "105"], correct: 1,
        why: "10 + 5 = 15." },
      { q: "19 is 10 and ...", opts: ["9", "8", "1"], correct: 0,
        why: "19 = 10 + 9." },
      { q: "The whole is 18 and one part is 10. What is the other part?", opts: ["8", "18", "28"], correct: 0,
        why: "10 + 8 = 18." },
      { q: "In 18 = 10 + 8, what is 18 called?", opts: ["a part", "the whole", "the ten"], correct: 1,
        why: "The big number is the whole." },
      { q: "The whole is 15 and one part is 10. What is the other part?", opts: ["5", "10", "25"], correct: 0,
        why: "10 + 5 = 15." }
    ]
  },
  "compare-lab": {
    title: "Compare Lab",
    lessonId: "ls_13a4ca588c",
    kind: 'quiz',
    intro: "Compare two numbers and put numbers in order.",
    cheer: "Number comparer!",
    rounds: [
      { q: "On a number line, the number on the right is ...", opts: ["smaller", "the same", "bigger"], correct: 2,
        why: "Further right means bigger." },
      { q: "Which number is bigger: 16 or 6?", opts: ["16", "6", "they are equal"], correct: 0,
        why: "16 is further right than 6." },
      { q: "How much bigger is 16 than 6?", opts: ["6", "10", "4"], correct: 1,
        why: "6 and 10 more is 16." },
      { q: "Which number is smaller: 11 or 17?", opts: ["11", "17", "they are equal"], correct: 0,
        why: "11 is further left, so it is smaller." },
      { q: "Order from smallest to biggest: 11, 6, 16", opts: ["6, 11, 16", "6, 16, 11", "16, 11, 6"], correct: 0,
        why: "Read them left to right on the number line." },
      { q: "Order from biggest to smallest: 6, 11, 16", opts: ["6, 11, 16", "16, 11, 6", "16, 6, 11"], correct: 1,
        why: "Biggest first, then back down." },
      { q: "Which number is bigger: 19 or 9?", opts: ["9", "19", "they are equal"], correct: 1,
        why: "19 has one ten and 9 ones." },
      { q: "From smallest to biggest: 18, 8, 15", opts: ["8, 15, 18", "18, 15, 8", "15, 8, 18"], correct: 0,
        why: "8 is smallest, then 15, then 18." }
    ]
  },
  "tenmore-lab": {
    title: "Ten More Lab",
    lessonId: "ls_9a3278f6df",
    kind: 'quiz',
    intro: "Count on 10 and count back 10.",
    cheer: "Ten more, ten less!",
    rounds: [
      { q: "10 more than 3 is ...", opts: ["13", "30", "3"], correct: 0,
        why: "Count on 10 from 3 and you stop on 13." },
      { q: "10 less than 16 is ...", opts: ["26", "6", "10"], correct: 1,
        why: "Count back 10 from 16: 15, 14 ... 6." },
      { q: "10 more than 7 is ...", opts: ["17", "77", "7"], correct: 0,
        why: "The ones digit stays the same: 7 and 17." },
      { q: "10 less than 19 is ...", opts: ["29", "10", "9"], correct: 2,
        why: "19 and 10 less is 9." },
      { q: "Count on 10 means ...", opts: ["add 10", "count up to 10", "take away 10"], correct: 0,
        why: "Count on 10 means add 10." },
      { q: "Count back 10 means ...", opts: ["add 10", "take away 10", "double it"], correct: 1,
        why: "Count back 10 means take away 10." },
      { q: "6 and 10 more is 16. So 16 and 10 less is ...", opts: ["6", "10", "26"], correct: 0,
        why: "Counting on 10 and back 10 undo each other." },
      { q: "On the number grid, 10 more means moving ...", opts: ["down one row, same column", "across one column", "up one row"], correct: 0,
        why: "Same column, one row down." }
    ]
  },
  "time-lab": {
    title: "Time Lab",
    lessonId: "ls_a346c2bc4a",
    kind: 'quiz',
    intro: "Days, months, shop signs and o'clock times.",
    cheer: "Time expert!",
    rounds: [
      { q: "How many days are in a week?", opts: ["7", "12", "5"], correct: 0,
        why: "A week always has 7 days." },
      { q: "How many months are in a year?", opts: ["7", "12", "20"], correct: 1,
        why: "A year always has 12 months." },
      { q: "Which day comes after Wednesday?", opts: ["Tuesday", "Friday", "Thursday"], correct: 2,
        why: "Thursday comes after Wednesday." },
      { q: "Which day comes before Monday?", opts: ["Sunday", "Tuesday", "Saturday"], correct: 0,
        why: "The week goes round, so Sunday is before Monday." },
      { q: "Which month comes after January?", opts: ["March", "February", "December"], correct: 1,
        why: "February comes after January." },
      { q: "Which month comes before December?", opts: ["November", "October", "January"], correct: 0,
        why: "November is the month before December." },
      { q: "At an o'clock time, the long hand points to ...", opts: ["12", "9", "6"], correct: 0,
        why: "The long hand always points straight up to 12." },
      { q: "The shop sign says Monday Closed. On Monday the shop is ...", opts: ["open", "shut", "open late"], correct: 1,
        why: "Closed means the shop is shut." }
    ]
  },
  "length-lab": {
    title: "Length Lab",
    lessonId: "ls_b2c637e2b4",
    kind: 'quiz',
    intro: "Longer, shorter and measuring with cubes.",
    cheer: "Measuring star!",
    rounds: [
      { q: "The green snake is the longest, the blue is the shortest. Which is longer: the yellow or the blue?", opts: ["the yellow", "the blue", "the same"], correct: 0,
        why: "Yellow is longer than the blue snake." },
      { q: "How many cubes long is a ribbon measured with 5 cubes?", opts: ["5", "1", "10"], correct: 0,
        why: "The number of cubes is the length." },
      { q: "When you measure with cubes, where do you start?", opts: ["in the middle", "at one end", "anywhere"], correct: 1,
        why: "Always start at one end of the object." },
      { q: "How do the cubes go beside the object?", opts: ["in a straight line with no gaps", "with gaps", "in a circle"], correct: 0,
        why: "Straight line, no gaps." },
      { q: "The number of cubes beside an object tells you its ...", opts: ["mass", "length", "colour"], correct: 1,
        why: "Cubes measure length." },
      { q: "The red ribbon is 4 cubes and the blue one is 6 cubes. Which is longer?", opts: ["the red", "the blue", "the same"], correct: 1,
        why: "6 cubes is longer than 4 cubes." },
      { q: "The red ribbon is 4 cubes and the blue one is 6 cubes. How many cubes longer is the blue one?", opts: ["2", "4", "10"], correct: 0,
        why: "6 and 4: the difference is 2." },
      { q: "When you measure a line with a ruler, which number do you put at one end?", opts: ["1", "0", "7"], correct: 1,
        why: "Put the 0 of the ruler at one end." }
    ]
  },
  "mass-lab": {
    title: "Mass Lab",
    lessonId: "ls_1fbd963244",
    kind: 'quiz',
    intro: "Heavier, lighter and the balance.",
    cheer: "Mass master!",
    rounds: [
      { q: "How many pans does a balance have?", opts: ["2", "3", "1"], correct: 0,
        why: "A balance has two pans." },
      { q: "When the two pans stay level, both sides have ...", opts: ["the same mass", "different mass", "no mass"], correct: 0,
        why: "Level pans mean the same mass." },
      { q: "The pineapple is 9 cubes and the orange is 3 cubes. Which is heavier?", opts: ["the orange", "the pineapple", "the same"], correct: 1,
        why: "More cubes means heavier." },
      { q: "The pineapple is 9 cubes and the orange is 3 cubes. How many cubes heavier is the pineapple?", opts: ["3", "6", "12"], correct: 1,
        why: "9 and 3: the difference is 6." },
      { q: "The pan that goes down holds the ...", opts: ["lighter object", "heavier object", "bigger object"], correct: 1,
        why: "The heavier side goes down." },
      { q: "Mass means ...", opts: ["how long something is", "how heavy something is", "how tall something is"], correct: 1,
        why: "Mass tells you how heavy it is." },
      { q: "Which is lighter: an object of 5 cubes or one of 8 cubes?", opts: ["the 5 cubes", "the 8 cubes", "the same"], correct: 0,
        why: "Fewer cubes means lighter." },
      { q: "The book is bigger than the teddy but the teddy is heavier. Can that happen?", opts: ["yes", "no", "only with cubes"], correct: 0,
        why: "Bigger does not always mean heavier." }
    ]
  },
  "facts-lab": {
    title: "Facts Lab",
    lessonId: "ls_6898b82223",
    kind: 'quiz',
    intro: "Addition facts to 5 and pairs that make 10.",
    cheer: "Fact finder!",
    rounds: [
      { q: "1 + 1 = ?", opts: ["2", "3", "1"], correct: 0,
        why: "1 and 1 make 2." },
      { q: "2 + 1 = ?", opts: ["4", "3", "1"], correct: 1,
        why: "2 and 1 make 3." },
      { q: "3 + 1 = ?", opts: ["4", "5", "2"], correct: 0,
        why: "3 and 1 make 4." },
      { q: "2 + 2 = ?", opts: ["5", "3", "4"], correct: 2,
        why: "2 and 2 make 4." },
      { q: "Which fact is wrong: 2 + 2 = 4 or 2 + 2 = 5?", opts: ["2 + 2 = 5", "2 + 2 = 4", "both"], correct: 0,
        why: "Count the counters: 2 and 2 is 4, not 5." },
      { q: "6 and how many more make 10?", opts: ["4", "3", "6"], correct: 0,
        why: "6 and 4 are a pair that makes 10." },
      { q: "8 and how many more make 10?", opts: ["1", "2", "8"], correct: 1,
        why: "8 and 2 make 10." },
      { q: "3 + 1 = 4, so which fact is equal to it?", opts: ["2 + 2 = 4", "2 + 3 = 5", "1 + 1 = 2"], correct: 0,
        why: "Both sides must have the same total: 4." }
    ]
  },
  "counton-lab": {
    title: "Count On Lab",
    lessonId: "ls_52cb2cf7c6",
    kind: 'quiz',
    intro: "Count on to add and count back to take away.",
    cheer: "Number line star!",
    rounds: [
      { q: "Start at 10 and count on 3. Where do you stop?", opts: ["13", "30", "10"], correct: 0,
        why: "11, 12, 13." },
      { q: "10 + 3 = ?", opts: ["13", "30", "12"], correct: 0,
        why: "Counting on 3 from 10 gives 13." },
      { q: "Start at 20 and count back 5. Where do you stop?", opts: ["25", "15", "10"], correct: 1,
        why: "19, 18, 17, 16, 15." },
      { q: "Count on 2 means how many steps?", opts: ["2", "1", "10"], correct: 0,
        why: "One more, and one more again." },
      { q: "When we count on along a number line, where do we start?", opts: ["at 0", "from the first number", "at 20"], correct: 1,
        why: "Start at the first number." },
      { q: "Start at 13 and count on 2. Where do you stop?", opts: ["15", "11", "2"], correct: 0,
        why: "14, 15." },
      { q: "18 + 2 = ?", opts: ["20", "16", "19"], correct: 0,
        why: "Counting on 2 from 18 gives 20." },
      { q: "When we count back, the number gets ...", opts: ["bigger", "smaller", "the same"], correct: 1,
        why: "Counting back makes the number smaller." }
    ]
  },
  "make10-lab": {
    title: "Make Ten Lab",
    lessonId: "ls_35e09f3b78",
    kind: 'quiz',
    intro: "Make 10 first to add, and find the difference.",
    cheer: "Make ten first!",
    rounds: [
      { q: "6 + 4 = 10, so 6 + 5 = ?", opts: ["11", "12", "10"], correct: 0,
        why: "One more than 10 is 11." },
      { q: "To add 7 + 5, what do you do first?", opts: ["7 + 3 = 10, then add 2 more", "5 + 5 = 10, that is all", "count 7 only"], correct: 0,
        why: "Make 10 first, then count on the rest." },
      { q: "7 + 3 = 10, so 7 + 5 = ?", opts: ["12", "11", "13"], correct: 0,
        why: "10 and 2 more is 12." },
      { q: "8 + 2 = 10, so 8 + 3 = ?", opts: ["11", "12", "10"], correct: 0,
        why: "10 and 1 more is 11." },
      { q: "9 + 1 = 10, so 9 + 4 = ?", opts: ["13", "14", "10"], correct: 0,
        why: "10 and 3 more is 13." },
      { q: "20 take away 4 leaves ...", opts: ["16", "24", "6"], correct: 0,
        why: "Count back 4 from 20." },
      { q: "One tower has 5 cubes and the other has 3. What is the difference?", opts: ["2", "8", "5"], correct: 0,
        why: "Count on from 3 to 5: 2 steps." },
      { q: "6 + 5 = 11, so 5 + 6 = ?", opts: ["11", "12", "10"], correct: 0,
        why: "The same two groups added: the total does not change." }
    ]
  },
  "fraction-lab": {
    title: "Fraction Lab",
    lessonId: "ls_842a6cc3ba",
    kind: 'quiz',
    intro: "Fractions are equal parts of a whole.",
    cheer: "Equal parts expert!",
    rounds: [
      { q: "A fraction is ...", opts: ["any part of a whole", "an equal part of a whole", "a big number"], correct: 1,
        why: "A fraction must be an equal part." },
      { q: "A whole is cut into two parts the same size. Each part is ...", opts: ["one half", "one quarter", "the whole"], correct: 0,
        why: "Two equal parts means each is one half." },
      { q: "One part is big and one part is small. Are they equal parts?", opts: ["yes", "no", "sometimes"], correct: 1,
        why: "Equal parts must be the same size." },
      { q: "How do we test if two parts are equal?", opts: ["count them", "imagine folding: the parts cover each other exactly", "colour them"], correct: 1,
        why: "Folding shows equal parts." },
      { q: "A shape cut into unequal parts shows a fraction.", opts: ["true", "false", "only for circles"], correct: 1,
        why: "A shape shows a fraction only with equal parts." },
      { q: "Equal means ...", opts: ["the same size", "big", "different"], correct: 0,
        why: "Equal means the same size." },
      { q: "A shape is cut into exactly two equal parts. One part is ...", opts: ["a half", "a third", "the whole"], correct: 0,
        why: "Two equal parts make halves." },
      { q: "Equal parts must be the same ...", opts: ["size and shape", "colour", "number"], correct: 0,
        why: "Same size, same shape." }
    ]
  },
  "halflab": {
    title: "Half Lab",
    lessonId: "ls_e4b64eb3be",
    kind: 'quiz',
    intro: "Folding a shape to find half.",
    cheer: "Half finder!",
    rounds: [
      { q: "Fold a paper in half and open it. How many parts?", opts: ["2", "3", "4"], correct: 0,
        why: "The fold makes two parts." },
      { q: "The fold line shows ...", opts: ["the length", "exactly where the half is", "the mass"], correct: 1,
        why: "The fold line shows where half is." },
      { q: "Fold a shape so the two parts land exactly on each other. The parts are ...", opts: ["two equal parts", "a big and a small part", "three parts"], correct: 0,
        why: "They cover each other exactly, so they are equal." },
      { q: "A shape is cut into a big part and a small part. Is that half?", opts: ["yes", "no", "only for squares"], correct: 1,
        why: "Half needs two equal parts." },
      { q: "Each part of a shape cut into two equal parts is ...", opts: ["half of the shape", "a third", "the whole"], correct: 0,
        why: "Each part is one half." },
      { q: "To find half of a shape we ...", opts: ["count its sides", "fold it so the edges meet", "measure it with cubes"], correct: 1,
        why: "Fold so the edges meet." },
      { q: "A shape cut into three parts shows half.", opts: ["true", "false", "only for circles"], correct: 1,
        why: "Three parts are not two equal parts." },
      { q: "Half means ...", opts: ["one of two equal parts", "all of it", "double"], correct: 0,
        why: "Half is one of two equal parts." }
    ]
  },
  "sharing-lab": {
    title: "Sharing Lab",
    lessonId: "ls_decaf06d9c",
    kind: 'quiz',
    intro: "Equal sharing and half of a set.",
    cheer: "Fair sharer!",
    rounds: [
      { q: "8 cakes shared between two plates. How many on each plate?", opts: ["4", "6", "8"], correct: 0,
        why: "4 and 4 make 8." },
      { q: "Half of 10 is ...", opts: ["5", "2", "10"], correct: 0,
        why: "Share 10 into two equal groups: 5 and 5." },
      { q: "Two groups are equal when ...", opts: ["each group has the same number", "one group is bigger", "there is nothing left over"], correct: 0,
        why: "Same number in every group." },
      { q: "Half of 6 is ...", opts: ["3", "2", "6"], correct: 0,
        why: "3 and 3 make 6." },
      { q: "To find half of a number we ...", opts: ["share it into two equal groups and count one group", "add 10", "take away 1"], correct: 0,
        why: "Share into two equal groups." },
      { q: "Half of 14 is ...", opts: ["7", "4", "14"], correct: 0,
        why: "7 and 7 make 14." },
      { q: "12 players make two equal teams. How many in each team?", opts: ["6", "4", "12"], correct: 0,
        why: "6 and 6 make 12." },
      { q: "10 shared into groups of 6 and 4. Is that equal sharing?", opts: ["no", "yes", "only if the total is 10"], correct: 0,
        why: "6 and 4 are not the same number." }
    ]
  },
  "whichway-lab": {
    "title": "Which Way Lab",
    "lessonId": "ls_ed6f1893f6",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Look at the arrow or the picture, then say which way it moves. 8 questions with a timer.",
    "cheer": "Direction star!",
    "rounds": [
      {
        "data": "Arrows on the page: ↑  ↓  ←  →",
        "q": "Which arrow points down?",
        "opts": [
          "↑",
          "↓",
          "→"
        ],
        "correct": 1,
        "why": "The arrow with the point at the bottom points down."
      },
      {
        "data": "Arrows on the page: ↑  ↓  ←  →",
        "q": "Which arrow points left?",
        "opts": [
          "←",
          "→",
          "↓"
        ],
        "correct": 0,
        "why": "The arrow with the point on the left points left."
      },
      {
        "data": "Picture: a bird flies from the grass up into the sky.",
        "q": "Which way does the bird move?",
        "opts": [
          "down",
          "up",
          "left"
        ],
        "correct": 1,
        "why": "From the grass to the sky is upwards."
      },
      {
        "data": "Picture: a ball rolls off the table and falls to the floor.",
        "q": "Which way does the ball move?",
        "opts": [
          "up",
          "down",
          "right"
        ],
        "correct": 1,
        "why": "From the table to the floor is downwards."
      },
      {
        "data": "Picture: a lift goes from the ground floor to the top floor.",
        "q": "Which way does the lift move?",
        "opts": [
          "down",
          "across",
          "up"
        ],
        "correct": 2,
        "why": "To a higher floor is up."
      },
      {
        "data": "Picture: a car drives from the left side of the picture to the right side.",
        "q": "Which way does the car move?",
        "opts": [
          "left",
          "right",
          "up"
        ],
        "correct": 1,
        "why": "It starts on the left and goes to the right, so it moves right."
      },
      {
        "data": "Picture: a girl walks the way she is facing.",
        "q": "Is she walking forwards or backwards?",
        "opts": [
          "forwards",
          "backwards",
          "sideways"
        ],
        "correct": 0,
        "why": "Walking the way you face is forwards."
      },
      {
        "data": "Picture: a leaf falls from the tree down to the ground.",
        "q": "Which way does the leaf move?",
        "opts": [
          "up",
          "left",
          "down"
        ],
        "correct": 2,
        "why": "From the tree to the ground is down."
      }
    ]
  },
  "position-lab": {
    "title": "Position Lab",
    "lessonId": "ls_f2979ce624",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Read the picture, then choose the right position word. 8 questions with a timer.",
    "cheer": "Position star!",
    "rounds": [
      {
        "data": "Picture: a cat sits on top of a box. A ball is on the floor under the box.",
        "q": "Where is the ball?",
        "opts": [
          "above the box",
          "under the box",
          "next to the box"
        ],
        "correct": 1,
        "why": "The ball is lower than the box, so it is under the box."
      },
      {
        "data": "Picture: a cat sits on top of a box. A ball is on the floor under the box.",
        "q": "Where is the cat?",
        "opts": [
          "above the box",
          "under the box",
          "behind the box"
        ],
        "correct": 0,
        "why": "The cat is on top, so it is above the box."
      },
      {
        "data": "Picture: a starfish is under the bridge. A red fish is in front of the bridge.",
        "q": "Where is the starfish?",
        "opts": [
          "above the bridge",
          "under the bridge",
          "behind the bridge"
        ],
        "correct": 1,
        "why": "The starfish is lower than the bridge, so it is under it."
      },
      {
        "data": "Picture: a starfish is under the bridge. A red fish is in front of the bridge.",
        "q": "Which one is under the bridge?",
        "opts": [
          "the red fish",
          "the starfish",
          "the bridge itself"
        ],
        "correct": 1,
        "why": "The starfish is the one under the bridge."
      },
      {
        "data": "Picture: a bag is behind a chair. A cup is at the side of the chair.",
        "q": "Where is the bag?",
        "opts": [
          "behind the chair",
          "in front of the chair",
          "on the chair"
        ],
        "correct": 0,
        "why": "The bag is further away than the chair, so it is behind it."
      },
      {
        "data": "Picture: a bag is behind a chair. A cup is at the side of the chair.",
        "q": "Where is the cup?",
        "opts": [
          "under the chair",
          "next to the chair",
          "behind the chair"
        ],
        "correct": 1,
        "why": "At the side of something is next to it."
      },
      {
        "data": "Picture: a bird is in the sky above the house. A dog is in front of the house.",
        "q": "Where is the bird?",
        "opts": [
          "above the house",
          "under the house",
          "behind the house"
        ],
        "correct": 0,
        "why": "The bird is higher than the house, so it is above it."
      },
      {
        "data": "Picture: two fish. The spotty fish is behind the red fish.",
        "q": "Which fish is nearer to you?",
        "opts": [
          "the spotty fish",
          "the red fish",
          "they are the same"
        ],
        "correct": 1,
        "why": "The one in front is nearer to you, and the red fish is in front of the spotty fish."
      }
    ]
  },
  "gridroute-lab": {
    "title": "Grid Route Lab",
    "lessonId": "ls_e787c3d1fe",
    "kind": "quiz",
    "shuffle": true,
    "timer": 30,
    "intro": "Follow the moves on the grid and find the square. 8 questions with a timer.",
    "cheer": "Grid star!",
    "rounds": [
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at B2.",
        "q": "Move 1 square forwards. Which square do you reach?",
        "opts": [
          "A2",
          "C2",
          "B3"
        ],
        "correct": 1,
        "why": "Forwards is one square to the right: B2 goes to C2."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at B2.",
        "q": "Move 1 square backwards. Which square do you reach?",
        "opts": [
          "A2",
          "C2",
          "B1"
        ],
        "correct": 0,
        "why": "Backwards is one square to the left: B2 goes to A2."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at B2.",
        "q": "Move 2 squares down. Which square do you reach?",
        "opts": [
          "B4",
          "B1",
          "D2"
        ],
        "correct": 0,
        "why": "Down makes the row number bigger: B2, then B3, then B4."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at B2.",
        "q": "Move 1 square up. Which square do you reach?",
        "opts": [
          "B1",
          "B3",
          "A2"
        ],
        "correct": 0,
        "why": "Up makes the row number smaller: B2 goes to B1."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at C3.",
        "q": "Move 1 square forwards. Which square do you reach?",
        "opts": [
          "D3",
          "B3",
          "C4"
        ],
        "correct": 0,
        "why": "Forwards is one square right: C3 goes to D3."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at C3.",
        "q": "Move 1 square down. Which square do you reach?",
        "opts": [
          "C4",
          "C2",
          "D3"
        ],
        "correct": 0,
        "why": "Down makes the row number bigger: C3 goes to C4."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at A1.",
        "q": "Move 2 squares forwards, then 1 square down. Which square do you reach?",
        "opts": [
          "C2",
          "A3",
          "C1"
        ],
        "correct": 0,
        "why": "A1 forwards twice is C1, then one down is C2."
      },
      {
        "data": "Grid: columns A B C D, rows 1 2 3 4. Start at D4.",
        "q": "Move 1 square backwards, then 2 squares up. Which square do you reach?",
        "opts": [
          "C2",
          "C4",
          "B2"
        ],
        "correct": 0,
        "why": "D4 back one is C4, then up twice is C2."
      }
    ]
  }
};

/* ---------- helpers ---------- */

function gameEsc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function gameForLesson(lessonId) {
  for (var k in GAME_DEFS) {
    if (GAME_DEFS[k].lessonId === lessonId) return k;
  }
  return null;
}

function gameBestKey(key) {
  return 'ms_game_best_v1:' + (S.code || 'anon') + ':' + key;
}

function gameBest(key) {
  try { return JSON.parse(localStorage.getItem(gameBestKey(key)) || 'null'); }
  catch (e) { return null; }
}

function gameSaveBest(key, score, total) {
  try {
    var prev = gameBest(key);
    if (!prev || score > prev.score) {
      localStorage.setItem(gameBestKey(key), JSON.stringify({ score: score, total: total, at: Date.now() }));
      return true;
    }
  } catch (e) {}
  return false;
}

/* the block openLesson() drops into the lesson page */
function gameCTA(lessonId) {
  var key = gameForLesson(lessonId);
  if (!key) return '';
  var def = GAME_DEFS[key];
  var server = (S.home && S.home.games && S.home.games[key]) || null;
  var bestLine;
  if (server && server.last) {
    bestLine = '<p class="gm-best">Last score: <b>' + server.last.score + ' / ' + server.last.max + '</b>' +
      (server.attempts > 1 ? ' · best ' + server.bestScore + ' / ' + server.bestMax : '') + '</p>';
  } else if (!S.home || !S.home.games) {
    /* offline or an old session: fall back to what this device remembers */
    var local = gameBest(key);
    bestLine = local
      ? '<p class="gm-best">Your best: <b>' + local.score + ' / ' + local.total + '</b></p>'
      : '<p class="gm-best gm-best-empty">Play it once and your score shows here.</p>';
  } else {
    bestLine = '<p class="gm-best gm-best-empty">Play it once and your score shows here.</p>';
  }
  return '<div class="gm-cta">' +
      '<button class="btn btn-game" onclick="startGame(\'' + key + '\')">Play the game ▶</button>' +
      '<p class="gm-cta-hint">' + def.intro + (def.kind === 'quiz' ? '' : ' Tap and cross out by yourself.') + '</p>' +
      bestLine +
    '</div>';
}

/* ---------- game state ---------- */

var G = null;

function gameSteps(r) {
  if (r.q && r.opts) {
    return [{ id: 'pick', type: 'choice', q: r.q, opts: r.opts, correct: r.correct, why: r.why }];
  }
  var steps = [{ id: 'borrow', type: 'yesno' }];
  if (r.borrow) {
    steps.push({ id: 'tapTens', type: 'tap', target: 'tens' });
    steps.push({ id: 'tapOnes', type: 'tap', target: 'ones' });
  }
  steps.push({ id: 'onesSub', type: 'choice', q: r.onesQ, opts: r.onesOpts, correct: r.onesCorrect });
  steps.push({ id: 'tensSub', type: 'choice', q: r.tensQ, opts: r.tensOpts, correct: r.tensCorrect });
  return steps;
}

function startGame(key) {
  var def = GAME_DEFS[key];
  if (!def) return;
  G = {
    key: key,
    def: def,
    lessonId: def.lessonId,
    ri: 0,
    si: 0,
    score: 0,
    total: 0,
    steps: [],
    missed: [],
    feedback: null,
    borrowed: false,
    onesDone: false,
    tensDone: false,
    finished: false,
    answerShown: false,
    answers: []
  };
  G.startedAt = Date.now();
  G.deadline = null;
  G.timerId = null;
  if (def.shuffle) {
    G.order = def.rounds.map(function (r) {
      var ix = (r.opts || []).map(function (_, j) { return j; });
      for (var k = ix.length - 1; k > 0; k--) {
        var m = Math.floor(Math.random() * (k + 1));
        var t = ix[k]; ix[k] = ix[m]; ix[m] = t;
      }
      return ix;
    });
  }
  G.answers = def.rounds.map(function () { return { borrow: -1, ones: -1, tens: -1, pick: -1 }; });
  G.steps = gameSteps(def.rounds[0]);
  G.total = def.rounds.reduce(function (n, r) { return n + gameSteps(r).length; }, 0);
  document.querySelectorAll('#nav button').forEach(function (b) { b.classList.remove('active'); });
  renderGame();
  window.scrollTo(0, 0);
}

function exitGame() {
  var lessonId = G ? G.lessonId : null;
  gameStopTimer();
  G = null;
  go('lessons');
  if (lessonId) openLesson(lessonId);
}

function isLastStepOfRound() {
  return G.si === G.steps.length - 1;
}

function isLastRound() {
  return G.ri === G.def.rounds.length - 1;
}

/* ---------- rendering ---------- */

function renderGame() {
  if (!G) return;
  if (G.finished) { renderGameEnd(); return; }

  var quiz = G.def.kind === 'quiz';
  var r = G.def.rounds[G.ri];
  var step = G.steps[G.si];
  var roundPct = Math.round(((G.ri + (G.si / G.steps.length)) / G.def.rounds.length) * 100);

  var prompt = '';
  var boardHTML = '';

  if (quiz) {
    prompt = step.q;
  } else {
    var tensHTML = '<button class="gm-digit' + (G.tensDone ? ' gm-done' : '') + '"' +
        ((step.type === 'tap' && step.target === 'tens') ? ' onclick="gameTapDigit(\'tens\')"' : ' disabled') + '>' +
        (G.tensDone
          ? '<span class="gm-new">' + r.newTens + '</span><span class="gm-old">' + r.tens + '</span>'
          : String(r.tens)) +
      '</button>';

    var onesHTML = '<button class="gm-digit' + (G.onesDone ? ' gm-done' : '') + '"' +
        ((step.type === 'tap' && step.target === 'ones') ? ' onclick="gameTapDigit(\'ones\')"' : ' disabled') + '>' +
        (G.onesDone
          ? '<span class="gm-carry">1</span><span class="gm-digit-v">' + String(r.ones) + '</span>'
          : String(r.ones)) +
      '</button>';

    var bTens = Math.floor(r.b / 10), bOnes = r.b % 10;

    if (step.id === 'borrow') {
      prompt = 'Look at the ones: ' + r.ones + ' - ' + bOnes + '. Do we need to borrow?';
    } else if (step.id === 'tapTens') {
      prompt = 'Tap the tens digit to borrow from.';
    } else if (step.id === 'tapOnes') {
      prompt = 'Tap the ones digit to add ten to it.';
    } else {
      prompt = step.q;
    }

    var showAnswer = G.feedback && isLastStepOfRound();
    var answerRow = showAnswer
      ? '<div class="gm-row gm-answer"><span></span><span>' + String(Math.floor(r.answer / 10)) +
        '</span><span>' + String(r.answer % 10) + '</span></div>'
      : '';

    boardHTML = '<div class="gm-board">' +
        '<div class="gm-row gm-headrow"><span></span><span>TENS</span><span>ONES</span></div>' +
        '<div class="gm-row gm-top"><span></span>' + tensHTML + onesHTML + '</div>' +
        '<div class="gm-row gm-sub"><span class="gm-minus">\u2212</span><span>' + bTens + '</span><span>' + bOnes + '</span></div>' +
        answerRow +
      '</div>';
  }

  var body = '';
  if (step.id === 'borrow') {
    body = '<div class="gm-choices gm-two">' +
        '<button class="gm-opt" onclick="gameAnswer(1)">Yes, borrow</button>' +
        '<button class="gm-opt" onclick="gameAnswer(0)">No, we can take away</button>' +
      '</div>';
  } else if (step.type === 'choice') {
    var shownOpts = step.opts;
    if (G.order && G.order[G.ri]) {
      shownOpts = G.order[G.ri].map(function (oi) { return step.opts[oi]; });
    }
    body = '<div class="gm-choices">' + shownOpts.map(function (o, i) {
      return '<button class="gm-opt" onclick="gameAnswer(' + i + ')">' + o + '</button>';
    }).join('') + '</div>';
  } else {
    body = '<p class="gm-hint">Tap the number on the board.</p>';
  }

  var fb = G.feedback
    ? '<div class="gm-fb ' + (G.feedback.ok ? 'ok' : 'bad') + '">' +
        (G.feedback.ok ? '\u2713 ' : '\u2717 ') + G.feedback.text +
      '</div>'
    : '';

  var nextLabel = (!quiz && G.feedback && isLastStepOfRound())
    ? (isLastRound() ? 'See my score' : 'Next round \u203a')
    : (quiz && G.feedback && isLastRound() ? 'See my score' : 'Next \u203a');

  el('view').innerHTML =
    '<button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="exitGame()">\u2039 Exit</button>' +
    '<div class="card gm-card">' +
      '<div class="gm-head">' +
        '<div class="gm-title">' + G.def.title + '</div>' +
        '<div class="gm-round">' + (quiz ? 'Question ' : 'Round ') + (G.ri + 1) + ' of ' + G.def.rounds.length + '</div>' +
      '</div>' +
      '<div class="gm-progress"><i style="width:' + roundPct + '%"></i></div>' +
      '<p class="gm-scoreline">Score: <b>' + G.score + '</b> / ' + G.total + '</p>' +
      (quiz && r.data ? '<div class="gm-data">' + gameEsc(r.data) + '</div>' : '') +
      (quiz && G.def.timer && !G.feedback ? '<p class="gm-timerline">Time left: <b id="gm-timer">' + G.def.timer + '</b>s</p>' : '') +
      '<p class="gm-prompt">' + prompt + '</p>' +
      boardHTML +
      body +
      fb +
      (G.feedback ? '<button class="btn btn-primary" style="margin-top:14px" onclick="gameNext()">' + nextLabel + '</button>' : '') +
    '</div>';
  gameSyncTimer();
}

function gameStopTimer() {
  if (G && G.timerId) { clearInterval(G.timerId); G.timerId = null; }
}

function gameSyncTimer() {
  if (!G) return;
  gameStopTimer();
  if (!G.def.timer || G.finished || G.feedback) return;
  if (!G.deadline) G.deadline = Date.now() + G.def.timer * 1000;
  G.timerId = setInterval(function () {
    if (!G || G.finished) { gameStopTimer(); return; }
    var left = Math.max(0, Math.ceil((G.deadline - Date.now()) / 1000));
    var box = document.getElementById('gm-timer');
    if (box) box.textContent = String(left);
    if (left <= 0) {
      gameStopTimer();
      if (!G.feedback) {
        var rr = G.def.rounds[G.ri];
        G.feedback = { ok: false, text: "Time's up! The answer is " + rr.opts[rr.correct] + '.' };
        G.missed.push({ prompt: rr.q });
        renderGame();
      }
    }
  }, 250);
}

function gameAnswer(idx) {
  if (!G || G.feedback) return;
  var r = G.def.rounds[G.ri];
  var step = G.steps[G.si];
  var ok = false, text = '';

  if (step.id === 'borrow') {
    G.answers[G.ri].borrow = idx;
    ok = (idx === 1) === !!r.borrow;
    var bOnes = r.b % 10;
    if (r.borrow) {
      text = ok
        ? 'Yes. ' + r.ones + ' is smaller than ' + bOnes + ', so we borrow ten from the tens.'
        : 'Look at the ones: ' + r.ones + ' - ' + bOnes + '. ' + r.ones + ' is smaller, so we must borrow.';
    } else {
      text = ok
        ? 'Right. ' + r.ones + ' is bigger than ' + bOnes + ', so we can take away without borrowing.'
        : 'Look at the ones: ' + r.ones + ' - ' + bOnes + '. That works, so no borrowing is needed.';
    }
    if (ok) G.borrowed = true;
  } else if (step.type === 'choice') {
    var pickIdx = idx;
    if (step.id === 'pick' && G.order && G.order[G.ri]) pickIdx = G.order[G.ri][idx];
    if (step.id === 'onesSub') G.answers[G.ri].ones = idx;
    if (step.id === 'tensSub') G.answers[G.ri].tens = idx;
    if (step.id === 'pick') G.answers[G.ri].pick = pickIdx;
    ok = pickIdx === step.correct;
    if (step.why) {
      text = (ok ? 'Yes! ' : 'Not quite. ') + step.why;
    } else {
      var sum = step.q.replace('What is ', '').replace('?', '');
      text = ok
        ? 'Yes! ' + sum + ' = ' + step.opts[step.correct] + '.'
        : 'Not quite. ' + sum + ' = ' + step.opts[step.correct] + '.';
    }
  }

  G.feedback = { ok: ok, text: text };
  if (ok) G.score++;
  else G.missed.push({ prompt: step.q || ('Round ' + (G.ri + 1) + ': ' + (step.id === 'borrow' ? 'did we need to borrow?' : 'tapping the digits')) });
  renderGame();
}

function gameTapDigit(which) {
  if (!G || G.feedback) return;
  var r = G.def.rounds[G.ri];
  var step = G.steps[G.si];
  if (step.type !== 'tap' || step.target !== which) return;

  var text = '';
  if (which === 'tens') {
    G.tensDone = true;
    text = 'Ten borrowed. Cross out the ' + r.tens + ' and write ' + r.newTens + ' above it.';
  } else {
    G.onesDone = true;
    text = 'Ten added. The ' + r.ones + ' becomes ' + r.newOnes + '.';
  }
  G.feedback = { ok: true, text: text };
  G.score++;
  renderGame();
}

function gameNext() {
  if (!G || !G.feedback) return;
  G.feedback = null;

  if (isLastRound() && isLastStepOfRound()) {
    G.finished = true;
    renderGame();
    return;
  }
  if (isLastStepOfRound()) {
    G.ri++;
    G.si = 0;
    G.steps = gameSteps(G.def.rounds[G.ri]);
    G.borrowed = false; G.onesDone = false; G.tensDone = false; G.answerShown = false;
  } else {
    G.si++;
  }
  G.deadline = null;
  renderGame();
  window.scrollTo(0, 0);
}

/* ---------- end screen ---------- */

function renderGameEnd() {
  var pct = Math.round(G.score / G.total * 100);
  var stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  var starStr = '';
  for (var i = 0; i < 3; i++) starStr += '<span class="gm-star' + (i < stars ? ' on' : '') + '">★</span>';

  var top = G.def.cheer || 'Borrowing champion!';
  var headline = pct >= 90 ? top : pct >= 70 ? 'Well done!' : pct >= 50 ? 'Good try!' : 'Keep going!';
  var isBest = gameSaveBest(G.key, G.score, G.total);
  gameSendResult();

  var missedHTML = '';
  if (G.missed.length) {
    var seen = {};
    var lines = [];
    G.missed.forEach(function (m) {
      if (seen[m.prompt]) return;
      seen[m.prompt] = 1;
      lines.push('<li>' + m.prompt + '</li>');
    });
    missedHTML = '<div class="gm-review"><p class="gm-review-title">Worth another look</p><ul>' +
      lines.join('') + '</ul></div>';
  }

  el('view').innerHTML =
    '<button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="exitGame()">‹ Back to the lesson</button>' +
    '<div class="card gm-card gm-end">' +
      '<div class="gm-bigscore">' + pct + '<span>%</span></div>' +
      '<div class="gm-stars">' + starStr + '</div>' +
      '<h2 class="gm-end-title">' + headline + '</h2>' +
      '<p class="gm-end-sub">' + G.def.title + ' · ' + G.score + ' out of ' + G.total + '</p>' +
      (isBest ? '<p class="gm-bestline">New best score!</p>' : '') +
      '<p class="gm-saved" id="gm-saved">Saving your score…</p>' +
      missedHTML +
      '<button class="btn btn-primary" style="margin-top:18px" onclick="startGame(\'' + G.key + '\')">Play again</button>' +
      '<button class="btn btn-ghost" style="margin-top:10px" onclick="exitGame()">Back to the lesson</button>' +
    '</div>';
  window.scrollTo(0, 0);
}

/* ---------- sending the score to the server ---------- */

function gameSendResult() {
  if (!G || !G.key || !S.code) return;
  /* the server marks the game itself; we only send what the child tapped */
  var gk = G.key, gLesson = G.lessonId, gAnswers = G.answers;
  var payload = {
    code: S.code,
    gameKey: gk,
    lessonId: gLesson,
    answers: gAnswers,
    durationMs: G.startedAt ? (Date.now() - G.startedAt) : 0
  };
  api('saveGameResult', payload).then(function (r) {
    var ok = !!(r && r.ok);
    if (ok) {
      /* keep the session in step even if the child has already moved on */
      if (!S.home) S.home = {};
      if (!S.home.games) S.home.games = {};
      S.home.games[gk] = {
        attempts: r.attempts,
        best: (typeof r.best === 'number') ? r.best : (r.last ? r.last.percent : 0),
        bestScore: (typeof r.bestScore === 'number') ? r.bestScore : r.score,
        bestMax: (typeof r.bestMax === 'number') ? r.bestMax : r.maxScore,
        last: r.last
      };
    }
    var box = document.getElementById('gm-saved');
    if (!box) return;
    if (ok) {
      box.className = 'gm-saved ok';
      box.textContent = 'Score saved for ' + (S.name || 'you') + ': ' + r.score + ' out of ' + r.maxScore + '.';
      if (typeof r.score === 'number' && G && r.score !== G.score) {
        var big = document.querySelector('.gm-bigscore');
        var sub = document.querySelector('.gm-end-sub');
        if (big) big.innerHTML = r.percent + '<span>%</span>';
        if (sub) sub.textContent = G.def.title + ' \u00b7 ' + r.score + ' out of ' + r.maxScore;
        G.score = r.score;
        G.total = r.maxScore;
      }
    } else {
      box.className = 'gm-saved bad';
      box.textContent = 'Score could not be saved. Play again when you have internet.';
    }
  }).catch(function () {
    var box = document.getElementById('gm-saved');
    if (box) { box.className = 'gm-saved bad'; box.textContent = 'Score could not be saved. Play again when you have internet.'; }
  });
}
