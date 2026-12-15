Percentages show up everywhere: discounts, tax, tips, interest rates, exam scores, conversion rates and salary rises. Almost every percentage question, though, is one of five calculations. Once you can recognise which one you are looking at, the arithmetic is simple.

This guide gives each formula with a worked example, then covers the mistakes that catch people out: reversing a percentage, stacking discounts, and confusing *percent* with *percentage points*. Each formula matches a mode of the [Percentage Calculator](/tools/percentage-calculator), so you can check your answers as you go.

## What "percent" means

*Per cent* means "per hundred". 18% is 18 per 100, or 18/100, or **0.18**. Every formula below becomes easy once you convert the percentage to a decimal by dividing by 100:

| Percent | Decimal |
|---|---|
| 5% | 0.05 |
| 18% | 0.18 |
| 75% | 0.75 |
| 100% | 1 |
| 120% | 1.2 |
| 0.5% | 0.005 |

## 1. What is X% of Y?

**Formula:** `result = (X / 100) × Y`

**Example:** what is 18% of 250?

```
0.18 × 250 = 45
```

Use this for tips, tax amounts, commissions and discounts in currency.

**Shortcut for mental maths:** "X% of Y" equals "Y% of X". 8% of 50 is hard, but 50% of 8 is easy: **4**.

## 2. X is what percent of Y?

**Formula:** `percent = (X / Y) × 100`

**Example:** you scored 45 out of 250. What percentage is that?

```
(45 / 250) × 100 = 18%
```

Use this for test scores, the share of a budget, conversion rates (purchases ÷ visitors), or "what fraction of the work is done".

The most common mistake is dividing the wrong way round. The value that comes **after "of"** (the whole) goes on the bottom.

## 3. Percentage change (increase or decrease)

**Formula:** `change = ((new − old) / old) × 100`

**Example:** a price goes from 80 to 100.

```
((100 − 80) / 80) × 100 = +25%
```

**Example:** a price goes from 100 to 80.

```
((80 − 100) / 100) × 100 = −20%
```

Notice that the same 20-unit difference is a **25% increase** in one direction and a **20% decrease** in the other. The change is always measured relative to the **starting** value, and the starting value is different in each case.

Use this for price changes, growth rates, year-over-year comparisons and performance improvements. Percentage change from a starting value of zero is undefined, because you cannot divide by zero.

## 4. Add or subtract a percentage

**Formula:** `result = Y × (1 + X / 100)` to add, and `result = Y × (1 − X / 100)` to subtract

**Example:** add 20% VAT to a price of 50.

```
50 × 1.20 = 60
```

**Example:** take 15% off 80.

```
80 × 0.85 = 68
```

Multiplying by `1.20` does the "find 20% and add it" step in one go, which avoids rounding errors and is easier to use in spreadsheets.

## 5. Reverse percentage: find the original value

**Formula:** `original = X / (Y / 100)`, which answers "X is Y% of what?"

This is the formula people get wrong most often.

**Example:** a jacket costs 60 after a 25% discount. What was the original price?

The tempting answer is "add 25% back": 60 × 1.25 = 75. **That is wrong.** The discount was 25% *of the original*, not of 60. After the discount, 60 is **75%** of the original:

```
60 / 0.75 = 80
```

Check: 25% of 80 is 20, and 80 − 20 = 60. ✓

**Example: removing VAT.** A receipt total of 120 includes 20% VAT. What was the price before tax?

```
120 / 1.20 = 100      (so the VAT was 20, not 24)
```

Taking 20% *off* 120 gives 96, which is wrong for the same reason. To remove a percentage that was *added*, divide by `1 + rate`. To undo a percentage that was *subtracted*, divide by `1 − rate`.

## Common traps

### Percentages do not cancel out

A price rises 10%, then falls 10%. Is it back where it started?

```
100 × 1.10 = 110
110 × 0.90 = 99
```

No. It is **1% lower**, because the decrease was applied to a larger number. The same thing happens in investing: a 50% loss needs a **100% gain** to recover (50 → 100).

### Stacked discounts are not added

"20% off, plus an extra 10% at checkout" is not 30% off:

```
100 × 0.80 × 0.90 = 72     → 28% off in total
```

Successive percentages **multiply**. To combine two changes, multiply their factors: `(1 − 0.20) × (1 − 0.10) = 0.72`.

### Percent vs percentage points

An interest rate rises from 4% to 5%. Did it rise by 1% or by 25%?

- It rose by **1 percentage point** (5 − 4).
- It rose by **25 percent** (1 ÷ 4 × 100).

Both statements are true, and news headlines exploit the difference. When you compare two percentages, say "percentage points" for the simple difference, and "percent" only for the relative change.

### Do not average percentages directly

Store A converted 10% of 1,000 visitors (100 sales), and store B converted 50% of 10 visitors (5 sales). The combined conversion rate is not (10% + 50%) / 2 = 30%:

```
(100 + 5) / (1,000 + 10) × 100 = 10.4%
```

To combine rates, add up the underlying counts and calculate again. A simple average gives the small store as much weight as the large one.

### Compound growth

Growth of 5% per year for 3 years is not 15%:

```
1.05 × 1.05 × 1.05 = 1.157625     → 15.76% in total
```

Each year's growth applies to the previous year's total. For *n* periods at rate *r*, the total factor is `(1 + r)^n`.

## Everyday examples

| Question | Formula type | Calculation | Answer |
|---|---|---|---|
| 15% tip on a 64.80 bill | X% of Y | 0.15 × 64.80 | 9.72 |
| 42 correct answers out of 60 | X is what % of Y | 42 ÷ 60 × 100 | 70% |
| Salary from 50,000 to 54,000 | % change | 4,000 ÷ 50,000 × 100 | +8% |
| Add 8.25% sales tax to 200 | Add % | 200 × 1.0825 | 216.50 |
| Sale price 36 after 40% off; original? | Reverse | 36 ÷ 0.60 | 60 |
| 30 is 12% of what number? | Reverse | 30 ÷ 0.12 | 250 |

## Percentages in spreadsheets

In Excel and Google Sheets, `18%` in a cell is stored as `0.18`, so the formulas are short:

```
=B2*C2           what is C2% of B2
=A2/B2           A2 as a percentage of B2 (format the cell as %)
=(B2-A2)/A2      percentage change from A2 to B2
=B2*(1+C2)       add C2% to B2
=B2/(1-C2)       original price before a C2% discount
```

A common error is typing `18` instead of `18%` or `0.18`. That makes the result 100 times too large.

## Summary

| You want to find… | Formula |
|---|---|
| X% of Y | `X/100 × Y` |
| X as a percentage of Y | `X/Y × 100` |
| Percentage change from A to B | `(B − A)/A × 100` |
| Y increased by X% | `Y × (1 + X/100)` |
| Y decreased by X% | `Y × (1 − X/100)` |
| The original value, when X is Y% of it | `X ÷ (Y/100)` |

Remember the three rules that prevent most mistakes: changes are measured from the **starting** value, successive percentages **multiply**, and to reverse a percentage you **divide** rather than adding or subtracting it back.

The [Percentage Calculator](/tools/percentage-calculator) has a mode for each formula, shows the result as you type, and tells you whether a change is an increase or a decrease.
