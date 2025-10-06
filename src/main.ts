// Apify SDK - toolkit for building Apify Actors (Read more at https://docs.apify.com/sdk/js/).
import { Actor } from 'apify';

import { AresService } from './services/aresService.js';
import type { ActorInput } from './utils/types.js';

// The init() call configures the Actor for its environment. It's recommended to start every Actor with an init().
await Actor.init();

// Structure of input is defined in input_schema.json
const input = await Actor.getInput<ActorInput>();
if (!input) throw new Error('Input is missing!');
const { icoArr } = input;
console.log(`icoArr ${  icoArr}`);

await AresService.getCompanyBySzr(icoArr[0]);

// Gracefully exit the Actor process. It's recommended to quit all Actors with an exit().
await Actor.exit();
