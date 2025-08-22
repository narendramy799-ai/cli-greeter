// greeter.js
const name = process.argv[2] ?? "friend";      // 1st input
const times = Number(process.argv[3] ?? 1);     // 2nd input

for (let i = 0; i < times; i++) {
  console.log(`Hello, ${name}! (#${i + 1})`);
}
