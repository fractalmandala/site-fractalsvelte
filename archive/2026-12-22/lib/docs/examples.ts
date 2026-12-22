// The context a component page hands its examples through, so a machine demo's
// <Example> blocks can print the code that renders them.
import type { Component } from 'svelte';

export const EXAMPLES = Symbol('component examples');
export type CodeSample = { code: string; lang: string };
export type ExampleContext = { samples: CodeSample[]; next: number };

/** A code block handed to the renderer: the raw text and its language.
 * Highlighting happens inside @fractaldesign/pop-svelte's `<Code>` at render time. */
export type Code = { code: string; lang: string };

export type DemoLoader = () => Promise<{ default: Component }>;
