/** Lets the compiler accept components. The Astro check verifies their properties. */
declare module '*.astro' {
    const component: import('astro/runtime/server/index.js').AstroComponentFactory;
    export default component;
}
