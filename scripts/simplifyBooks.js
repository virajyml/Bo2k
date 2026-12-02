import fs from 'fs';
import path from 'path';

// Load existing data
import { MONEY_BOOKS } from '../src/data/moneyBooks.js';
import { CLASSICS_BOOKS } from '../src/data/classicsBooks.js';

console.log('Loaded MONEY_BOOKS:', MONEY_BOOKS.length);
console.log('Loaded CLASSICS_BOOKS:', CLASSICS_BOOKS.length);
