export const clean = (text: string) => text.replace(/\0/g, "").slice(0, 10000);
