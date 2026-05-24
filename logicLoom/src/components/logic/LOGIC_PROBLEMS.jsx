export const LOGIC_PROBLEMS = [
    {
      id: 1, title: "Check Even or Odd Number", category: "Conditions", difficulty: "Easy",
      description: "Given an integer N, determine whether it is Even or Odd.\n\nAn even number is divisible by 2 with no remainder. An odd number has a remainder of 1 when divided by 2.",
      input_format: "A single integer N.",
      output_format: "Print 'Even' if N is even, else print 'Odd'.",
      examples: [
        { input: "4", output: "Even", explanation: "4 % 2 == 0, so it is Even." },
        { input: "7", output: "Odd", explanation: "7 % 2 == 1, so it is Odd." },
      ],
      test_cases: [
        { input: "4", expected_output: "Even" },
        { input: "7", expected_output: "Odd" },
        { input: "0", expected_output: "Even" },
        { input: "-3", expected_output: "Odd" },
        { input: "100", expected_output: "Even" },
      ],
      constraints: "−10^9 ≤ N ≤ 10^9",
      hints: ["Use the modulo operator %.", "If N % 2 == 0, it's even."],
    },
    {
      id: 2, title: "Check Leap Year", category: "Conditions", difficulty: "Easy",
      description: "Given a year Y, determine if it is a Leap Year.\n\nA year is a leap year if:\n- It is divisible by 4 AND\n- If divisible by 100, it must also be divisible by 400.",
      input_format: "A single integer Y representing the year.",
      output_format: "Print 'Leap Year' or 'Not a Leap Year'.",
      examples: [
        { input: "2000", output: "Leap Year", explanation: "2000 is divisible by 400." },
        { input: "1900", output: "Not a Leap Year", explanation: "1900 divisible by 100 but not 400." },
        { input: "2024", output: "Leap Year", explanation: "2024 is divisible by 4 and not by 100." },
      ],
      test_cases: [
        { input: "2000", expected_output: "Leap Year" },
        { input: "1900", expected_output: "Not a Leap Year" },
        { input: "2024", expected_output: "Leap Year" },
        { input: "2023", expected_output: "Not a Leap Year" },
      ],
      constraints: "1 ≤ Y ≤ 9999",
      hints: ["Check divisibility by 400 first.", "Then check divisibility by 100.", "Then check divisibility by 4."],
    },
    {
      id: 3, title: "Find Largest of Three Numbers", category: "Conditions", difficulty: "Easy",
      description: "Given three integers A, B, and C, find and print the largest among them.",
      input_format: "Three space-separated integers A, B, C on a single line.",
      output_format: "Print the largest number.",
      examples: [
        { input: "3 7 5", output: "7", explanation: "7 is the largest among 3, 7, 5." },
        { input: "10 10 9", output: "10", explanation: "10 appears twice and is the maximum." },
      ],
      test_cases: [
        { input: "3 7 5", expected_output: "7" },
        { input: "10 10 9", expected_output: "10" },
        { input: "-1 -5 -3", expected_output: "-1" },
        { input: "100 200 150", expected_output: "200" },
      ],
      constraints: "−10^9 ≤ A, B, C ≤ 10^9",
      hints: ["Use if-else or the max() function.", "Compare A with B, then compare the result with C."],
    },
    {
      id: 4, title: "Check Prime Number", category: "Numbers", difficulty: "Easy",
      description: "Given a positive integer N, determine whether it is a Prime number.\n\nA prime number is a number greater than 1 that has no divisors other than 1 and itself.",
      input_format: "A single integer N.",
      output_format: "Print 'Prime' if N is prime, else print 'Not Prime'.",
      examples: [
        { input: "7", output: "Prime", explanation: "7 has no divisors other than 1 and 7." },
        { input: "12", output: "Not Prime", explanation: "12 is divisible by 2, 3, 4, 6." },
        { input: "1", output: "Not Prime", explanation: "1 is not considered prime by definition." },
      ],
      test_cases: [
        { input: "7", expected_output: "Prime" },
        { input: "12", expected_output: "Not Prime" },
        { input: "1", expected_output: "Not Prime" },
        { input: "2", expected_output: "Prime" },
        { input: "97", expected_output: "Prime" },
      ],
      constraints: "1 ≤ N ≤ 10^6",
      hints: ["Loop from 2 to √N.", "If any divisor found, it is not prime.", "Handle edge case: N = 1 is not prime."],
    },
    {
      id: 5, title: "Factorial of a Number", category: "Numbers", difficulty: "Easy",
      description: "Given a non-negative integer N, compute the factorial of N.\n\nFactorial of N (denoted N!) is the product of all positive integers from 1 to N.\n0! = 1 by definition.",
      input_format: "A single non-negative integer N.",
      output_format: "Print the factorial of N.",
      examples: [
        { input: "5", output: "120", explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120" },
        { input: "0", output: "1", explanation: "0! = 1 by definition." },
      ],
      test_cases: [
        { input: "5", expected_output: "120" },
        { input: "0", expected_output: "1" },
        { input: "1", expected_output: "1" },
        { input: "10", expected_output: "3628800" },
      ],
      constraints: "0 ≤ N ≤ 20",
      hints: ["Use a loop from 1 to N.", "Multiply result by each i.", "Alternatively use recursion."],
    },
    {
      id: 6, title: "Fibonacci Series", category: "Loops", difficulty: "Easy",
      description: "Given a positive integer N, print the first N terms of the Fibonacci series.\n\nFibonacci: 0, 1, 1, 2, 3, 5, 8, 13, ...\nEach term is the sum of the two preceding ones. F(0)=0, F(1)=1.",
      input_format: "A single integer N.",
      output_format: "Print the first N Fibonacci numbers separated by spaces.",
      examples: [
        { input: "7", output: "0 1 1 2 3 5 8", explanation: "First 7 terms of Fibonacci." },
        { input: "1", output: "0", explanation: "Only the first term." },
      ],
      test_cases: [
        { input: "7", expected_output: "0 1 1 2 3 5 8" },
        { input: "1", expected_output: "0" },
        { input: "2", expected_output: "0 1" },
        { input: "10", expected_output: "0 1 1 2 3 5 8 13 21 34" },
      ],
      constraints: "1 ≤ N ≤ 50",
      hints: ["Start with a=0, b=1.", "Each step: next = a + b, then a = b, b = next."],
    },
    {
      id: 7, title: "Reverse a Number", category: "Numbers", difficulty: "Easy",
      description: "Given an integer N, reverse its digits and print the reversed number.\n\nIgnore leading zeros in the output (e.g. reversing 100 gives 1).",
      input_format: "A single integer N.",
      output_format: "Print the reversed integer.",
      examples: [
        { input: "12345", output: "54321", explanation: "Digits reversed: 5,4,3,2,1." },
        { input: "-123", output: "-321", explanation: "Sign is preserved." },
        { input: "100", output: "1", explanation: "Leading zeros are dropped." },
      ],
      test_cases: [
        { input: "12345", expected_output: "54321" },
        { input: "-123", expected_output: "-321" },
        { input: "100", expected_output: "1" },
        { input: "0", expected_output: "0" },
      ],
      constraints: "−2^31 ≤ N ≤ 2^31 − 1",
      hints: ["Extract digits using % 10.", "Build reversed number by multiply by 10 and adding digit."],
    },
    {
      id: 8, title: "Palindrome Number", category: "Numbers", difficulty: "Easy",
      description: "Given an integer N, check if it reads the same forward and backward.\n\nNegative numbers are NOT palindromes.",
      input_format: "A single integer N.",
      output_format: "Print 'Palindrome' or 'Not Palindrome'.",
      examples: [
        { input: "121", output: "Palindrome", explanation: "121 reversed is 121." },
        { input: "-121", output: "Not Palindrome", explanation: "Negative numbers are not palindromes." },
        { input: "10", output: "Not Palindrome", explanation: "10 reversed is 01 which is 1 ≠ 10." },
      ],
      test_cases: [
        { input: "121", expected_output: "Palindrome" },
        { input: "-121", expected_output: "Not Palindrome" },
        { input: "10", expected_output: "Not Palindrome" },
        { input: "0", expected_output: "Palindrome" },
        { input: "12321", expected_output: "Palindrome" },
      ],
      constraints: "−2^31 ≤ N ≤ 2^31 − 1",
      hints: ["Convert number to string and reverse it.", "Or use the reverse-a-number approach."],
    },
    {
      id: 9, title: "Sum of Digits", category: "Numbers", difficulty: "Easy",
      description: "Given a non-negative integer N, compute the sum of all its digits.",
      input_format: "A single non-negative integer N.",
      output_format: "Print the sum of digits.",
      examples: [
        { input: "1234", output: "10", explanation: "1 + 2 + 3 + 4 = 10" },
        { input: "9", output: "9", explanation: "Single digit sum is itself." },
      ],
      test_cases: [
        { input: "1234", expected_output: "10" },
        { input: "9", expected_output: "9" },
        { input: "0", expected_output: "0" },
        { input: "9999", expected_output: "36" },
      ],
      constraints: "0 ≤ N ≤ 10^18",
      hints: ["Repeatedly extract the last digit using % 10.", "Divide N by 10 each time."],
    },
    {
      id: 10, title: "Multiplication Table", category: "Loops", difficulty: "Easy",
      description: "Given an integer N, print its multiplication table from 1 to 10.",
      input_format: "A single integer N.",
      output_format: "Print 10 lines: 'N x i = result' for i from 1 to 10.",
      examples: [
        { input: "3", output: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30", explanation: "Table of 3." },
      ],
      test_cases: [
        { input: "3", expected_output: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30" },
        { input: "5", expected_output: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50" },
      ],
      constraints: "1 ≤ N ≤ 100",
      hints: ["Loop i from 1 to 10.", "Print N, 'x', i, '=', N*i each line."],
    },
    {
      id: 11, title: "Armstrong Number", category: "Numbers", difficulty: "Easy",
      description: "Given a number N, check if it is an Armstrong number.\n\nAn Armstrong number of n digits is one where the sum of each digit raised to the power n equals the number itself.\n\nExample: 153 = 1³ + 5³ + 3³ = 153",
      input_format: "A single positive integer N.",
      output_format: "Print 'Armstrong' or 'Not Armstrong'.",
      examples: [
        { input: "153", output: "Armstrong", explanation: "1³+5³+3³ = 1+125+27 = 153" },
        { input: "370", output: "Armstrong", explanation: "3³+7³+0³ = 27+343+0 = 370" },
        { input: "100", output: "Not Armstrong", explanation: "1³+0³+0³ = 1 ≠ 100" },
      ],
      test_cases: [
        { input: "153", expected_output: "Armstrong" },
        { input: "370", expected_output: "Armstrong" },
        { input: "100", expected_output: "Not Armstrong" },
        { input: "9474", expected_output: "Armstrong" },
        { input: "123", expected_output: "Not Armstrong" },
      ],
      constraints: "1 ≤ N ≤ 10^9",
      hints: ["Count digits in N.", "For each digit d, compute d^(digit_count).", "Sum all and compare with N."],
    },
    {
      id: 12, title: "Check Perfect Number", category: "Numbers", difficulty: "Easy",
      description: "A perfect number is a positive integer that is equal to the sum of its proper divisors (all divisors excluding itself).\n\nFor example: 6 = 1 + 2 + 3",
      input_format: "A single positive integer N.",
      output_format: "Print 'Perfect' or 'Not Perfect'.",
      examples: [
        { input: "6", output: "Perfect", explanation: "Divisors of 6: 1, 2, 3. Sum = 6." },
        { input: "28", output: "Perfect", explanation: "Divisors: 1,2,4,7,14. Sum = 28." },
        { input: "12", output: "Not Perfect", explanation: "Divisors: 1,2,3,4,6. Sum = 16 ≠ 12." },
      ],
      test_cases: [
        { input: "6", expected_output: "Perfect" },
        { input: "28", expected_output: "Perfect" },
        { input: "12", expected_output: "Not Perfect" },
        { input: "496", expected_output: "Perfect" },
        { input: "100", expected_output: "Not Perfect" },
      ],
      constraints: "1 ≤ N ≤ 10^6",
      hints: ["Find all divisors from 1 to N-1.", "Sum them and compare to N."],
    },
    {
      id: 13, title: "Find GCD", category: "Numbers", difficulty: "Easy",
      description: "Given two positive integers A and B, find their Greatest Common Divisor (GCD).\n\nThe GCD is the largest number that divides both A and B without a remainder.",
      input_format: "Two space-separated positive integers A and B.",
      output_format: "Print the GCD of A and B.",
      examples: [
        { input: "12 18", output: "6", explanation: "GCD(12,18) = 6" },
        { input: "7 5", output: "1", explanation: "7 and 5 are coprime." },
      ],
      test_cases: [
        { input: "12 18", expected_output: "6" },
        { input: "7 5", expected_output: "1" },
        { input: "100 75", expected_output: "25" },
        { input: "36 24", expected_output: "12" },
      ],
      constraints: "1 ≤ A, B ≤ 10^9",
      hints: ["Use Euclidean algorithm: gcd(a, b) = gcd(b, a % b)", "Base case: gcd(a, 0) = a"],
    },
    {
      id: 14, title: "Sum of First N Natural Numbers", category: "Loops", difficulty: "Easy",
      description: "Given a positive integer N, compute the sum of all natural numbers from 1 to N.\n\nYou can use a loop or the formula: N*(N+1)/2",
      input_format: "A single positive integer N.",
      output_format: "Print the sum.",
      examples: [
        { input: "5", output: "15", explanation: "1+2+3+4+5 = 15" },
        { input: "100", output: "5050", explanation: "Sum of 1 to 100 = 5050." },
      ],
      test_cases: [
        { input: "5", expected_output: "15" },
        { input: "100", expected_output: "5050" },
        { input: "1", expected_output: "1" },
        { input: "10", expected_output: "55" },
      ],
      constraints: "1 ≤ N ≤ 10^6",
      hints: ["Formula: N*(N+1)/2", "Or loop from 1 to N and accumulate sum."],
    },
    {
      id: 15, title: "Print Numbers from 1 to N", category: "Loops", difficulty: "Easy",
      description: "Given a positive integer N, print all numbers from 1 to N, each on a new line.",
      input_format: "A single positive integer N.",
      output_format: "N lines, printing numbers 1 to N.",
      examples: [
        { input: "5", output: "1\n2\n3\n4\n5", explanation: "Print 1 through 5." },
      ],
      test_cases: [
        { input: "5", expected_output: "1\n2\n3\n4\n5" },
        { input: "3", expected_output: "1\n2\n3" },
        { input: "1", expected_output: "1" },
      ],
      constraints: "1 ≤ N ≤ 1000",
      hints: ["Simple for loop from 1 to N."],
    },
    {
      id: 16, title: "Sum of Even Numbers", category: "Loops", difficulty: "Easy",
      description: "Given a positive integer N, find the sum of all even numbers from 1 to N (inclusive).",
      input_format: "A single positive integer N.",
      output_format: "Print the sum of all even numbers up to N.",
      examples: [
        { input: "10", output: "30", explanation: "2+4+6+8+10 = 30" },
        { input: "7", output: "12", explanation: "2+4+6 = 12 (7 is odd, so we stop at 6)." },
      ],
      test_cases: [
        { input: "10", expected_output: "30" },
        { input: "7", expected_output: "12" },
        { input: "1", expected_output: "0" },
        { input: "20", expected_output: "110" },
      ],
      constraints: "1 ≤ N ≤ 10^6",
      hints: ["Loop from 2 to N, step 2.", "Or use formula: floor(N/2) * (floor(N/2) + 1)"],
    },
    {
      id: 17, title: "Check Vowel or Consonant", category: "Conditions", difficulty: "Easy",
      description: "Given a single English alphabet character, determine if it is a Vowel or Consonant.\n\nVowels are: a, e, i, o, u (case-insensitive).",
      input_format: "A single character (letter).",
      output_format: "Print 'Vowel' or 'Consonant'.",
      examples: [
        { input: "a", output: "Vowel", explanation: "'a' is a vowel." },
        { input: "B", output: "Consonant", explanation: "'B' is a consonant." },
        { input: "U", output: "Vowel", explanation: "'U' is a vowel (case-insensitive)." },
      ],
      test_cases: [
        { input: "a", expected_output: "Vowel" },
        { input: "B", expected_output: "Consonant" },
        { input: "U", expected_output: "Vowel" },
        { input: "z", expected_output: "Consonant" },
        { input: "e", expected_output: "Vowel" },
      ],
      constraints: "Input is a single English letter (a-z or A-Z).",
      hints: ["Convert to lowercase first.", "Check if character is in 'aeiou'."],
    },
    {
      id: 18, title: "Find ASCII Value of Character", category: "Strings", difficulty: "Easy",
      description: "Given a character, print its ASCII value.",
      input_format: "A single character.",
      output_format: "Print the ASCII integer value of the character.",
      examples: [
        { input: "A", output: "65", explanation: "ASCII value of 'A' is 65." },
        { input: "a", output: "97", explanation: "ASCII value of 'a' is 97." },
        { input: "0", output: "48", explanation: "ASCII value of '0' is 48." },
      ],
      test_cases: [
        { input: "A", expected_output: "65" },
        { input: "a", expected_output: "97" },
        { input: "0", expected_output: "48" },
        { input: "Z", expected_output: "90" },
      ],
      constraints: "Input is a single printable ASCII character.",
      hints: ["In Python: ord(char)", "In Java: (int) char", "In C/C++: (int) char or printf('%d')"],
    },
    {
      id: 19, title: "Find Maximum Element in Array", category: "Arrays", difficulty: "Easy",
      description: "Given an array of N integers, find and print the maximum element.",
      input_format: "First line: integer N.\nSecond line: N space-separated integers.",
      output_format: "Print the maximum element.",
      examples: [
        { input: "5\n3 1 4 1 5", output: "5", explanation: "Maximum among [3,1,4,1,5] is 5." },
        { input: "3\n-1 -5 -2", output: "-1", explanation: "Maximum of negative numbers is -1." },
      ],
      test_cases: [
        { input: "5\n3 1 4 1 5", expected_output: "5" },
        { input: "3\n-1 -5 -2", expected_output: "-1" },
        { input: "1\n42", expected_output: "42" },
        { input: "4\n10 20 20 10", expected_output: "20" },
      ],
      constraints: "1 ≤ N ≤ 10^5\n−10^9 ≤ arr[i] ≤ 10^9",
      hints: ["Initialize max to the first element.", "Loop and update max whenever arr[i] > max."],
    },
    {
      id: 20, title: "Find Sum of Array Elements", category: "Arrays", difficulty: "Easy",
      description: "Given an array of N integers, calculate and print their sum.",
      input_format: "First line: integer N.\nSecond line: N space-separated integers.",
      output_format: "Print the sum of all elements.",
      examples: [
        { input: "5\n1 2 3 4 5", output: "15", explanation: "1+2+3+4+5 = 15." },
        { input: "3\n-1 2 -3", output: "-2", explanation: "-1+2-3 = -2." },
      ],
      test_cases: [
        { input: "5\n1 2 3 4 5", expected_output: "15" },
        { input: "3\n-1 2 -3", expected_output: "-2" },
        { input: "1\n100", expected_output: "100" },
        { input: "4\n10 20 30 40", expected_output: "100" },
      ],
      constraints: "1 ≤ N ≤ 10^5\n−10^9 ≤ arr[i] ≤ 10^9",
      hints: ["Initialize sum to 0.", "Loop through array and add each element."],
    },
    {
      id: 21, title: "Positive Negative Zero", category: "Conditions", difficulty: "Easy",
      description: "Given an integer N, determine whether it is Positive, Negative, or Zero.",
      input_format: "A single integer N.",
      output_format: "Print 'Positive', 'Negative', or 'Zero'.",
      examples: [
        { input: "5", output: "Positive", explanation: "5 > 0, so it is Positive." },
        { input: "-3", output: "Negative", explanation: "-3 < 0, so it is Negative." },
        { input: "0", output: "Zero", explanation: "0 is neither positive nor negative." },
      ],
      test_cases: [
        { input: "5", expected_output: "Positive" },
        { input: "-3", expected_output: "Negative" },
        { input: "0", expected_output: "Zero" },
        { input: "100", expected_output: "Positive" },
        { input: "-1", expected_output: "Negative" },
      ],
      constraints: "−10^9 ≤ N ≤ 10^9",
      hints: ["Use if-elif-else.", "Check if N > 0, N < 0, or N == 0."],
    },
    {
      id: 22, title: "Largest of Three Numbers", category: "Conditions", difficulty: "Easy",
      description: "Given three integers A, B, and C on the same line, find and print the largest among them.",
      input_format: "Three space-separated integers A, B, C.",
      output_format: "Print the largest number.",
      examples: [
        { input: "3 7 5", output: "7", explanation: "7 is the largest." },
        { input: "10 10 9", output: "10", explanation: "10 is the largest." },
        { input: "-1 -5 -3", output: "-1", explanation: "-1 is the largest among negatives." },
      ],
      test_cases: [
        { input: "3 7 5", expected_output: "7" },
        { input: "10 10 9", expected_output: "10" },
        { input: "-1 -5 -3", expected_output: "-1" },
        { input: "100 200 150", expected_output: "200" },
      ],
      constraints: "−10^9 ≤ A, B, C ≤ 10^9",
      hints: ["Use max(A, B, C) or nested if-else."],
    },
    {
      id: 23, title: "Check Leap Year", category: "Conditions", difficulty: "Easy",
      description: "Given a year Y, determine if it is a Leap Year.\n\nA year is a leap year if:\n- It is divisible by 4, AND\n- If divisible by 100, it must also be divisible by 400.",
      input_format: "A single integer Y representing the year.",
      output_format: "Print 'Leap Year' or 'Not a Leap Year'.",
      examples: [
        { input: "2000", output: "Leap Year", explanation: "2000 is divisible by 400." },
        { input: "1900", output: "Not a Leap Year", explanation: "1900 is divisible by 100 but not 400." },
        { input: "2024", output: "Leap Year", explanation: "2024 is divisible by 4 but not 100." },
      ],
      test_cases: [
        { input: "2000", expected_output: "Leap Year" },
        { input: "1900", expected_output: "Not a Leap Year" },
        { input: "2024", expected_output: "Leap Year" },
        { input: "2023", expected_output: "Not a Leap Year" },
        { input: "1600", expected_output: "Leap Year" },
      ],
      constraints: "1 ≤ Y ≤ 9999",
      hints: ["Check divisible by 400 first.", "Then check divisible by 100.", "Then check divisible by 4."],
    },
    {
      id: 24, title: "Vowel or Consonant", category: "Conditions", difficulty: "Easy",
      description: "Given a single English alphabet character, determine if it is a Vowel or Consonant.\n\nVowels: a, e, i, o, u (case-insensitive).",
      input_format: "A single character (a-z or A-Z).",
      output_format: "Print 'Vowel' or 'Consonant'.",
      examples: [
        { input: "a", output: "Vowel", explanation: "'a' is a vowel." },
        { input: "B", output: "Consonant", explanation: "'B' is a consonant." },
        { input: "U", output: "Vowel", explanation: "'U' is a vowel (case-insensitive)." },
      ],
      test_cases: [
        { input: "a", expected_output: "Vowel" },
        { input: "B", expected_output: "Consonant" },
        { input: "U", expected_output: "Vowel" },
        { input: "z", expected_output: "Consonant" },
      ],
      constraints: "Input is a single English letter.",
      hints: ["Convert to lowercase first.", "Check if it is in 'aeiou'."],
    },
    {
      id: 25, title: "Alphabet Case Check", category: "Conditions", difficulty: "Easy",
      description: "Given a single character, determine if it is Uppercase, Lowercase, or Neither (digit/special char).",
      input_format: "A single character.",
      output_format: "Print 'Uppercase', 'Lowercase', or 'Neither'.",
      examples: [
        { input: "A", output: "Uppercase", explanation: "'A' is uppercase." },
        { input: "a", output: "Lowercase", explanation: "'a' is lowercase." },
        { input: "1", output: "Neither", explanation: "'1' is a digit." },
      ],
      test_cases: [
        { input: "A", expected_output: "Uppercase" },
        { input: "a", expected_output: "Lowercase" },
        { input: "1", expected_output: "Neither" },
        { input: "Z", expected_output: "Uppercase" },
        { input: "z", expected_output: "Lowercase" },
      ],
      constraints: "Input is a single printable character.",
      hints: ["In Python: isupper(), islower()", "In C/C++: isupper(), islower() from ctype.h"],
    },
    {
      id: 26, title: "Divisibility Check", category: "Conditions", difficulty: "Easy",
      description: "Given two integers N and D, check if N is divisible by D.\n\nA number N is divisible by D if N % D == 0.",
      input_format: "Two space-separated integers N and D.",
      output_format: "Print 'Divisible' or 'Not Divisible'.",
      examples: [
        { input: "10 5", output: "Divisible", explanation: "10 % 5 == 0." },
        { input: "7 3", output: "Not Divisible", explanation: "7 % 3 == 1 ≠ 0." },
      ],
      test_cases: [
        { input: "10 5", expected_output: "Divisible" },
        { input: "7 3", expected_output: "Not Divisible" },
        { input: "100 10", expected_output: "Divisible" },
        { input: "9 2", expected_output: "Not Divisible" },
      ],
      constraints: "−10^9 ≤ N ≤ 10^9, 1 ≤ D ≤ 10^9",
      hints: ["Use the modulo operator %.", "If N % D == 0, it's divisible."],
    },
    {
      id: 27, title: "Triangle Type Classifier", category: "Conditions", difficulty: "Easy",
      description: "Given three sides A, B, C of a triangle, classify it as:\n- Equilateral (all sides equal)\n- Isosceles (exactly two sides equal)\n- Scalene (all sides different)\n\nAssume the sides always form a valid triangle.",
      input_format: "Three space-separated integers A B C.",
      output_format: "Print 'Equilateral', 'Isosceles', or 'Scalene'.",
      examples: [
        { input: "3 3 3", output: "Equilateral", explanation: "All sides equal." },
        { input: "3 3 4", output: "Isosceles", explanation: "Two sides equal." },
        { input: "3 4 5", output: "Scalene", explanation: "All sides different." },
      ],
      test_cases: [
        { input: "3 3 3", expected_output: "Equilateral" },
        { input: "3 3 4", expected_output: "Isosceles" },
        { input: "3 4 5", expected_output: "Scalene" },
        { input: "5 5 5", expected_output: "Equilateral" },
      ],
      constraints: "1 ≤ A, B, C ≤ 10^4",
      hints: ["Check A == B == C for Equilateral.", "Check if any two sides are equal for Isosceles."],
    },
    {
      id: 28, title: "Grade Calculator", category: "Conditions", difficulty: "Easy",
      description: "Given a score (0–100), print the grade:\n- A: 90–100\n- B: 80–89\n- C: 70–79\n- D: 60–69\n- F: below 60",
      input_format: "A single integer score (0–100).",
      output_format: "Print the grade letter: A, B, C, D, or F.",
      examples: [
        { input: "95", output: "A", explanation: "95 is in 90-100 range." },
        { input: "72", output: "C", explanation: "72 is in 70-79 range." },
        { input: "55", output: "F", explanation: "55 is below 60." },
      ],
      test_cases: [
        { input: "95", expected_output: "A" },
        { input: "85", expected_output: "B" },
        { input: "72", expected_output: "C" },
        { input: "65", expected_output: "D" },
        { input: "55", expected_output: "F" },
      ],
      constraints: "0 ≤ score ≤ 100",
      hints: ["Use if-elif chain.", "Check from highest to lowest."],
    },
    {
      id: 29, title: "Body Mass Index", category: "Conditions", difficulty: "Easy",
      description: "Given weight (kg) and height (m), compute BMI = weight / height² and classify:\n- Underweight: BMI < 18.5\n- Normal: 18.5 ≤ BMI < 25\n- Overweight: 25 ≤ BMI < 30\n- Obese: BMI ≥ 30",
      input_format: "Two space-separated numbers: weight (kg) and height (m).",
      output_format: "Print the BMI category.",
      examples: [
        { input: "70 1.75", output: "Normal", explanation: "BMI = 70/1.75² = 22.86" },
        { input: "50 1.75", output: "Underweight", explanation: "BMI = 50/1.75² = 16.33" },
      ],
      test_cases: [
        { input: "70 1.75", expected_output: "Normal" },
        { input: "50 1.75", expected_output: "Underweight" },
        { input: "90 1.75", expected_output: "Overweight" },
        { input: "120 1.75", expected_output: "Obese" },
      ],
      constraints: "1 ≤ weight ≤ 500, 0.5 ≤ height ≤ 3.0",
      hints: ["BMI = weight / (height * height)", "Compare BMI against 18.5, 25, 30."],
    },
    {
      id: 30, title: "Even or Odd", category: "Conditions", difficulty: "Easy",
      description: "Given an integer N, print 'Even' if it is even, or 'Odd' if it is odd.",
      input_format: "A single integer N.",
      output_format: "Print 'Even' or 'Odd'.",
      examples: [
        { input: "4", output: "Even" },
        { input: "7", output: "Odd" },
      ],
      test_cases: [
        { input: "4", expected_output: "Even" },
        { input: "7", expected_output: "Odd" },
        { input: "0", expected_output: "Even" },
        { input: "-3", expected_output: "Odd" },
      ],
      constraints: "−10^9 ≤ N ≤ 10^9",
      hints: ["Use the modulo operator %.", "If N % 2 == 0, it's even."],
    },
    {
      id: 31, title: "Check Digit", category: "Conditions", difficulty: "Easy",
      description: "Given a single character, determine if it is a digit (0–9) or not.",
      input_format: "A single character.",
      output_format: "Print 'Digit' or 'Not a Digit'.",
      examples: [
        { input: "5", output: "Digit" },
        { input: "a", output: "Not a Digit" },
      ],
      test_cases: [
        { input: "5", expected_output: "Digit" },
        { input: "a", expected_output: "Not a Digit" },
        { input: "0", expected_output: "Digit" },
        { input: "!", expected_output: "Not a Digit" },
      ],
      constraints: "Input is a single character.",
      hints: ["In Python: char.isdigit()", "In C/C++: isdigit() from ctype.h"],
    },
    {
      id: 32, title: "Day Name from Number", category: "Conditions", difficulty: "Easy",
      description: "Given a number 1–7, print the corresponding day name:\n1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday, 7=Sunday.",
      input_format: "A single integer from 1 to 7.",
      output_format: "Print the day name.",
      examples: [
        { input: "1", output: "Monday" },
        { input: "5", output: "Friday" },
        { input: "7", output: "Sunday" },
      ],
      test_cases: [
        { input: "1", expected_output: "Monday" },
        { input: "3", expected_output: "Wednesday" },
        { input: "5", expected_output: "Friday" },
        { input: "7", expected_output: "Sunday" },
      ],
      constraints: "1 ≤ N ≤ 7",
      hints: ["Use if-elif or a list/array.", "days = ['Monday','Tuesday',...]"],
    },
    {
      id: 33, title: "Month Name from Number", category: "Conditions", difficulty: "Easy",
      description: "Given a number 1–12, print the corresponding month name (January, February, ..., December).",
      input_format: "A single integer from 1 to 12.",
      output_format: "Print the month name.",
      examples: [
        { input: "1", output: "January" },
        { input: "12", output: "December" },
        { input: "6", output: "June" },
      ],
      test_cases: [
        { input: "1", expected_output: "January" },
        { input: "6", expected_output: "June" },
        { input: "12", expected_output: "December" },
        { input: "9", expected_output: "September" },
      ],
      constraints: "1 ≤ N ≤ 12",
      hints: ["Use a list: months = ['January','February',...]", "months[N-1] gives the answer."],
    },
    {
      id: 34, title: "Season Based on Month", category: "Conditions", difficulty: "Easy",
      description: "Given a month number (1–12), print the season:\n- Spring: March(3), April(4), May(5)\n- Summer: June(6), July(7), August(8)\n- Autumn: September(9), October(10), November(11)\n- Winter: December(12), January(1), February(2)",
      input_format: "A single integer (month number 1–12).",
      output_format: "Print the season name.",
      examples: [
        { input: "3", output: "Spring" },
        { input: "7", output: "Summer" },
        { input: "12", output: "Winter" },
      ],
      test_cases: [
        { input: "3", expected_output: "Spring" },
        { input: "7", expected_output: "Summer" },
        { input: "10", expected_output: "Autumn" },
        { input: "1", expected_output: "Winter" },
      ],
      constraints: "1 ≤ month ≤ 12",
      hints: ["Group months: Spring=[3,4,5], Summer=[6,7,8], etc.", "Use if month in [3,4,5] ..."],
    },
    {
      id: 35, title: "Simple Calculator", category: "Conditions", difficulty: "Easy",
      description: "Given two numbers A and B, and an operator (+, -, *, /), perform the operation and print the result.\n\nFor division, print the result as a float. If dividing by zero, print 'Error'.",
      input_format: "First line: two space-separated numbers A B.\nSecond line: operator (+, -, *, /).",
      output_format: "Print the result or 'Error' for division by zero.",
      examples: [
        { input: "10 5\n+", output: "15", explanation: "10 + 5 = 15" },
        { input: "10 0\n/", output: "Error", explanation: "Division by zero." },
      ],
      test_cases: [
        { input: "10 5\n+", expected_output: "15" },
        { input: "10 5\n-", expected_output: "5" },
        { input: "10 5\n*", expected_output: "50" },
        { input: "10 5\n/", expected_output: "2.0" },
        { input: "10 0\n/", expected_output: "Error" },
      ],
      constraints: "−10^9 ≤ A, B ≤ 10^9",
      hints: ["Read operator separately.", "Handle division by zero case first."],
    },
  ];
  
  export const CATEGORIES = ["All", "Numbers", "Loops", "Conditions", "Strings", "Arrays"];
  
  export const CATEGORY_COLORS = {
    Numbers: { bg: "bg-blue-100 text-blue-700", dot: "bg-blue-500" },
    Loops: { bg: "bg-purple-100 text-purple-700", dot: "bg-purple-500" },
    Conditions: { bg: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
    Strings: { bg: "bg-pink-100 text-pink-700", dot: "bg-pink-500" },
    Arrays: { bg: "bg-indigo-100 text-indigo-700", dot: "bg-indigo-500" },
  };
  
  export const STARTER_TEMPLATES = {
    python: (title) => `# ${title}
  import sys
  input = sys.stdin.readline
  
  def solve():
      n = int(input())
      # Write your solution here
      print(n)
  
  solve()`,
    java: (title) => `// ${title}
  import java.util.*;
  
  public class Solution {
      public static void main(String[] args) {
          Scanner sc = new Scanner(System.in);
          // Write your solution here
          
      }
  }`,
    javascript: (title) => `// ${title}
  const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
  let idx = 0;
  
  function solve() {
      const n = parseInt(lines[idx++]);
      // Write your solution here
      console.log(n);
  }
  
  solve();`,
    cpp: (title) => `// ${title}
  #include <bits/stdc++.h>
  using namespace std;
  
  int main() {
      ios_base::sync_with_stdio(false);
      cin.tie(NULL);
      // Write your solution here
      
      return 0;
  }`,
    c: (title) => `// ${title}
  #include <stdio.h>
  #include <string.h>
  
  int main() {
      // Write your solution here
      
      return 0;
  }`,
  };