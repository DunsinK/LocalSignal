# First Duplicate

Given an array `a` that contains only numbers in the range from `1` to `a.length`, find the first duplicate number for which the second occurrence has the minimal index.

In other words, if there are more than one duplicated numbers, return the number for which the second occurrence has a smaller index than the second occurrence of the other number. If there are no such elements, return `-1`.

## Example

```
Input: a = [2, 1, 3, 5, 3, 2]
Output: 3
Explanation: The second 3 appears before the second 2.
```

## Constraints

- `1 <= a.length <= 10^5`
- `1 <= a[i] <= a.length`

## Notes

Write your solution in the function stub. Do not change the function name.
