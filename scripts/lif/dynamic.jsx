import React, { lazy, Suspense } from "react";

// The desktop uses next/dynamic with both module and named export loaders.
export default function dynamic(load) {
  const Component = lazy(async () => {
    const module = await load();

    return { default: module.default ?? module };
  });

  return function Dynamic(props) {
    return (
      <Suspense fallback={null}>
        <Component {...props} />
      </Suspense>
    );
  };
}
