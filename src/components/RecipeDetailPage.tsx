import { useEffect, useState } from 'react';
import { RECIPES } from '../data/recipes';

interface RecipeDetailPageProps {
  recipeId: string;
  onNavigateIndex: () => void;
  onNavigateRecipe: (id: string) => void;
}

function parseServings(label: string): { prefix: string; count: number } {
  const match = label.match(/^(.*?)(\d+)\s*$/);
  if (!match) return { prefix: 'Serves ', count: 2 };
  return { prefix: match[1], count: parseInt(match[2], 10) };
}

function formatAmount(val: number): string {
  if (val >= 20) {
    return String(Math.round(val));
  }
  const whole = Math.floor(val + 1e-6);
  const frac = val - whole;
  const fractions: [number, string][] = [
    [0, ''],
    [0.25, '1/4'],
    [1 / 3, '1/3'],
    [0.5, '1/2'],
    [2 / 3, '2/3'],
    [0.75, '3/4'],
    [1, ''],
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const f of fractions) {
    const d = Math.abs(frac - f[0]);
    if (d < minDiff) {
      minDiff = d;
      best = f;
    }
  }
  if (minDiff <= 0.09) {
    if (best[0] === 1) return String(whole + 1);
    if (best[1] === '') return String(whole);
    return whole > 0 ? `${whole} ${best[1]}` : best[1];
  }
  const rounded = Math.round(val * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function scaleIngredient(text: string, factor: number): string {
  if (Math.abs(factor - 1) < 1e-6) return text;
  return text.replace(/(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)/g, (token) => {
    let num = 0;
    if (token.includes(' ')) {
      const parts = token.split(/\s+/);
      const fracParts = parts[1].split('/');
      num = parseFloat(parts[0]) + parseFloat(fracParts[0]) / parseFloat(fracParts[1]);
    } else if (token.includes('/')) {
      const fracParts = token.split('/');
      num = parseFloat(fracParts[0]) / parseFloat(fracParts[1]);
    } else {
      num = parseFloat(token);
    }
    if (Number.isNaN(num)) return token;
    return formatAmount(num * factor);
  });
}

export function RecipeDetailPage({
  recipeId,
  onNavigateIndex,
  onNavigateRecipe,
}: RecipeDetailPageProps) {
  const activeId = RECIPES[recipeId] ? recipeId : '01';
  const recipe = RECIPES[activeId];
  const parsedServings = parseServings(recipe.servings);

  const [currentServings, setCurrentServings] = useState<number>(parsedServings.count);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCurrentServings(parseServings(recipe.servings).count);
    setCheckedIngredients({});
    setDoneSteps({});
  }, [activeId, recipe.servings]);

  const nextNum = String((parseInt(activeId, 10) % 10) + 1).padStart(2, '0');
  const nextRecipe = RECIPES[nextNum];
  const nextLabel = `Next: ${nextNum} ${nextRecipe.title.split(' ').slice(0, 2).join(' ')}`;

  const factor = currentServings / parsedServings.count;
  const totalIng = recipe.ingredients.length;
  const checkedCount = Object.values(checkedIngredients).filter(Boolean).length;

  const totalSteps = recipe.steps.length;
  const doneCount = Object.values(doneSteps).filter(Boolean).length;
  const stepPct = totalSteps > 0 ? Math.round((doneCount / totalSteps) * 100) : 0;

  return (
    <div
      className="min-h-[884px] w-full max-w-[480px] mx-auto px-page-margin pb-gutter-xl flex flex-col gap-gutter-lg"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Sticky Contextual Header + Step Progress */}
      <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant pt-gutter-md pb-gutter-sm flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <a
            href="#index"
            onClick={(e) => {
              e.preventDefault();
              onNavigateIndex();
            }}
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            className="inline-flex items-center gap-gutter-xs text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span data-design-text-token="label-lg" className="font-label text-label-lg">
              All 10
            </span>
          </a>

          <span
            id="recipe-number-badge"
            data-design-text-token="mono-md"
            className="font-mono text-mono-md text-light-primary tabular-nums"
          >
            Recipe {activeId} / 10
          </span>
        </div>

        {/* Sticky Step Progress Bar */}
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex-1 h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
            <div
              id="step-progress-bar"
              className="h-full bg-light-primary rounded-full transition-colors duration-state-change"
              style={{ width: `${stepPct}%` }}
            />
          </div>
          <span
            id="step-progress-text"
            data-design-text-token="label-sm"
            className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0"
          >
            {doneCount} of {totalSteps} steps done
          </span>
        </div>
      </header>

      {/* Dish Hero & Editorial Note */}
      <main className="flex flex-col gap-gutter-xl">
        <section className="flex flex-col gap-gutter-md">
          <div className="overflow-hidden rounded-sm bg-light-surface-container-low">
            <img
              id="recipe-image"
              src={recipe.image}
              alt={recipe.title}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h1
              id="recipe-title"
              data-component-id="typography-headline"
              data-component-type="typography"
              data-component-variant="headline"
              data-design-text-token="headline-lg-mobile"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
            >
              {recipe.title}
            </h1>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                id="recipe-time"
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-light-on-surface bg-light-surface-container-low border border-light-outline-variant px-3 py-1 rounded-full tabular-nums"
              >
                {recipe.time}
              </span>
              <div
                id="servings-stepper"
                className="inline-flex items-center gap-gutter-xs bg-light-surface-container-low border border-light-outline-variant px-1.5 py-0.5 rounded-full"
              >
                <button
                  id="servings-dec"
                  type="button"
                  aria-label="Decrease servings"
                  disabled={currentServings <= 1}
                  onClick={() => setCurrentServings((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    remove
                  </span>
                </button>
                <span
                  id="recipe-servings"
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-light-on-surface tabular-nums px-1"
                >
                  {parsedServings.prefix}
                  {currentServings}
                </span>
                <button
                  id="servings-inc"
                  type="button"
                  aria-label="Increase servings"
                  disabled={currentServings >= 24}
                  onClick={() => setCurrentServings((s) => Math.min(24, s + 1))}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    add
                  </span>
                </button>
              </div>
              <span
                id="recipe-difficulty"
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-light-on-surface-variant bg-light-surface-container-low border border-light-outline-variant px-3 py-1 rounded-full"
              >
                {recipe.difficulty}
              </span>
            </div>

            <p
              id="recipe-intro"
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose"
            >
              {recipe.intro}
            </p>
          </div>
        </section>

        {/* Ingredients Checklist */}
        <section className="flex flex-col gap-gutter-md bg-light-surface-container-low p-gutter-md rounded-sm border border-light-outline-variant">
          <div className="flex items-baseline justify-between">
            <h2
              data-design-text-token="headline-md"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Ingredients
            </h2>
            <span
              id="ingredient-count"
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
            >
              {checkedCount} of {totalIng} checked
            </span>
          </div>

          <fieldset
            id="ingredients-list"
            data-component-id="checkbox-group"
            data-component-type="checkbox"
            data-component-variant="group"
            className="flex flex-col divide-y divide-light-outline-variant"
          >
            <legend className="sr-only">Ingredients</legend>
            {recipe.ingredients.map((raw, idx) => {
              const checked = !!checkedIngredients[idx];
              return (
                <label
                  key={idx}
                  className="flex items-center gap-gutter-md py-2.5 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    name={`ing-${idx}`}
                    checked={checked}
                    onChange={() =>
                      setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="ing-check w-5 h-5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary focus:ring-offset-0 bg-light-surface-container-lowest transition-colors duration-state-change"
                  />
                  <span
                    data-design-text-token="body-md"
                    className={
                      checked
                        ? 'ing-text font-body text-body-md line-through text-light-on-surface-variant'
                        : 'ing-text font-body text-body-md text-light-on-surface'
                    }
                  >
                    {scaleIngredient(raw, factor)}
                  </span>
                </label>
              );
            })}
          </fieldset>
        </section>

        {/* Detailed Step-by-Step Instructions */}
        <section className="flex flex-col gap-gutter-md">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Step-by-Step
          </h2>
          <ol id="steps-list" className="flex flex-col gap-gutter-md">
            {recipe.steps.map((step, idx) => {
              const stepNum = String(idx + 1).padStart(2, '0');
              const isDone = !!doneSteps[idx];
              return (
                <li
                  key={idx}
                  className={
                    isDone
                      ? 'step-card flex items-start gap-gutter-md p-gutter-md rounded-sm bg-light-surface-container border border-light-outline-variant transition-colors duration-state-change'
                      : 'step-card flex items-start gap-gutter-md p-gutter-md rounded-sm bg-light-surface-container-low border border-light-outline-variant transition-colors duration-state-change'
                  }
                >
                  <button
                    type="button"
                    aria-pressed={isDone}
                    aria-label={`Mark step ${stepNum} done`}
                    onClick={() => setDoneSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={
                      isDone
                        ? 'step-toggle mt-0.5 w-7 h-7 rounded-full border border-light-primary bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 transition-colors duration-state-change'
                        : 'step-toggle mt-0.5 w-7 h-7 rounded-full border border-light-primary text-light-primary flex items-center justify-center shrink-0 transition-colors duration-state-change'
                    }
                  >
                    {isDone ? (
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        check
                      </span>
                    ) : (
                      <span
                        data-design-text-token="mono-md"
                        className="step-num font-mono text-mono-md tabular-nums"
                      >
                        {stepNum}
                      </span>
                    )}
                  </button>
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-light-on-surface"
                    >
                      {step.verb}
                    </span>
                    <p
                      data-design-text-token="body-md"
                      className="step-body font-body text-body-md text-light-on-surface-variant text-pretty"
                    >
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Next Recipe Link */}
        <section className="border-t border-light-outline-variant pt-gutter-md flex items-center justify-between gap-gutter-md">
          <a
            href="#index"
            onClick={(e) => {
              e.preventDefault();
              onNavigateIndex();
            }}
            data-design-text-token="label-lg"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
          >
            Back to all 10
          </a>
          <a
            id="next-recipe-link"
            href={`#${nextNum}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRecipe(nextNum);
            }}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            <span id="next-recipe-label" data-design-text-token="label-lg">
              {nextLabel}
            </span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </section>
      </main>
    </div>
  );
}
