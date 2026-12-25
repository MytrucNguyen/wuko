"use client";

import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

// Holds its child at a fixed width-to-height ratio, e.g. ratio={16 / 9}.
// The child should fill it (size-full object-cover for an image).
export const AspectRatio = AspectRatioPrimitive.Root;
