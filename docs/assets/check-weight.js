// Both versions of checkWeight from packages/astro/src/assets/fonts/core/filter-preloads.ts
// (Astro, MIT licence in astro-LICENSE.txt), before and after withastro/astro#18660. Reduced: no types, names of its own.
export function checkWeightBefore(input, target) {
  // If the input looks like "100 900", we check it as is
  const trimmedInput = input.trim();
  if (trimmedInput.includes(' ')) {
    return trimmedInput === target;
  }
  // If the target looks like "100 900", we check if the input is between the values
  if (target.includes(' ')) {
    const [a, b] = target.split(' ');
    const parsedInput = Number.parseInt(input);
    return parsedInput >= Number.parseInt(a) && parsedInput <= Number.parseInt(b);
  }
  return input === target;
}

export function checkWeightAfter(input, target) {
  const trimmedInput = input.trim();
  const trimmedTarget = target.trim();
  if (trimmedInput === trimmedTarget) {
    return true;
  }
  // A weight like "400" or a range like "400 700" matches a file whose range contains it, e.g. "100 900"
  const [inputMin, inputMax] = parseWeightRange(trimmedInput);
  const [targetMin, targetMax] = parseWeightRange(trimmedTarget);
  return inputMin >= targetMin && inputMax <= targetMax;
}

export function parseWeightRange(weight) {
  const [min, max = min] = weight.split(/\s+/).map((value) => Number.parseFloat(value));
  return [min, max];
}
