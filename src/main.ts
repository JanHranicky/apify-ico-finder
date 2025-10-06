// Apify SDK - toolkit for building Apify Actors (Read more at https://docs.apify.com/sdk/js/).
import { Actor } from 'apify';

// The init() call configures the Actor for its environment. It's recommended to start every Actor with an init().
await Actor.init();

interface Input {
    icoArr: string[];
}
// Structure of input is defined in input_schema.json
const input = await Actor.getInput<Input>();
if (!input) throw new Error('Input is missing!');
const { icoArr } = input;
console.log(`icoArr${  icoArr}`);

// Gracefully exit the Actor process. It's recommended to quit all Actors with an exit().
await Actor.exit();
