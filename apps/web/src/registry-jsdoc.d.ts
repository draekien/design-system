// biome-ignore lint/correctness/noUnresolvedImports: the registry-jsdoc Vite plugin serves this virtual module
declare module "virtual:registry-jsdoc" {
  const notes: Readonly<
    Record<string, { description: string; props: Readonly<Record<string, string>> }>
  >
  export default notes
}
