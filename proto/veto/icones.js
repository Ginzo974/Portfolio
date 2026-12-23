// Les pictogrammes d’état et l’étiquette, partagés par le prototype et sa documentation.
const ICON = { wait: '<path d="M5 3.5h2.4v9H5zM8.6 3.5H11v9H8.6z"/>', done: '<path d="M2.6 8.4 4.3 6.7l2.4 2.4 5-5L13.4 5.8l-6.7 6.7z"/>', work: '<path d="M8 2a6 6 0 1 1-6 6h2.2A3.8 3.8 0 1 0 8 4.2z"/>', next: '<path fill-rule="evenodd" d="M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/>', back: '<path d="m3.5 5.2 1.7-1.7L8 6.3l2.8-2.8 1.7 1.7L9.7 8l2.8 2.8-1.7 1.7L8 9.7l-2.8 2.8-1.7-1.7L6.3 8z"/>', film: '<path d="M4.5 2.8v10.4L13 8z"/>' };
export const ic = k => `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true">${ICON[k]}</svg>`;
export const tag = (k, t) => `<span class="tag ${k}">${ic(k)}${t}</span>`;
