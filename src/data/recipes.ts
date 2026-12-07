export interface RecipeStep {
  verb: string;
  text: string;
}

export interface Recipe {
  id: string;
  title: string;
  time: string;
  shortTime: string;
  servings: string;
  difficulty: string;
  category: 'savory' | 'sweet';
  quick: boolean;
  image: string;
  alt: string;
  intro: string;
  ingredients: string[];
  steps: RecipeStep[];
}

export const RECIPES: Record<string, Recipe> = {
  '01': {
    id: '01',
    title: 'Creamy Tomato Rigatoni',
    time: '25 min',
    shortTime: '25m',
    servings: 'Serves 2',
    difficulty: 'Easy',
    category: 'savory',
    quick: true,
    image: '/images/dish_01_rigatoni.jpg',
    alt: 'Creamy Tomato Rigatoni garnished with fresh basil and shaved parmesan',
    intro:
      'Velvety tomato sauce emulsified with starchy pasta water, sweet garlic, and a splash of cream. Twenty-five minutes from dry pasta to a restaurant-worthy bowl.',
    ingredients: [
      '225g (8 oz) rigatoni pasta',
      '2 tbsp extra-virgin olive oil',
      '4 cloves garlic, thinly sliced',
      '1/4 tsp crushed red pepper flakes',
      '1 can (400g) crushed San Marzano tomatoes',
      '1/3 cup heavy cream',
      '1/3 cup freshly grated parmesan, plus basil leaves',
      '1/2 tsp kosher salt, plus 1 tbsp for pasta water',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Slice the garlic cloves thinly, grate the parmesan, and tear the basil leaves. Set a large pot of water with 1 tbsp kosher salt over high heat to bring to a boil.',
      },
      {
        verb: 'Boil',
        text: 'Once boiling, cook the rigatoni for 8 to 10 minutes (about 2 minutes less than package directions) until firm al dente. Scoop out 1/2 cup starchy pasta water, then drain.',
      },
      {
        verb: 'Sizzle',
        text: 'While the pasta boils, warm olive oil in a deep skillet over medium heat. Add the sliced garlic and red pepper flakes, stirring constantly for 60 to 90 seconds until fragrant and pale gold.',
      },
      {
        verb: 'Simmer',
        text: 'Pour in the crushed tomatoes and 1/2 tsp kosher salt. Adjust heat to medium-low and simmer briskly for 8 minutes, stirring occasionally, until thickened and glossy.',
      },
      {
        verb: 'Emulsify',
        text: 'Lower the heat to low and stir in the heavy cream until smooth. Add the drained rigatoni and 1/3 cup reserved pasta water, tossing vigorously for 2 minutes until the sauce clings to every ridge.',
      },
      {
        verb: 'Rest',
        text: 'Remove the skillet from the heat and fold in the parmesan and most of the torn basil. Let rest for 1 minute so the sauce thickens and settles around the pasta.',
      },
      {
        verb: 'Plate',
        text: 'Divide the rigatoni into two warm bowls, scatter with the remaining fresh basil leaves, and serve immediately.',
      },
    ],
  },
  '02': {
    id: '02',
    title: 'Lemon Butter Spaghetti',
    time: '15 min',
    shortTime: '15m',
    servings: 'Serves 2',
    difficulty: 'Easy',
    category: 'savory',
    quick: true,
    image: '/images/dish_02_spaghetti.jpg',
    alt: 'Lemon Butter Spaghetti',
    intro:
      'Bright, silky, and weeknight-fast. Cold butter whisked with lemon zest and pasta water turns into a glossy glaze.',
    ingredients: [
      '200g spaghetti',
      '3 tbsp unsalted butter, cubed',
      '1 large lemon, zested and juiced',
      '1/2 cup finely grated parmesan',
      '1/2 tsp freshly cracked black pepper',
      '2 tbsp chopped flat-leaf parsley',
      '1 tbsp kosher salt, for pasta water',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Zest and juice the lemon, cube the cold butter, chop the parsley, and finely grate the parmesan (setting aside 2 tbsp for plating). Bring a large pot of water with 1 tbsp kosher salt to a boil over high heat.',
      },
      {
        verb: 'Boil',
        text: 'Cook the spaghetti for 8 to 10 minutes until tender with a slight firm bite in the center (al dente). Scoop out 1/2 cup starchy pasta water, then drain the pasta well.',
      },
      {
        verb: 'Melt',
        text: 'Return the warm empty pot to the stove with the heat turned completely off. Add the cubed butter, lemon zest, and 1/4 cup reserved pasta water, swirling for 30 seconds until the butter is mostly melted.',
      },
      {
        verb: 'Emulsify',
        text: 'Add the hot spaghetti and the main portion of parmesan, tossing vigorously with tongs for 1 to 2 minutes until the butter and cheese form a smooth, glossy glaze (add splashes of extra pasta water if dry).',
      },
      {
        verb: 'Brighten',
        text: 'Pour in the fresh lemon juice, cracked black pepper, and chopped parsley, tossing for 15 seconds until fragrant and evenly coated.',
      },
      {
        verb: 'Plate',
        text: 'Twirl the spaghetti into two warm bowls, top with the reserved 2 tbsp parmesan, and serve immediately.',
      },
    ],
  },
  '03': {
    id: '03',
    title: 'Lemon Chicken Tray Bake',
    time: '35 min',
    shortTime: '35m',
    servings: 'Serves 3',
    difficulty: 'Easy',
    category: 'savory',
    quick: false,
    image: '/images/dish_03_lemon_chicken.jpg',
    alt: 'Lemon Chicken Tray Bake',
    intro:
      'One sheet pan, crisp golden chicken skin, and jammy roasted tomatoes with almost zero cleanup.',
    ingredients: [
      '4 bone-in, skin-on chicken thighs',
      '1 pint cherry tomatoes',
      '1 lemon, thinly sliced into rounds',
      '4 cloves garlic, smashed',
      '2 tbsp olive oil & 4 sprigs fresh thyme',
      '1 tsp kosher salt & 1/2 tsp black pepper',
    ],
    steps: [
      {
        verb: 'Preheat',
        text: 'Heat oven to 425°F (220°C) with a rack in the upper-middle third. Thinly slice the lemon into rounds and smash the garlic cloves with the flat of a knife.',
      },
      {
        verb: 'Prep',
        text: 'Pat the chicken thighs completely dry with paper towels so the skin crisps, then season both sides evenly with 1 tsp kosher salt and 1/2 tsp black pepper.',
      },
      {
        verb: 'Arrange',
        text: 'On a rimmed baking sheet, toss cherry tomatoes, lemon slices, smashed garlic, and thyme sprigs with olive oil. Nestle chicken thighs skin-side up on top, spaced apart so steam can escape.',
      },
      {
        verb: 'Roast',
        text: 'Roast for 25 to 28 minutes until the chicken skin is deep golden and crisp, the tomatoes burst into jammy juices, and an instant-read thermometer in the thickest part reads 165°F–175°F with clear juices.',
      },
      {
        verb: 'Rest',
        text: 'Transfer the baking sheet to a trivet and let the chicken rest for 5 minutes so the juices settle into the meat.',
      },
      {
        verb: 'Plate',
        text: 'Transfer the thighs and roasted tomatoes onto warm plates, spoon the lemon-thyme pan juices over top, and serve hot.',
      },
    ],
  },
  '04': {
    id: '04',
    title: 'Crispy Black Bean Tacos',
    time: '20 min',
    shortTime: '20m',
    servings: 'Serves 2',
    difficulty: 'Easy',
    category: 'savory',
    quick: true,
    image: '/images/dish_04_bean_tacos.jpg',
    alt: 'Crispy Black Bean Tacos',
    intro:
      'Smashed cumin-spiced black beans fried in corn tortillas until the edges shatter with crunch.',
    ingredients: [
      '1 can (400g) black beans, drained',
      '6 small corn tortillas',
      '1/2 cup shredded Monterey Jack or queso fresco',
      '1 tsp ground cumin & 1/2 tsp smoked paprika',
      '1 avocado, sliced, plus pickled red onions & cilantro',
      '1 tbsp neutral oil, for pan-frying',
      '1/4 tsp kosher salt',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Rinse the drained black beans well, slice the avocado, and roughly chop a handful of fresh cilantro; set out the shredded cheese and pickled red onions.',
      },
      {
        verb: 'Mash',
        text: 'Warm the beans in a small skillet over medium-low heat with cumin, smoked paprika, 1/4 tsp kosher salt, and 2 tbsp water for 3 to 4 minutes, mashing half the beans with a fork until thick and creamy.',
      },
      {
        verb: 'Warm',
        text: 'Warm the corn tortillas in a dry skillet over medium heat for 15 to 20 seconds per side (or wrapped in a damp paper towel in the microwave for 30 seconds) until soft and pliable so they fold without cracking.',
      },
      {
        verb: 'Fill',
        text: 'Spoon about 2 tbsp of the warm black bean mixture and a generous pinch of cheese onto one half of each warm tortilla, then fold over firmly into a half-moon.',
      },
      {
        verb: 'Crisp',
        text: 'Heat 1 tbsp neutral oil in a wide skillet over medium heat until shimmering. Fry the tacos in a single layer for 2 to 3 minutes per side, pressing lightly with a spatula until golden brown and crisp.',
      },
      {
        verb: 'Rest',
        text: 'Transfer the crisp tacos to a paper-towel-lined plate for 1 minute to drain excess oil and let the melted cheese set slightly.',
      },
      {
        verb: 'Plate',
        text: 'Gently open each taco and tuck in sliced avocado, pickled red onions, and fresh cilantro; arrange on two plates and serve hot.',
      },
    ],
  },
  '05': {
    id: '05',
    title: 'Berry Cheesecake Yogurt Cups',
    time: '10 min',
    shortTime: '10m',
    servings: 'Serves 2',
    difficulty: 'No-Cook',
    category: 'sweet',
    quick: true,
    image: '/images/dish_05_berry_cups.jpg',
    alt: 'Berry Cheesecake Yogurt Cups',
    intro:
      'Whipped cream cheese and Greek yogurt layered with jammy berries and buttery graham crumble.',
    ingredients: [
      '1 cup thick Greek yogurt',
      '60g softened cream cheese',
      '2 tbsp honey or maple syrup',
      '1 cup mixed blackberries and raspberries',
      '1/3 cup crushed graham crackers',
      '1/2 tsp pure vanilla extract',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Crush the graham crackers inside a sealed bag with a glass or rolling pin until sandy with a few coarse crumbs; make sure the cream cheese is softened at room temperature.',
      },
      {
        verb: 'Whip',
        text: 'In a medium bowl, beat the softened cream cheese, Greek yogurt, honey, and 1/2 tsp vanilla extract with a hand mixer or vigorous whisking for 1 to 2 minutes until completely smooth, lump-free, and airy.',
      },
      {
        verb: 'Macerate',
        text: 'In a small bowl, lightly crush half the berries with a fork, stir in the remaining whole berries, and let rest for 3 minutes so their sweet juices release.',
      },
      {
        verb: 'Layer',
        text: 'Spoon half the graham cracker crumble into two glasses, then alternate spoonfuls of the whipped yogurt mixture and the macerated berries.',
      },
      {
        verb: 'Plate',
        text: 'Top each cup with the remaining graham cracker crumble and a whole berry, and serve chilled immediately.',
      },
    ],
  },
  '06': {
    id: '06',
    title: 'Crispy Chicken Ranch Wraps',
    time: '20 min',
    shortTime: '20m',
    servings: 'Serves 2',
    difficulty: 'Easy',
    category: 'savory',
    quick: true,
    image: '/images/dish_06_ranch_wraps.jpg',
    alt: 'Crispy Chicken Ranch Wraps',
    intro:
      'Crunchy pan-seared chicken tenders, crisp romaine, and cool herbed ranch tucked into a warm tortilla.',
    ingredients: [
      '250g chicken tenders',
      '1/2 cup panko breadcrumbs',
      '2 large flour tortillas',
      '1 cup shredded romaine lettuce & halved cherry tomatoes',
      '3 tbsp buttermilk ranch dressing',
      '2 tbsp neutral oil, for pan-frying',
      '1/2 tsp kosher salt & 1/4 tsp black pepper',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Shred the romaine lettuce, halve the cherry tomatoes, and pat the chicken tenders dry with paper towels. Pour the panko breadcrumbs onto a shallow plate.',
      },
      {
        verb: 'Coat',
        text: 'Season the tenders on all sides with 1/2 tsp kosher salt and 1/4 tsp black pepper, brush lightly with 1 tbsp ranch dressing (saving 2 tbsp for assembling), and press firmly into the panko so the crumbs stick evenly.',
      },
      {
        verb: 'Crisp',
        text: 'Heat 2 tbsp neutral oil in a skillet over medium heat until shimmering. Pan-fry the breaded tenders for 3 to 4 minutes per side until deep golden, crisp, and cooked through (165°F inside with no pink remaining).',
      },
      {
        verb: 'Rest',
        text: 'Transfer the crispy chicken to a paper-towel-lined plate to drain and rest for 2 minutes, then slice into bite-sized strips.',
      },
      {
        verb: 'Wrap',
        text: 'Warm the flour tortillas in a dry skillet over medium heat for 15 seconds per side (or microwave 15 seconds between damp paper towels) until pliable. Layer romaine, tomatoes, sliced chicken, and the remaining 2 tbsp ranch down the center, fold in the sides, and roll tightly.',
      },
      {
        verb: 'Plate',
        text: 'Slice each wrap diagonally in half, arrange cut-side up on two plates, and serve right away.',
      },
    ],
  },
  '07': {
    id: '07',
    title: 'Garlic Butter Steak & Golden Potatoes',
    time: '40-45 min',
    shortTime: '40-45m',
    servings: 'Serves 2',
    difficulty: 'Medium',
    category: 'savory',
    quick: false,
    image: '/images/dish_07_steak_potatoes.jpg',
    alt: 'Garlic Butter Steak and Golden Potatoes',
    intro:
      'Basted ribeye with crisp rosemary potatoes—steakhouse energy on a Tuesday night.',
    ingredients: [
      '1 thick-cut ribeye or strip steak (350g)',
      '400g baby gold potatoes, halved',
      '3 tbsp unsalted butter',
      '4 cloves garlic & 2 sprigs rosemary',
      '1 tsp flaky sea salt & 1/2 tsp black pepper',
      '1 tbsp olive oil, for roasting',
      '1 tbsp neutral oil, for searing',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Heat oven to 425°F (220°C). Take the steak out to temper for 15 minutes, pat completely dry with paper towels, and season both sides with half the salt and pepper; lightly smash the garlic cloves.',
      },
      {
        verb: 'Roast',
        text: 'Toss halved potatoes on a baking sheet with 1 tbsp olive oil, 1 sprig rosemary, and the remaining salt and pepper. Arrange cut-side down and roast for 25 to 30 minutes until fork-tender inside and crisp golden underneath.',
      },
      {
        verb: 'Heat',
        text: 'When the potatoes have about 10 minutes left, set a cast-iron skillet over medium-high to high heat for 2 to 3 minutes until hot, then swirl in 1 tbsp neutral oil until shimmering and just starting to smoke.',
      },
      {
        verb: 'Sear',
        text: 'Lay the steak in the hot pan away from you and sear undisturbed for 3 minutes until a deep mahogany crust forms, then flip with tongs.',
      },
      {
        verb: 'Baste',
        text: 'Lower the heat to medium, then add the butter, smashed garlic, and remaining rosemary sprig. Tilt the pan slightly and continuously spoon foaming garlic butter over the steak for 2 to 3 minutes until an instant-read thermometer reads 130°F–135°F for medium-rare.',
      },
      {
        verb: 'Rest',
        text: 'Transfer the steak to a cutting board, tent loosely with foil, and let rest for 5 to 7 minutes so the juices settle.',
      },
      {
        verb: 'Plate',
        text: 'Slice the steak against the grain, arrange on warm plates alongside the crisp golden potatoes, spoon the garlic-rosemary pan butter over top, and serve.',
      },
    ],
  },
  '08': {
    id: '08',
    title: 'Cooked Salmon Sushi Bowls',
    time: '25 min',
    shortTime: '25m',
    servings: 'Serves 2',
    difficulty: 'Easy',
    category: 'savory',
    quick: true,
    image: '/images/dish_08_salmon_sushi_bowl.jpg',
    alt: 'Cooked Salmon Sushi Bowls',
    intro:
      'Flaky tamari-glazed baked salmon over warm sushi rice with crisp cucumber and creamy avocado.',
    ingredients: [
      '2 salmon fillets',
      '2 tbsp soy sauce or tamari & 1 tbsp honey',
      '2 cups cooked short-grain rice',
      '1/2 cucumber, thinly sliced & 1/2 avocado',
      '1 tbsp toasted sesame seeds & 2 tbsp spicy mayo',
      '1 tbsp rice vinegar',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Preheat oven to 400°F (200°C) and line a small baking sheet with parchment (or preheat an air fryer to 390°F / 200°C). Pat salmon fillets dry, stir soy sauce and honey together, and thinly slice the cucumber and avocado.',
      },
      {
        verb: 'Bake',
        text: 'Place salmon skin-side down and brush generously with the soy-honey glaze. Bake for 10 to 12 minutes in the oven (or 7 to 9 minutes in an air fryer) until the glaze bubbles and the salmon turns opaque pink and flakes easily with a fork; rest 2 minutes.',
      },
      {
        verb: 'Season',
        text: 'Warm the cooked short-grain rice if needed, then gently fold in 1 tbsp rice vinegar until the grains are glossy and lightly seasoned.',
      },
      {
        verb: 'Assemble',
        text: 'Divide the warm rice between two bowls and arrange the glazed salmon fillets, sliced cucumber, and fanned avocado on top.',
      },
      {
        verb: 'Plate',
        text: 'Drizzle each bowl with spicy mayo, scatter with toasted sesame seeds, and serve right away.',
      },
    ],
  },
  '09': {
    id: '09',
    title: 'Strawberry Banana Cloud',
    time: '10 min',
    shortTime: '10m',
    servings: 'Serves 2',
    difficulty: 'No-Cook',
    category: 'sweet',
    quick: true,
    image: '/images/dish_09_strawberry_cloud.jpg',
    alt: 'Strawberry Banana Cloud',
    intro:
      'Light-as-air whipped cream folded with sweet ripe strawberries and chilled banana slices.',
    ingredients: [
      '1/2 cup cold heavy whipping cream',
      '1 tbsp powdered sugar',
      '1 cup fresh strawberries, sliced',
      '1 ripe banana, sliced into coins',
      '1/2 tsp pure vanilla extract',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Chill a medium mixing bowl in the freezer for 2 minutes if warm. Hull and slice the strawberries (reserving a few slices for topping) and slice the banana into coins.',
      },
      {
        verb: 'Whip',
        text: 'Add the cold heavy cream, powdered sugar, and vanilla extract to the chilled bowl. Whisk vigorously (or beat with a hand mixer on medium-high) for 2 to 3 minutes until soft, billowy peaks form that droop gently when lifted.',
      },
      {
        verb: 'Fold',
        text: 'Using a rubber spatula, gently fold half the sliced strawberries into the cream by cutting down the center and sweeping around the bowl 4 to 5 times so pink ribbons swirl through without deflating the air.',
      },
      {
        verb: 'Layer',
        text: 'Spoon half the strawberry cream into two glasses or small bowls, layer in most of the banana coins, and top with the remaining cream.',
      },
      {
        verb: 'Plate',
        text: 'Crown with the remaining banana coins and reserved strawberry slices, and serve chilled immediately.',
      },
    ],
  },
  '10': {
    id: '10',
    title: 'Salted Chocolate Chunk Cookies',
    time: '30 min',
    shortTime: '30m',
    servings: 'Makes 6',
    difficulty: 'Easy',
    category: 'sweet',
    quick: false,
    image: '/images/dish_10_choc_cookies.jpg',
    alt: 'Salted Chocolate Chunk Cookies',
    intro:
      'Brown-butter edges, gooey dark chocolate puddles, and a crisp sprinkle of flaky sea salt.',
    ingredients: [
      '1/2 cup (115g) unsalted butter, melted',
      '1/2 cup packed dark brown sugar & 1/3 cup white sugar',
      '1 large egg & 1 tsp vanilla extract',
      '1 1/4 cups all-purpose flour & 1/2 tsp baking soda',
      '150g dark chocolate, chopped into chunks',
      '1/2 tsp fine sea salt, plus flaky sea salt for topping',
    ],
    steps: [
      {
        verb: 'Prep',
        text: 'Preheat oven to 350°F (175°C) and line a baking sheet with parchment paper. Chop the dark chocolate into rough chunks and let the melted butter cool for 3 to 4 minutes until warm, not hot, so it won’t scramble the egg.',
      },
      {
        verb: 'Whisk',
        text: 'Whisk the warm melted butter with the brown and white sugars for 1 minute until glossy, then beat in the egg and vanilla extract for 30 seconds until smooth and slightly thickened.',
      },
      {
        verb: 'Fold',
        text: 'Stir in the flour, baking soda, and 1/2 tsp fine sea salt with a spatula just until no dry flour streaks remain (avoid overmixing), then gently fold in the dark chocolate chunks.',
      },
      {
        verb: 'Scoop',
        text: 'Scoop 6 large mounds of dough (about 3 tbsp each) onto the parchment-lined sheet, spacing them at least 2 inches apart so they can spread evenly.',
      },
      {
        verb: 'Bake',
        text: 'Bake on the center rack for 11 to 13 minutes until the edges are set and golden brown while the centers still look slightly soft and underbaked.',
      },
      {
        verb: 'Cool',
        text: 'Immediately sprinkle each warm cookie with a pinch of flaky sea salt, then let them rest undisturbed on the hot baking sheet for 5 minutes so the centers set.',
      },
      {
        verb: 'Plate',
        text: 'Transfer the cookies with a spatula to a serving plate or cooling rack and enjoy warm with gooey chocolate puddles.',
      },
    ],
  },
};

export const RECIPE_LIST: Recipe[] = Object.keys(RECIPES)
  .sort()
  .map((id) => RECIPES[id]);
