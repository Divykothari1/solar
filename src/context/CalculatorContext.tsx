"use client";

import React, { createContext, useContext, useState } from "react";
import { CalculatorInput, CalculatorResult } from "@/types/solar";

interface LockedEstimate {
  input: CalculatorInput;
  result: CalculatorResult;
}

interface CalculatorContextType {
  lockedEstimate: LockedEstimate | null;
  lockEstimate: (input: CalculatorInput, result: CalculatorResult) => void;
  clearLockedEstimate: () => void;
}

const CalculatorContext = createContext<CalculatorContextType | undefined>(
  undefined
);

export function CalculatorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lockedEstimate, setLockedEstimate] = useState<LockedEstimate | null>(
    null
  );

  const lockEstimate = (input: CalculatorInput, result: CalculatorResult) => {
    setLockedEstimate({ input, result });
  };

  const clearLockedEstimate = () => {
    setLockedEstimate(null);
  };

  return (
    <CalculatorContext.Provider
      value={{ lockedEstimate, lockEstimate, clearLockedEstimate }}
    >
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculatorContext() {
  const ctx = useContext(CalculatorContext);
  if (!ctx) {
    throw new Error(
      "useCalculatorContext must be used inside CalculatorProvider"
    );
  }
  return ctx;
}