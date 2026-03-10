import lesson01 from '../../lessons/01-variables-and-types.js?raw';
import lesson02 from '../../lessons/02-functions.js?raw';
import lesson03 from '../../lessons/03-arrays-and-objects.js?raw';
import lesson04 from '../../lessons/04-destructuring-and-spread.js?raw';
import lesson05Helper from '../../lessons/05-helper-module.mjs?raw';
import lesson05 from '../../lessons/05-modules-import-export.mjs?raw';
import lesson06 from '../../lessons/06-promises-and-async-await.js?raw';
import lesson07 from '../../lessons/07-array-methods-for-vue.js?raw';

export const lessons = [
  {
    id: '01',
    slug: 'variables-and-types',
    title: 'Variables & Types',
    description: 'let vs const, primitive types, template literals, and type coercion.',
    code: lesson01,
  },
  {
    id: '02',
    slug: 'functions',
    title: 'Functions',
    description: 'Function declarations, arrow functions, default parameters, this context, and callbacks.',
    code: lesson02,
  },
  {
    id: '03',
    slug: 'arrays-and-objects',
    title: 'Arrays & Objects',
    description: 'Object literals, arrays, iteration, and immutability patterns with spread.',
    code: lesson03,
  },
  {
    id: '04',
    slug: 'destructuring-and-spread',
    title: 'Destructuring & Spread',
    description: 'Object/array destructuring, spread operator, rest parameters, and function params.',
    code: lesson04,
  },
  {
    id: '05a',
    slug: 'helper-module',
    title: 'Modules — Helper Module',
    description: 'Named exports, default exports, and creating reusable modules.',
    code: lesson05Helper,
  },
  {
    id: '05b',
    slug: 'modules-import-export',
    title: 'Modules — Import & Export',
    description: 'Named imports, default imports, renaming, and namespace imports.',
    code: lesson05,
  },
  {
    id: '06',
    slug: 'promises-and-async-await',
    title: 'Promises & Async/Await',
    description: 'Promises, .then()/.catch(), async/await, Promise.all, and real-world fetch patterns.',
    code: lesson06,
  },
  {
    id: '07',
    slug: 'array-methods-for-vue',
    title: 'Array Methods for Vue',
    description: '.map(), .filter(), .find(), .reduce(), .sort(), and chaining patterns.',
    code: lesson07,
  },
];

export const findLessonBySlug = (slug) => lessons.find((l) => l.slug === slug);
