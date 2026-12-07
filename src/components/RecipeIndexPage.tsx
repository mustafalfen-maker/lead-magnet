import { useState } from 'react';
import { RECIPE_LIST } from '../data/recipes';

type FilterKey = 'all' | 'savory' | 'sweet' | 'quick';

interface RecipeIndexPageProps {
  onNavigateCover: () => void;
  onNavigateRecipe: (id: string) => void;
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All 10' },
  { key: 'savory', label: 'Savory' },
  { key: 'sweet', label: 'Sweet' },
  { key: 'quick', label: 'Under 25m' },
];

export function RecipeIndexPage({
  onNavigateCover,
  onNavigateRecipe,
}: RecipeIndexPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleRecipes = RECIPE_LIST.filter((recipe) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'savory') return recipe.category === 'savory';
    if (activeFilter === 'sweet') return recipe.category === 'sweet';
    if (activeFilter === 'quick') return recipe.quick;
    return true;
  });

  return (
    <div
      className="min-h-[884px] w-full max-w-[480px] mx-auto px-page-margin py-gutter-lg flex flex-col gap-gutter-lg"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
        <a
          href="#cover"
          onClick={(e) => {
            e.preventDefault();
            onNavigateCover();
          }}
          className="inline-flex items-center gap-gutter-xs text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg">
            Cover
          </span>
        </a>
        <span
          data-design-text-token="label-sm"
          className="font-label text-label-sm text-light-on-surface-variant"
        >
          Weeknight Whisk
        </span>
      </header>

      {/* Index Title & Filter Chips */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1
            data-component-id="typography-headline"
            data-component-type="typography"
            data-component-variant="headline"
            data-design-text-token="headline-lg-mobile"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            The Weeknight 10
          </h1>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            Pick a craving for tonight. Every recipe opens straight to ingredients and steps.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter recipes">
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                data-filter={f.key}
                data-component-id={active ? 'chip-filter-selected' : 'chip-action'}
                data-component-type="chip"
                data-component-variant="filter"
                aria-pressed={active}
                onClick={() => setActiveFilter(f.key)}
                className={
                  active
                    ? 'filter-chip inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change ease-state-change'
                    : 'filter-chip inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high'
                }
              >
                <span data-design-text-token="label-sm">{f.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Pantry List of 10 Recipes */}
      <main>
        <nav aria-label="10 Weeknight Recipes">
          <ul
            id="recipe-list"
            data-component-id="list-interactive"
            data-component-type="list"
            data-component-variant="interactive"
            className="divide-y divide-light-outline-variant border-y border-light-outline-variant"
          >
            {visibleRecipes.map((recipe) => (
              <li
                key={recipe.id}
                className="recipe-row"
                data-category={recipe.category}
                data-quick={recipe.quick ? 'true' : 'false'}
              >
                <a
                  href={`#${recipe.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRecipe(recipe.id);
                  }}
                  className="flex items-center justify-between gap-gutter-md py-3.5 hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span
                      data-design-text-token="mono-md"
                      className="font-mono text-mono-md text-light-primary tabular-nums shrink-0"
                    >
                      {recipe.id}
                    </span>
                    <img
                      src={recipe.image}
                      alt={recipe.alt}
                      className="w-11 h-11 rounded-full object-cover shrink-0 bg-light-surface-container"
                    />
                    <span
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-light-on-surface text-pretty"
                    >
                      {recipe.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-xs shrink-0">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm text-light-on-surface-variant tabular-nums"
                    >
                      {recipe.shortTime}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      {/* Editorial Footer */}
      <footer className="pt-gutter-sm text-center">
        <p
          data-design-text-token="label-sm"
          className="font-label text-label-sm text-light-on-surface-variant"
        >
          Weeknight Whisk · Cravings, cooked.
        </p>
      </footer>
    </div>
  );
}
