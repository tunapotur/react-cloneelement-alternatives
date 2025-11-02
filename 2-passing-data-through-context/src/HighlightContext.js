import { createContext } from "react";

export const HighlightContext = createContext(false);

/**
 * Note
Starting in React 19, you can render <SomeContext> as a provider.

In older versions of React, use <SomeContext.Provider>.
 */
