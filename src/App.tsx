/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CoverPage } from './components/CoverPage';
import { RecipeDetailPage } from './components/RecipeDetailPage';
import { RecipeIndexPage } from './components/RecipeIndexPage';
import { RECIPES } from './data/recipes';

type RouteState =
  | { page: 'cover' }
  | { page: 'index' }
  | { page: 'recipe'; recipeId: string };

function parseRouteFromLocation(): RouteState {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash === 'index' || hash === 'recipes') {
    return { page: 'index' };
  }
  if (hash && RECIPES[hash]) {
    return { page: 'recipe', recipeId: hash };
  }
  if (hash.startsWith('recipe/')) {
    const id = hash.slice('recipe/'.length);
    if (RECIPES[id]) {
      return { page: 'recipe', recipeId: id };
    }
  }
  return { page: 'cover' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromLocation());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'cover') {
      document.title = 'Weeknight Whisk — Cravings, cooked.';
    } else if (route.page === 'index') {
      document.title = 'The Weeknight 10 — Weeknight Whisk';
    } else {
      const recipe = RECIPES[route.recipeId];
      document.title = recipe
        ? `${recipe.title} — Weeknight Whisk`
        : 'Weeknight Whisk — Cravings, cooked.';
    }
  }, [route]);

  const navigateCover = () => {
    if (window.location.hash !== '' && window.location.hash !== '#cover') {
      window.location.hash = 'cover';
    } else {
      setRoute({ page: 'cover' });
    }
    window.scrollTo({ top: 0 });
  };

  const navigateIndex = () => {
    if (window.location.hash !== '#index') {
      window.location.hash = 'index';
    } else {
      setRoute({ page: 'index' });
    }
    window.scrollTo({ top: 0 });
  };

  const navigateRecipe = (id: string) => {
    if (window.location.hash !== `#${id}`) {
      window.location.hash = id;
    } else {
      setRoute({ page: 'recipe', recipeId: id });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (route.page === 'index') {
    return (
      <RecipeIndexPage
        onNavigateCover={navigateCover}
        onNavigateRecipe={navigateRecipe}
      />
    );
  }

  if (route.page === 'recipe') {
    return (
      <RecipeDetailPage
        recipeId={route.recipeId}
        onNavigateIndex={navigateIndex}
        onNavigateRecipe={navigateRecipe}
      />
    );
  }

  return (
    <CoverPage
      onNavigateIndex={navigateIndex}
      onNavigateRecipe={navigateRecipe}
    />
  );
}
