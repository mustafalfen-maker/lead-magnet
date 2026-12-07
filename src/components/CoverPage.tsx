interface CoverPageProps {
  onNavigateIndex: () => void;
  onNavigateRecipe: (id: string) => void;
}

export function CoverPage({ onNavigateIndex, onNavigateRecipe }: CoverPageProps) {
  return (
    <div
      className="min-h-[884px] w-full max-w-[480px] mx-auto px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      {/* Masthead */}
      <header className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-[20px] text-light-primary"
            aria-hidden="true"
          >
            skillet
          </span>
          <span
            data-design-text-token="label-lg"
            className="font-label text-label-lg text-light-on-surface tracking-wide"
          >
            Weeknight Whisk
          </span>
        </div>
        <span
          data-design-text-token="label-sm"
          className="font-label text-label-sm text-light-on-surface-variant px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant"
        >
          10 Recipes · No Login
        </span>
      </header>

      {/* Editorial Cover Hero */}
      <main className="flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-sm">
          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            data-design-text-token="display-lg-mobile"
            className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
          >
            Cravings, cooked.
          </h1>
          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose"
          >
            Ten reliable weeknight dishes built for real kitchens, small phones, and that quiet
            &quot;I made that&quot; moment at the table.
          </p>
        </section>

        {/* Featured Cover Plate */}
        <figure className="flex flex-col gap-gutter-sm">
          <a
            href="#01"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRecipe('01');
            }}
            className="block overflow-hidden rounded-sm bg-light-surface-container-low"
          >
            <img
              src="/images/dish_01_rigatoni.jpg"
              alt="Creamy Tomato Rigatoni garnished with fresh basil and shaved parmesan"
              className="w-full aspect-[4/3] object-cover"
            />
          </a>
          <figcaption className="flex items-baseline justify-between gap-gutter-md pt-gutter-xs">
            <div className="flex items-baseline gap-gutter-sm">
              <span
                data-design-text-token="mono-md"
                className="font-mono text-mono-md text-light-primary tabular-nums"
              >
                01
              </span>
              <span
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-on-surface"
              >
                Creamy Tomato Rigatoni
              </span>
            </div>
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0"
            >
              25 min
            </span>
          </figcaption>
        </figure>

        {/* Quick-Jump 3-Dish Preview Strip */}
        <section
          aria-label="Inside this edition"
          className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md"
        >
          <div className="flex items-center justify-between">
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-light-on-surface-variant"
            >
              Inside this edition
            </span>
            <a
              href="#index"
              onClick={(e) => {
                e.preventDefault();
                onNavigateIndex();
              }}
              data-design-text-token="label-sm"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              See all 10
            </a>
          </div>
          <div className="grid grid-cols-3 gap-gutter-sm items-stretch">
            <a
              href="#04"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRecipe('04');
              }}
              className="flex flex-col gap-gutter-xs group"
            >
              <div className="overflow-hidden rounded-sm bg-light-surface-container-low">
                <img
                  src="/images/dish_04_bean_tacos.jpg"
                  alt="Crispy Black Bean Tacos"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-light-on-surface text-pretty group-hover:text-light-primary"
              >
                04 Bean Tacos
              </span>
            </a>
            <a
              href="#07"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRecipe('07');
              }}
              className="flex flex-col gap-gutter-xs group"
            >
              <div className="overflow-hidden rounded-sm bg-light-surface-container-low">
                <img
                  src="/images/dish_07_steak_potatoes.jpg"
                  alt="Garlic Butter Steak and Golden Potatoes"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-light-on-surface text-pretty group-hover:text-light-primary"
              >
                07 Garlic Steak
              </span>
            </a>
            <a
              href="#10"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRecipe('10');
              }}
              className="flex flex-col gap-gutter-xs group"
            >
              <div className="overflow-hidden rounded-sm bg-light-surface-container-low">
                <img
                  src="/images/dish_10_choc_cookies.jpg"
                  alt="Salted Chocolate Chunk Cookies"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-light-on-surface text-pretty group-hover:text-light-primary"
              >
                10 Cookies
              </span>
            </a>
          </div>
        </section>
      </main>

      {/* Primary Cookbook CTA */}
      <footer className="pt-gutter-sm flex flex-col gap-gutter-sm">
        <a
          href="#index"
          onClick={(e) => {
            e.preventDefault();
            onNavigateIndex();
          }}
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span data-design-text-token="label-lg">Open Cookbook</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </a>
        <p
          data-design-text-token="label-sm"
          className="font-label text-label-sm text-light-on-surface-variant text-center"
        >
          Open link access · Tap any dish to cook
        </p>
      </footer>
    </div>
  );
}
