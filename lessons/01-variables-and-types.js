// ============================================
// Lesson 01: Variables & Types
// ============================================
// Run: node lessons/01-variables-and-types.js
// ============================================

// --- let vs const ---
// `let` allows reassignment, `const` does not.

let currentUser = 'Alice';
console.log('currentUser:', currentUser);

currentUser = 'Bob'; // ✅ Allowed — let can be reassigned
console.log('currentUser after reassignment:', currentUser);

const MAX_ITEMS = 100;
console.log('MAX_ITEMS:', MAX_ITEMS);

// MAX_ITEMS = 200; // ❌ TypeError: Assignment to constant variable

// ⚠️ `const` prevents reassignment, NOT mutation
const settings = { theme: 'dark' };
settings.theme = 'light'; // ✅ This works — the object itself is not reassigned
console.log('settings:', settings);

// --- Primitive Types ---
const name = 'Vue'; // string
const version = 3; // number
const isStable = true; // boolean
const nothing = null; // null (intentional absence)
let notDefined; // undefined (not yet assigned)

console.log('\n--- Primitive Types ---');
console.log('string:', name, '→', typeof name);
console.log('number:', version, '→', typeof version);
console.log('boolean:', isStable, '→', typeof isStable);
console.log('null:', nothing, '→', typeof nothing); // ⚠️ "object" — JS quirk!
console.log('undefined:', notDefined, '→', typeof notDefined);

// --- Template Literals ---
// Use backticks (`) for string interpolation and multi-line strings.
const framework = 'Vue';
const majorVersion = 3;

const greeting = `Welcome to ${framework} ${majorVersion}!`;
console.log('\n--- Template Literals ---');
console.log(greeting);

const multiLine = `
  This is a multi-line string.
  No need for string concatenation.
  Current framework: ${framework}
`;
console.log(multiLine);

// --- Type Coercion Gotchas ---
console.log('--- Type Coercion ---');
console.log("'5' + 3  =", '5' + 3);   // "53" — string concatenation
console.log("'5' - 3  =", '5' - 3);   // 2   — numeric subtraction
console.log("'5' == 5 =", '5' == 5);  // true  — loose equality (coerces)
console.log("'5' === 5 =", '5' === 5); // false — strict equality (no coercion)
console.log('→ Always use === in your code!');
