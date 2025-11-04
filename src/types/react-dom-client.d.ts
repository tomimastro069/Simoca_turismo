declare module 'react-dom/client' {
  import * as React from 'react';

  export function createRoot(
    container: Element | DocumentFragment
  ): {
    render(element: React.ReactNode): void;
  };
}
