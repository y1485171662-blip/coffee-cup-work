// Empty coffee cup text message (Node 22, standard library only).
// Prints exactly one line of at most 160 characters to stdout.
const line = "It's 3 PM. I've been empty since noon, holding your ring stain like a promise. Refill me, or I start telling the keyboard everything.";

if (line.includes("\n") || line.includes("\r") || line.length < 1 || line.length > 160) {
  throw new Error(`entry must be one line of 1 to 160 characters (got ${line.length})`);
}
console.log(line);
