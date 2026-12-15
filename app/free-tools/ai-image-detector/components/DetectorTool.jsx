"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  History,
  RotateCcw,
  ScanSearch,
  Upload,
} from "lucide-react";

const ALLOWED = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/tiff",
];

const MAX_BYTES = 10 * 1024 * 1024;

// Verdict copy — mirrors the three classes the detector returns
// (real / fake / inpainting) and stays inside the brand palette.
const VERDICTS = {
  real: {
    label: "Likely a real photo",
    short: "Real photo",
    detail:
      "The model found patterns typical of a genuine, unedited photograph.",
    head: "bg-[#141414] text-white",
    bar: "bg-[#141414]",
  },
  fake: {
    label: "Likely AI-generated",
    short: "AI-generated",
    detail:
      "The model found patterns typical of a fully AI-generated image.",
    head: "bg-[#E50914] text-white",
    bar: "bg-[#E50914]",
  },
  inpainting: {
    label: "Likely edited with AI",
    short: "AI-edited",
    detail:
      "The image looks like a real photo with AI-edited regions (objects added, removed, or replaced).",
    head: "bg-[#F8F8F8] text-[#141414] border border-[#E5E5E5]",
    bar: "bg-[#555555]",
  },
};

const PROBABILITY_ROWS = [
  { key: "real", label: "Real photo" },
  { key: "fake", label: "AI-generated" },
  { key: "inpainting", label: "AI-edited region" },
];

function formatFileSize(bytes) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function toPercent(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(100, Math.max(0, Math.round(n * 100)));
}

export default function DetectorTool() {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  // Revoke the previous object URL whenever the preview changes or the
  // tool unmounts (cleanup runs with the old value).
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const selectFile = (candidate) => {
    setError(null);
    setResult(null);
    if (!candidate) return;
    if (!ALLOWED.includes(candidate.type)) {
      setError("Please choose a JPEG, PNG, WebP, GIF, BMP, or TIFF image.");
      return;
    }
    if (candidate.size > MAX_BYTES) {
      setError("That file is over 10 MB. Please choose a smaller image.");
      return;
    }
    setFile(candidate);
    setPreview(URL.createObjectURL(candidate));
  };

  const handleInput = (event) => {
    const candidate = event.target.files && event.target.files[0];
    selectFile(candidate);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    const candidate = event.dataTransfer.files && event.dataTransfer.files[0];
    selectFile(candidate);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    setAnalyzing(false);
  };

  const detect = async () => {
    if (!file || analyzing) return;
    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file, file.name || "image");

      const response = await fetch("/api/ai-image-detector", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "The check failed. Please try again."
        );
      }

      setResult(data);
      setHistory((prev) =>
        [
          {
            name: file.name || "image",
            prediction: data.prediction,
            confidence: data.confidence,
            at: new Date(),
          },
          ...prev,
        ].slice(0, 5)
      );
    } catch (err) {
      setError(err.message || "The check failed. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const verdict = result ? VERDICTS[result.prediction] : null;
  const probabilities = (result && result.probabilities) || {};
  const confidence = toPercent(result && result.confidence);

  return (
    <div className="card overflow-hidden">
      {/* ---------------------------------------------------- upload zone */}
      <div className="p-5 sm:p-7">
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED.join(",")}
          className="sr-only"
          aria-label="Choose an image to check"
          onChange={handleInput}
        />

        <div
          role="button"
          tabIndex={0}
          aria-label={
            file
              ? `Selected image: ${file.name}. Press Enter to choose another.`
              : "Upload an image to check. Press Enter to browse files."
          }
          onClick={() => inputRef.current && inputRef.current.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              inputRef.current && inputRef.current.click();
            }
          }}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`group relative isolate flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border px-6 py-11 text-center transition duration-300 ${
            dragActive
              ? "border-[#E50914] bg-[#E50914]/[0.04] shadow-[0_0_0_4px_rgba(229,9,20,0.12)]"
              : "border-[#E5E5E5] bg-gradient-to-b from-white to-[#F8F8F8] hover:border-[#E50914]/40 hover:shadow-[0_22px_48px_-26px_rgba(229,9,20,0.5)]"
          }`}
        >
          {/* soft dot-grid texture */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(20,20,20,0.07)_1px,transparent_1px)] [background-size:16px_16px]"
          />

          {file ? (
            /* -------------------------------------- selected file chip */
            <div className="flex w-full max-w-md items-center gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-3 text-left shadow-sm">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt="Preview of the selected image"
                  className="h-16 w-16 shrink-0 rounded-xl border border-[#E5E5E5] object-cover"
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#141414]">
                  {file.name}
                </p>
                <p className="mt-0.5 text-xs text-[#555555]">
                  {formatFileSize(file.size)} · Ready to check
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E50914] text-white shadow-[0_8px_18px_-8px_rgba(229,9,20,0.9)]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          ) : (
            <>
              {/* gradient icon badge with lift-on-hover */}
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E50914] to-[#B20710] text-white shadow-[0_16px_32px_-14px_rgba(229,9,20,0.75)] transition duration-300 group-hover:-translate-y-1">
                <Upload className="h-7 w-7" aria-hidden="true" />
              </span>

              <span className="mt-4 text-lg font-semibold text-[#141414]">
                Drop your image here
              </span>

              <span className="mt-2.5 inline-flex items-center gap-2 text-sm text-[#555555]">
                <span className="rounded-lg border border-[#E5E5E5] bg-white px-2.5 py-1 text-xs font-semibold text-[#141414] shadow-sm transition duration-300 group-hover:border-[#E50914]/40 group-hover:text-[#E50914]">
                  Click to browse
                </span>
                or drag &amp; drop it here
              </span>

              <span className="mt-3 text-xs text-[#555555]">
                JPEG, PNG, WebP, GIF, BMP or TIFF · up to 10 MB
              </span>
            </>
          )}
        </div>

        {file ? (
          <p className="mt-2.5 text-center text-xs text-[#555555]">
            Click the box to choose a different image
          </p>
        ) : null}

        {error ? (
          <p
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-3 text-sm text-[#141414]"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]"
              aria-hidden="true"
            />
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={detect}
            disabled={!file || analyzing}
            className="btn-primary btn-lg w-full sm:w-auto"
          >
            {analyzing ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                  aria-hidden="true"
                />
                Analyzing image…
              </>
            ) : (
              <>
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                Check this image
              </>
            )}
          </button>

          {file ? (
            <button
              type="button"
              onClick={reset}
              className="btn-secondary btn-lg w-full sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start over
            </button>
          ) : null}

          <p className="text-xs leading-relaxed text-[#555555] sm:ml-auto sm:max-w-[15rem] sm:text-right">
            No account, no daily quota. One check at a time.
          </p>
        </div>
      </div>

      {/* --------------------------------------------------------- result */}
      {result && verdict ? (
        <div
          role="status"
          aria-live="polite"
          className="border-t border-[#E5E5E5] bg-[#F8F8F8] p-5 sm:p-7"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span
                className={`inline-flex rounded-lg px-3 py-1.5 text-sm font-bold ${verdict.head}`}
              >
                {verdict.label}
              </span>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#555555]">
                {verdict.detail}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E5E5] bg-white px-5 py-4 text-center">
              <div className="text-3xl font-bold text-[#141414]">
                {confidence}%
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#555555]">
                Confidence
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#555555]">
              Class probabilities
            </p>
            {PROBABILITY_ROWS.map((row) => {
              const value = toPercent(probabilities[row.key]);
              const isTop =
                result.prediction === row.key;
              return (
                <div key={row.key}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span
                      className={
                        isTop
                          ? "font-semibold text-[#141414]"
                          : "text-[#555555]"
                      }
                    >
                      {row.label}
                      {isTop ? (
                        <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-[#E50914]">
                          top class
                        </span>
                      ) : null}
                    </span>
                    <span
                      className={
                        isTop
                          ? "font-semibold text-[#141414]"
                          : "text-[#555555]"
                      }
                    >
                      {value}%
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#E5E5E5]"
                    aria-hidden="true"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${verdict.bar}`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E5E5E5] pt-4 text-xs text-[#555555]">
            <span>
              File: <span className="text-[#141414]">{file && file.name}</span>
            </span>
            <span>
              Size:{" "}
              <span className="text-[#141414]">
                {file && formatFileSize(file.size)}
              </span>
            </span>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#555555]">
            This is a statistical estimate from an image-analysis model — treat
            it as one signal, not proof. Check the source of the image before
            you rely on it.
          </p>
        </div>
      ) : null}

      {/* -------------------------------------------------------- history */}
      {history.length > 0 ? (
        <div className="border-t border-[#E5E5E5] px-5 py-4 sm:px-7">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#555555]">
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            This session
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {history.map((item, index) => (
              <li
                key={`${item.name}-${index}-${item.at.getTime()}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs"
              >
                <span className="max-w-[10rem] truncate text-[#555555]">
                  {item.name}
                </span>
                <span className="font-semibold text-[#141414]">
                  {(VERDICTS[item.prediction] || {}).short || "Checked"}
                </span>
                <span className="text-[#555555]">
                  {toPercent(item.confidence)}%
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-[#555555]">
            Held in this browser tab only — nothing is saved to an account.
          </p>
        </div>
      ) : null}
    </div>
  );
}
