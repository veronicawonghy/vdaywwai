import React, { useState } from "react";
import { PixelHeart } from "./PixelHeart";

interface PasswordGateProps {
  /** Callback when the correct password is entered */
  onUnlock: () => void;
  /** The password to check against. Change this in App.tsx. */
  password: string;
  /** Optional hint shown below the input */
  hint?: string;
}

/**
 * Simple password gate before showing the main content.
 * Note: The password is in client-side code, so it's not truly secure —
 * it's a fun "surprise" gate, not real security.
 */
export const PasswordGate: React.FC<PasswordGateProps> = ({
  onUnlock,
  password,
  hint
}) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === password.trim().toLowerCase()) {
      setError(false);
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-rose-100 via-pink-50 to-rose-100 px-4">
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute left-4 top-20">
          <PixelHeart size={4} color="#f97373" animated floating />
        </div>
        <div className="absolute right-4 top-24">
          <PixelHeart size={5} color="#fb7185" animated floating />
        </div>
      </div>

      <div className="w-full max-w-sm rounded-lg border border-rose-200/80 bg-rose-50/90 px-6 py-8 shadow-pixel-soft">
        <div className="mb-6 flex justify-center">
          <PixelHeart size={7} animated />
        </div>
        <p className="mb-6 text-center text-sm font-medium text-rose-700">
          Enter the secret to unlock
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            placeholder="Password"
            className="w-full rounded-lg border border-rose-200 bg-white px-4 py-3 text-sm text-rose-900 placeholder-rose-400 shadow-[2px_2px_0_rgba(190,24,93,0.1)] outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
            autoFocus
          />
          {error && (
            <p className="mt-2 text-xs text-rose-500">
              That&apos;s not quite right. Try again?
            </p>
          )}
          {hint && (
            <p className="mt-2 text-xs text-rose-400">
              Hint: {hint}
            </p>
          )}
          <button
            type="submit"
            className="mt-4 w-full rounded-lg border border-rose-400 bg-rose-500 px-4 py-2 text-sm font-semibold text-rose-50 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-600 active:translate-y-0"
          >
            Unlock
          </button>
        </form>
      </div>
    </div>
  );
};
