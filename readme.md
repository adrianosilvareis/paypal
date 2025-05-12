Problem Description:
You are given a string S consisting of alphanumeric characters and dashes (-). The string is divided into groups by dashes. You are also given an integer K.

Reformat the string so that:

Each group contains exactly K characters, except for the first group, which can be shorter but must have at least one character.

All lowercase letters are converted to uppercase.

All extra dashes are removed and reinserted correctly.

Input:

S → string, length up to 10⁵, alphanumeric and dashes only.

K → positive integer.

Output:

The reformatted string.

Examples:

js
Copy
Edit
Input: S = "5F3Z-2e-9-w", K = 4
Output: "5F3Z-2E9W"

Input: S = "2-5g-3-J", K = 2
Output: "2-5G-3J"
Requirements:
✅ Correctly handle uppercase/lowercase conversion.
✅ Remove unnecessary dashes and reformat groups accurately.
✅ Consider efficiency for large inputs.
✅ Write clean, well-structured code.
✅ (Optional) Use TypeScript.
✅ (Optional) Include unit tests.