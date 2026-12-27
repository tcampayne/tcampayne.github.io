// Also update after programmatic presets and plot drags, which don't fire input.
export function paintRange(input: HTMLInputElement) {
  const min = Number(input.min);
  const fraction = (input.valueAsNumber - min) / (Number(input.max) - min);
  input.style.setProperty('--progress', `${fraction * 100}%`);
}
