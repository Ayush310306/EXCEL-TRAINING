# Meal-planning training workbook

This version replaces the generic sales, product, employee, student and inventory examples with a customer meal-planning workflow.

## Worksheets

- **Customer Master** — status, client ID, full name, default address, V/NV, ingredient allergies/dislikes, Custom/GS, meal slots, days, diet, CAT portion category, Std/IC and CAT Check. (Rider Code, Gender and Location were removed.)
- **Meal Details** — request type, requests, Meal GS, Day GS, B/L/S/D flags, status, one-day and long-term instructions, V/NV standing instruction, additions, removals and allergy/dislike.
- **Menu** — date, day, diet, dietary preference, meal type and the 126 dish names supplied for the trainer.
- **Nutrition** — 17 supplied macro baseline rows: Diet, CAT, MEAL, CAL, PROTEIN, CARBS, FATS. (Recipe Protein, Recipe Carbs, Recipe Fats and Calorie Ratio were removed.)
- **Summary** — formula-driven customer and menu metrics.
- **Practice areas** — every worksheet has a highlighted PRACTICE AREA to the right of its data (label column, ANSWER column and, on Nutrition and Menu, a fill-down column). Exercises are answered on the worksheet whose data they use, so practice is spread across Customer Master, Meal Details, Menu, Nutrition and Summary instead of only Summary.

## Business rules represented

- `V` / `NV` are retained as the customer food preference codes.
- Allergy/Dislikes are ingredient exclusions or dislikes.
- `Custom` / `GS` is retained as the meal plan type.
- `CAT` is a numeric portion category. The supplied nutrition reference table uses CAT 2–5.
- Diet values are `PF`, `CS` and `Keto`.
- `Day (GS)` supports comma-separated multiple days from Monday to Sunday.
- `B`, `L`, `S`, `D` mean Breakfast, Lunch, Snack and Dinner. `1` means included in the plan; `-1` means not included.

## Nutrition formulas

- **PF:** protein, carbs and fats are the supplied gram values, entered directly (the Recipe columns and Calorie Ratio no longer exist).
- **CS:** protein = `ROUND(CAL * 0.15 / 4, 0)`, carbs = `ROUND(CAL * 0.50 / 4, 0)`, fats = `ROUND(CAL * 0.35 / 9, 0)`.
- **Keto:** protein = `ROUND(CAL * 0.15 / 4, 0)`, carbs = `ROUND(CAL * 0.10 / 4, 0)`, fats = `ROUND(CAL * 0.75 / 9, 0)`.

The sample customer records are fictional training examples; no actual customer rows were supplied. The menu dish names and 17 macro baseline rows are taken from the information supplied for this project.

## Run locally

```bash
npm install
npm run dev
```

Run checks with `npm test` after installing dependencies.
