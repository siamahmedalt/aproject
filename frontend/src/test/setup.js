import "@testing-library/jest-dom/vitest";

// jsdom does not implement these browser APIs
if (!window.matchMedia) {
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
}
HTMLCanvasElement.prototype.getContext = () => null;
Element.prototype.scrollIntoView = function () {};

import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});
