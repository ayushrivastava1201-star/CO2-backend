// ↓↓↓↓↓ MAKE an ARRAY of QUESTIONS ↓↓↓↓↓
// Line 86 Question example

[
  {
    problemId: 0,
    title: "",
    problem_description: ``,
    topic_tags: [""],
    difficulty: "",
    example_1: ``,
    example_2: ``,
    example_3: ``,
    input: [""], // Joined for Judge0 stdin
    output: [""],
    coding: [
      {
        languageId: 0, // C++ (Judge0 ID)
        languageName: "",
        boiler_function: ``,
        main_code: ``,
      },
    ],
  },
];

const SINGLE_OBJECT_FORAMAT =
  // ↓↓↓↓↓↓   SINGLE OBJECT FORAMAT  ↓↓↓↓↓↓↓

  // next line ke liye 👉👉 \n 👈👈 use karna code ka format ke liye

  //boiler_function ⚠️⚠️⚠️

  //main_code ⚠️⚠️⚠️

  {
    problemId: 2894,
    title: "2894. Divisible and Non-divisible Sums Difference",
    problem_description:
      "You are given positive integers n and m.\nDefine two integers, num1 and num2, as follows:\nnum1: The sum of all integers in the range [1, n] that are not divisible by m.\nnum2: The sum of all integers in the range [1, n] that are divisible by m.\nReturn the integer num1 - num2.",
    topic_tags: ["Math"],
    difficulty: "Easy",
    example_1:
      "Input: n = 10, m = 3\nOutput: 19\nExplanation: In the given example:\n- Integers in the range [1, 10] that are not divisible by 3 are [1,2,4,5,7,8,10], num1 is the sum of those integers = 37.\n- Integers in the range [1, 10] that are divisible by 3 are [3,6,9], num2 is the sum of those integers = 18.\nWe return 37 - 18 = 19 as the answer.",
    example_2:
      "Input: n = 5, m = 6\nOutput: 15\nExplanation: In the given example:\n- Integers in the range [1, 5] that are not divisible by 6 are [1,2,3,4,5], num1 is the sum of those integers = 15.\n- Integers in the range [1, 5] that are divisible by 6 are [], num2 is the sum of those integers = 0.\nWe return 15 - 0 = 15 as the answer.",
    example_3:
      "Input: n = 5, m = 1\nOutput: -15\nExplanation: In the given example:\n- Integers in the range [1, 5] that are not divisible by 1 are [], num1 is the sum of those integers = 0.\n- Integers in the range [1, 5] that are divisible by 1 are [1,2,3,4,5], num2 is the sum of those integers = 15.\nWe return 0 - 15 = -15 as the answer.",
    input: ["10 3\n", "5 6\n", "5 1\n"],
    output: ["19\n", "15\n", "-15\n"],
    coding: [
      {
        languageId: 54,
        languageName: "C++",
        boiler_function:
          "class Solution {\npublic:\n    int differenceOfSums(int n, int m) {\n\n    }\n};",
        main_code:
          "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <cmath>\n#include <unordered_map>\nusing namespace std;\nint main() {\n    int n, m;\n    cin >> n >> m;\n    Solution sol;\n    int result = sol.differenceOfSums(n, m);\n    cout << result << endl;\n    return 0;\n}",
        _id: {
          $oid: "68261a082d291ed70ff15c22",
        },
      },
    ],
    createdAt: {
      $date: "2025-05-15T16:44:56.498Z",
    },
    updatedAt: {
      $date: "2025-05-15T16:44:56.498Z",
    },
    __v: 0,
  };

const g = [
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
];
