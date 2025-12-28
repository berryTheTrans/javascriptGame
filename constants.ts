import { Challenge, TileType, Badge } from './types';

// Simple 10x10 map
// 0: Empty, 1: Wall, 2: Var Challenge, 3: Func Challenge, 4: Loop Challenge, 5: DOM Challenge, 9: Spawn
export const LEVEL_MAP: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 9, 0, 0, 1, 2, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 3, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 1, 4, 1],
  [1, 5, 0, 0, 0, 0, 1, 0, 0, 1],
  [1, 0, 1, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

export const TILE_MAPPING: Record<number, TileType> = {
  0: 'EMPTY',
  1: 'WALL',
  2: 'CHALLENGE_VAR',
  3: 'CHALLENGE_FUNC',
  4: 'CHALLENGE_LOOP',
  5: 'CHALLENGE_DOM',
  9: 'EMPTY', // Player spawn is technically empty ground
};

export const CHALLENGES: Record<string, Challenge> = {
  'CHALLENGE_VAR': {
    id: 'var-101',
    title: 'The Vault of Variables',
    type: 'VARIABLE',
    difficulty: 'Easy',
    description: 'To open the vault, you must declare a variable named `key` and assign it the string value "OPEN".',
    initialCode: '// Declare your variable here\n',
    hint: 'Use the `const` or `let` keyword followed by the variable name.',
    validationCode: `
      if (typeof key === 'undefined') throw new Error("Variable 'key' is not defined.");
      if (key !== "OPEN") throw new Error("The value of 'key' is incorrect. It needs to be 'OPEN'.");
      return "Vault Unlocked!";
    `
  },
  'CHALLENGE_FUNC': {
    id: 'func-101',
    title: 'The Function Factory',
    type: 'FUNCTION',
    difficulty: 'Medium',
    description: 'The factory machine is broken. Create a function named `multiply` that takes two numbers as arguments and returns their product.',
    initialCode: '// Create your function here\n',
    hint: 'A function looks like: function name(arg1, arg2) { return ... }',
    validationCode: `
      if (typeof multiply !== 'function') throw new Error("Function 'multiply' is not defined.");
      if (multiply(2, 3) !== 6) throw new Error("multiply(2, 3) did not return 6.");
      if (multiply(10, 10) !== 100) throw new Error("multiply(10, 10) did not return 100.");
      return "Factory Operational!";
    `
  },
  'CHALLENGE_LOOP': {
    id: 'loop-101',
    title: 'The Loop Loop',
    type: 'LOOP',
    difficulty: 'Medium',
    description: 'A bridge needs planks. Create an array named `planks`. Use a `for` loop to push the number 1 into the `planks` array 5 times.',
    initialCode: 'let planks = [];\n// Write your loop here\n',
    hint: 'Use a standard for loop: for (let i = 0; i < count; i++) { ... }',
    validationCode: `
      if (typeof planks === 'undefined' || !Array.isArray(planks)) throw new Error("Array 'planks' is missing.");
      if (planks.length !== 5) throw new Error("The array should have exactly 5 elements.");
      if (planks.some(p => p !== 1)) throw new Error("All elements in the array should be the number 1.");
      return "Bridge Built!";
    `
  },
  'CHALLENGE_DOM': {
    id: 'dom-101',
    title: 'The DOM Domain',
    type: 'DOM',
    difficulty: 'Hard',
    description: 'The door is locked by a virtual element. Imagine there is an object `door` with an `isOpen` property. Set `door.isOpen` to `true`.',
    initialCode: 'let door = { isOpen: false };\n// Unlock the door below\n',
    hint: 'Access the property using dot notation: object.property = value',
    validationCode: `
      if (!door.isOpen) throw new Error("The door is still closed (isOpen is false).");
      return "Door Opened!";
    `
  }
};

export const BADGES: Badge[] = [
  { id: 'var-master', name: 'Variable Vanguard', icon: 'Box', description: 'Mastered storage of data.' },
  { id: 'func-master', name: 'Function Fanatic', icon: 'Cog', description: 'Mastered reusable logic.' },
  { id: 'loop-master', name: 'Loop Legend', icon: 'Repeat', description: 'Mastered iteration.' },
  { id: 'dom-master', name: 'DOM Dominator', icon: 'Layout', description: 'Mastered object manipulation.' },
];
