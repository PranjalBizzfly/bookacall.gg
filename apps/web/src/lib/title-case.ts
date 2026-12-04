/** Capitalises each word. Words with their own spelling (iPhone, API, addresses, URLs) are left alone. */
export const toTitleCase = (text: string) =>
  text.split(" ").map((word) => {
    if (/[@/]|\.\w|\p{Lu}/u.test(word)) return word;
    return word.replace(/\p{L}/u, (c, at: number) => (/\d/.test(word.slice(0, at)) ? c : c.toUpperCase()));
  }).join(" ");
