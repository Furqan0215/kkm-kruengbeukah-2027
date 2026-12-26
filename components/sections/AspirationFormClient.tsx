"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";
const MESSAGE_MAX_LENGTH = 1000;

type SubmitState =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "preview"; message: string }
  | { type: "error"; message: string };

export interface AspirationFormClientProps {
  programName: string;
}

export function AspirationFormClient({
  programName,
}: AspirationFormClientProps) {
  const [status, setStatus] = useState<SubmitState>({ type: "idle" });
  const [messageLength, setMessageLength] = useState(0);
  const isConfigured = WEB3FORMS_KEY.length > 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Honeypot anti-spam Web3Forms
    if (formData.get("botcheck")) {
      return;
    }

    if (!isConfigured) {
      setStatus({
        type: "preview",
        message:
          "Formulir saat ini berjalan dalam mode pratinjau. Isi variabel NEXT_PUBLIC_WEB3FORMS_KEY di file .env.local (lokal) atau Environment Variables Vercel agar pesan dapat dikirim.",
      });
      return;
    }

    const name = String(formData.get("name") ?? "").trim();
    const origin = String(formData.get("origin") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const category = String(formData.get("category") ?? "Aspirasi & Saran");
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !message) {
      setStatus({
        type: "error",
        message: "Mohon lengkapi nama lengkap dan isi pesan terlebih dahulu.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Buku Tamu Web] ${category} — ${programName}`,
          from_name: name,
          name,
          asal: origin || "-",
          kontak: contact || "-",
          kategori: category,
          message,
          botcheck: "",
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        setStatus({
          type: "error",
          message:
            result.message ||
            "Pesan belum berhasil dikirim. Silakan coba beberapa saat lagi.",
        });
        return;
      }

      form.reset();
      setMessageLength(0);
      setStatus({
        type: "success",
        message:
          "Terima kasih! Pesan dan aspirasi Anda telah diterima oleh tim KKM.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Terjadi kendala jaringan saat mengirim pesan. Periksa koneksi Anda lalu coba kembali.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="sticker-card p-6 sm:p-8"
      noValidate={false}
    >
      {/* Honeypot anti-spam tersembunyi standar Web3Forms */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: "none" }}
      />

      {!isConfigured && (
        <div
          role="note"
          className="mb-5 flex items-start gap-2.5 rounded-xl border-2 border-amber-flame/70 bg-amber-flame/15 p-3.5 text-xs leading-relaxed text-emerald-dark sm:text-sm"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark"
            aria-hidden="true"
          />
          <p>
            <strong>Mode pratinjau aktif:</strong> pengiriman email belum
            terhubung karena{" "}
            <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-[11px] font-semibold text-emerald-deep">
              NEXT_PUBLIC_WEB3FORMS_KEY
            </code>{" "}
            belum diisi di{" "}
            <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-[11px] font-semibold text-emerald-deep">
              .env.local
            </code>{" "}
            atau Vercel.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="aspirasi-nama"
            className="block text-xs font-extrabold tracking-wider text-emerald-deep uppercase"
          >
            Nama Lengkap <span className="text-amber-600">*</span>
          </label>
          <input
            id="aspirasi-nama"
            name="name"
            type="text"
            required
            placeholder="Contoh: Teuku / Cut / Ibu / Bapak..."
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-emerald-deep/25 bg-white px-3.5 py-2.5 text-sm text-emerald-dark placeholder:text-emerald-deep/45 focus:border-emerald-deep focus-visible:ring-2 focus-visible:ring-lime-accent"
          />
        </div>

        <div>
          <label
            htmlFor="aspirasi-asal"
            className="block text-xs font-extrabold tracking-wider text-emerald-deep uppercase"
          >
            Peran / Asal (Opsional)
          </label>
          <input
            id="aspirasi-asal"
            name="origin"
            type="text"
            placeholder="Warga Desa / Perangkat / Kampus"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-emerald-deep/25 bg-white px-3.5 py-2.5 text-sm text-emerald-dark placeholder:text-emerald-deep/45 focus:border-emerald-deep focus-visible:ring-2 focus-visible:ring-lime-accent"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="aspirasi-kontak"
            className="block text-xs font-extrabold tracking-wider text-emerald-deep uppercase"
          >
            Email / WhatsApp (Opsional)
          </label>
          <input
            id="aspirasi-kontak"
            name="contact"
            type="text"
            placeholder="Untuk tindak lanjut jika diperlukan"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-emerald-deep/25 bg-white px-3.5 py-2.5 text-sm text-emerald-dark placeholder:text-emerald-deep/45 focus:border-emerald-deep focus-visible:ring-2 focus-visible:ring-lime-accent"
          />
        </div>

        <div>
          <label
            htmlFor="aspirasi-kategori"
            className="block text-xs font-extrabold tracking-wider text-emerald-deep uppercase"
          >
            Kategori Pesan
          </label>
          <select
            id="aspirasi-kategori"
            name="category"
            defaultValue="Aspirasi & Saran"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-emerald-deep/25 bg-white px-3.5 py-2.5 text-sm font-medium text-emerald-dark focus:border-emerald-deep focus-visible:ring-2 focus-visible:ring-lime-accent"
          >
            <option value="Aspirasi & Saran">Aspirasi &amp; Saran</option>
            <option value="Usulan Program">Usulan Program</option>
            <option value="Apresiasi">Apresiasi</option>
            <option value="Pertanyaan Umum">Pertanyaan Umum</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="aspirasi-pesan"
            className="block text-xs font-extrabold tracking-wider text-emerald-deep uppercase"
          >
            Pesan / Aspirasi <span className="text-amber-600">*</span>
          </label>
          <span
            aria-live="polite"
            className={`text-xs font-semibold tabular-nums ${
              messageLength >= MESSAGE_MAX_LENGTH
                ? "text-amber-700"
                : "text-emerald-deep/70"
            }`}
          >
            {messageLength} / {MESSAGE_MAX_LENGTH}
          </span>
        </div>
        <textarea
          id="aspirasi-pesan"
          name="message"
          rows={4}
          maxLength={MESSAGE_MAX_LENGTH}
          onChange={(event) => setMessageLength(event.currentTarget.value.length)}
          required
          placeholder="Tuliskan saran, harapan, atau pesan Anda untuk tim KKM..."
          className="mt-1.5 w-full rounded-xl border-2 border-emerald-deep/25 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-emerald-dark placeholder:text-emerald-deep/45 focus:border-emerald-deep focus-visible:ring-2 focus-visible:ring-lime-accent"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-emerald-deep/75">
          Kolom bertanda <span className="font-bold text-amber-600">*</span>{" "}
          wajib diisi.
        </p>

        <button
          type="submit"
          disabled={status.type === "submitting"}
          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-emerald-dark bg-lime-accent px-6 py-2.5 text-xs font-extrabold tracking-wider text-emerald-dark uppercase shadow-[4px_4px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-emerald-deep disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status.type === "submitting" ? (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {status.type === "submitting" ? "Mengirim..." : "Kirim Aspirasi"}
          </span>
        </button>
      </div>

      {/* Feedback Status Aksesibel */}
      {status.type !== "idle" && status.type !== "submitting" && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-5 flex items-start gap-2.5 rounded-xl border-2 p-4 text-sm ${
            status.type === "success"
              ? "border-emerald-deep bg-lime-accent/25 text-emerald-dark"
              : status.type === "preview"
                ? "border-amber-flame bg-amber-flame/20 text-emerald-dark"
                : "border-red-700 bg-red-50 text-red-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-deep"
              aria-hidden="true"
            />
          ) : status.type === "preview" ? (
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-dark"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
              aria-hidden="true"
            />
          )}
          <p className="leading-relaxed font-medium">{status.message}</p>
        </div>
      )}
    </form>
  );
}
