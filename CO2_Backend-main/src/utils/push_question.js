const Problem = require("../models/demo_problem");
const mongoose = require("mongoose");
require("dotenv").config();

// MongoDB connection
async function connectToMongoDB() {
  const mongoURI = process.env.DB_CONFIG_STRING;

  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Exit on failure
  }
}

// Manually defined problem data
// const problems = [
//   {
//     problemId: 0,
//     title: '',
//     problem_description: ``,
//     topic_tags: [''],
//     difficulty: '',
//     example_1: ``,
//     example_2: ``,
//     example_3: ``,
//     input: [''], // Joined for Judge0 stdin
//     output: [''],
//     coding: [{
//       languageId: 0, // C++ (Judge0 ID)
//       languageName: '',
//       boiler_function: ``,
//       main_code: ``,
//     }],
//   }
// ];

const problems = [
  {
    problemId: 11,

    title: "11. Valid Anagram",

    problem_description: `Determine whether two strings are anagrams of each other.`,

    topic_tags: ["Hash Table", "String", "Sorting"],

    difficulty: "Easy",

    example_1: `
Input: s = "anagram", t = "nagaram"
Output: true
`,

    example_2: `
Input: s = "rat", t = "car"
Output: false
`,

    example_3: `
Input: s = "listen", t = "silent"
Output: true
`,

    input: [
      `anagram
nagaram
`,
      `rat
car
`,
      `listen
silent
`,
    ],

    output: [
      `true
`,
      `false
`,
      `true
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
bool isAnagram(string s, string t) {

}
`,

        main_code: `
int main() {
    string s, t;

    cin >> s >> t;

    cout << (isAnagram(s, t) ? "true" : "false");

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 12,

    title: "12. Move Zeroes",

    problem_description: `Move all zeroes to the end while maintaining relative order.`,

    topic_tags: ["Array", "Two Pointers"],

    difficulty: "Easy",

    example_1: `
Input: [0,1,0,3,12]
Output: [1,3,12,0,0]
`,

    example_2: `
Input: [0]
Output: [0]
`,

    example_3: `
Input: [1,0,2]
Output: [1,2,0]
`,

    input: [
      `5
0 1 0 3 12
`,
      `1
0
`,
      `3
1 0 2
`,
    ],

    output: [
      `1 3 12 0 0
`,
      `0
`,
      `1 2 0
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
vector<int> moveZeroes(vector<int>& nums) {

}
`,

        main_code: `
int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for(int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    vector<int> ans = moveZeroes(nums);

    for(int x : ans) {
        cout << x << " ";
    }

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 13,

    title: "13. Missing Number",

    problem_description: `Find the missing number in the range [0,n].`,

    topic_tags: ["Array", "Math"],

    difficulty: "Easy",

    example_1: `
Input: [3,0,1]
Output: 2
`,

    example_2: `
Input: [0,1]
Output: 2
`,

    example_3: `
Input: [9,6,4,2,3,5,7,0,1]
Output: 8
`,

    input: [
      `3
3 0 1
`,
      `2
0 1
`,
      `9
9 6 4 2 3 5 7 0 1
`,
    ],

    output: [
      `2
`,
      `2
`,
      `8
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
int missingNumber(vector<int>& nums) {

}
`,

        main_code: `
int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for(int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    cout << missingNumber(nums);

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 14,

    title: "14. Plus One",

    problem_description: `Add one to the integer represented by the array.`,

    topic_tags: ["Array", "Math"],

    difficulty: "Easy",

    example_1: `
Input: [1,2,3]
Output: [1,2,4]
`,

    example_2: `
Input: [4,3,2,1]
Output: [4,3,2,2]
`,

    example_3: `
Input: [9]
Output: [1,0]
`,

    input: [
      `3
1 2 3
`,
      `4
4 3 2 1
`,
      `1
9
`,
    ],

    output: [
      `1 2 4
`,
      `4 3 2 2
`,
      `1 0
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
vector<int> plusOne(vector<int>& digits) {

}
`,

        main_code: `
int main() {
    int n;
    cin >> n;

    vector<int> digits(n);

    for(int i = 0; i < n; i++) {
        cin >> digits[i];
    }

    vector<int> ans = plusOne(digits);

    for(int x : ans) {
        cout << x << " ";
    }

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 15,

    title: "15. Length of Last Word",

    problem_description: `Return the length of the last word.`,

    topic_tags: ["String"],

    difficulty: "Easy",

    example_1: `
Input: "Hello World"
Output: 5
`,

    example_2: `
Input: " fly me to the moon "
Output: 4
`,

    example_3: `
Input: "luffy is still joyboy"
Output: 6
`,

    input: [
      `Hello World
`,
      `fly me to the moon
`,
      `luffy is still joyboy
`,
    ],

    output: [
      `5
`,
      `4
`,
      `6
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
int lengthOfLastWord(string s) {

}
`,

        main_code: `
int main() {
    string s;

    getline(cin, s);

    cout << lengthOfLastWord(s);

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 16,

    title: "16. Single Number",

    problem_description: `Find the element that appears only once.`,

    topic_tags: ["Array", "Bit Manipulation"],

    difficulty: "Easy",

    example_1: `
Input: [2,2,1]
Output: 1
`,

    example_2: `
Input: [4,1,2,1,2]
Output: 4
`,

    example_3: `
Input: [1]
Output: 1
`,

    input: [
      `3
2 2 1
`,
      `5
4 1 2 1 2
`,
      `1
1
`,
    ],

    output: [
      `1
`,
      `4
`,
      `1
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
int singleNumber(vector<int>& nums) {

}
`,

        main_code: `
int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for(int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    cout << singleNumber(nums);

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 17,

    title: "17. Climbing Stairs",

    problem_description: `Find the number of distinct ways to climb stairs.`,

    topic_tags: ["Dynamic Programming"],

    difficulty: "Easy",

    example_1: `
Input: 2
Output: 2
`,

    example_2: `
Input: 3
Output: 3
`,

    example_3: `
Input: 5
Output: 8
`,

    input: [
      `2
`,
      `3
`,
      `5
`,
    ],

    output: [
      `2
`,
      `3
`,
      `8
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
int climbStairs(int n) {

}
`,

        main_code: `
int main() {
    int n;

    cin >> n;

    cout << climbStairs(n);

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 18,

    title: "18. Remove Duplicates from Sorted Array",

    problem_description: `Remove duplicates from sorted array and return unique elements.`,

    topic_tags: ["Array", "Two Pointers"],

    difficulty: "Easy",

    example_1: `
Input: [1,1,2]
Output: [1,2]
`,

    example_2: `
Input: [0,0,1,1,1,2,2,3,3,4]
Output: [0,1,2,3,4]
`,

    example_3: `
Input: [1]
Output: [1]
`,

    input: [
      `3
1 1 2
`,
      `10
0 0 1 1 1 2 2 3 3 4
`,
      `1
1
`,
    ],

    output: [
      `1 2
`,
      `0 1 2 3 4
`,
      `1
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
vector<int> removeDuplicates(vector<int>& nums) {

}
`,

        main_code: `
int main() {
    int n;

    cin >> n;

    vector<int> nums(n);

    for(int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    vector<int> ans = removeDuplicates(nums);

    for(int x : ans) {
        cout << x << " ";
    }

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 19,

    title: "19. Merge Strings Alternately",

    problem_description: `Merge two strings alternately.`,

    topic_tags: ["String", "Two Pointers"],

    difficulty: "Easy",

    example_1: `
Input: abc pqr
Output: apbqcr
`,

    example_2: `
Input: ab pqrs
Output: apbqrs
`,

    example_3: `
Input: abcd pq
Output: apbqcd
`,

    input: [
      `abc
pqr
`,
      `ab
pqrs
`,
      `abcd
pq
`,
    ],

    output: [
      `apbqcr
`,
      `apbqrs
`,
      `apbqcd
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
string mergeAlternately(string word1, string word2) {

}
`,

        main_code: `
int main() {
    string word1, word2;

    cin >> word1 >> word2;

    cout << mergeAlternately(word1, word2);

    return 0;
}
`,
      },
    ],
  },

  {
    problemId: 20,

    title: "20. Roman to Integer",

    problem_description: `Convert Roman numeral to integer.`,

    topic_tags: ["Hash Table", "Math", "String"],

    difficulty: "Easy",

    example_1: `
Input: III
Output: 3
`,

    example_2: `
Input: LVIII
Output: 58
`,

    example_3: `
Input: MCMXCIV
Output: 1994
`,

    input: [
      `III
`,
      `LVIII
`,
      `MCMXCIV
`,
    ],

    output: [
      `3
`,
      `58
`,
      `1994
`,
    ],

    coding: [
      {
        languageId: 54,
        languageName: "C++",

        boiler_function: `
int romanToInt(string s) {

}
`,

        main_code: `
int main() {
    string s;

    cin >> s;

    cout << romanToInt(s);

    return 0;
}
`,
      },
    ],
  },
];

// Function to insert problems
async function insertProblems() {
  try {
    // Connect to MongoDB
    await connectToMongoDB();

    // Optionally clear existing data
    // await Problem.deleteMany({});

    // Insert each problem
    for (const problemData of problems) {
      const problem = new Problem(problemData);
      await problem.save();
      console.log(`Saved problem ID: ${problem.problemId}`);
    }
    console.log("All problems inserted successfully");
  } catch (err) {
    console.error("Error inserting problems:", err);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  }
}

// Run the insertion
insertProblems();
