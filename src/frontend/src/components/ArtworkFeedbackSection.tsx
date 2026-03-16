import { Loader2, MessageSquare, Send, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useActor } from "../hooks/useActor";

interface FeedbackEntry {
  name: string;
  comment: string;
  timestamp: bigint;
}

function formatTime(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  const d = new Date(ms);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ArtworkFeedbackSection() {
  const { actor, isFetching } = useActor();
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<FeedbackEntry[]>([]);
  const [loadingFeedback, setLoadingFeedback] = useState(true);

  const loadFeedback = useCallback(async () => {
    if (!actor) return;
    try {
      setLoadingFeedback(true);
      const entries = await actor.getArtworkFeedback();
      const sorted = [...entries].sort((a, b) => {
        if (b.timestamp > a.timestamp) return 1;
        if (b.timestamp < a.timestamp) return -1;
        return 0;
      });
      setFeedback(sorted);
    } catch {
      // silently fail
    } finally {
      setLoadingFeedback(false);
    }
  }, [actor]);

  useEffect(() => {
    if (actor && !isFetching) {
      loadFeedback();
    }
  }, [actor, isFetching, loadFeedback]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor || !name.trim() || !comment.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      await actor.submitArtworkFeedback(name.trim(), comment.trim());
      setSuccess(true);
      setName("");
      setComment("");
      await loadFeedback();
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="feedback"
      data-ocid="feedback.section"
      className="py-24 md:py-32 relative"
      style={{ background: "var(--km-bg-2)" }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(75% 0.18 60 / 0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full text-xs tracking-[0.2em] uppercase font-body"
            style={{
              background: "oklch(75% 0.18 60 / 0.1)",
              border: "1px solid oklch(75% 0.18 60 / 0.2)",
              color: "var(--km-amber)",
            }}
          >
            <Star size={12} fill="currentColor" />
            Artwork Feedback
          </div>
          <h2 className="km-section-title mb-4">Share Your Thoughts</h2>
          <p
            className="font-body text-base md:text-lg max-w-xl mx-auto"
            style={{ color: "var(--km-text-muted)" }}
          >
            Reactions, impressions, or anything the work makes you feel — leave
            your thoughts below.
          </p>
        </div>

        {/* Form */}
        <div className="glass-card p-8 mb-12 reveal reveal-delay-1">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="feedback-name"
                className="block font-body text-sm font-medium mb-2"
                style={{ color: "var(--km-text-muted)" }}
              >
                Your Name
              </label>
              <input
                id="feedback-name"
                data-ocid="feedback.name.input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amara, Jordan, Lee..."
                required
                className="w-full font-body text-sm px-4 py-3 rounded-lg outline-none transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--km-glass-border)",
                  color: "var(--km-text)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "oklch(75% 0.18 60 / 0.5)";
                  e.target.style.boxShadow =
                    "0 0 0 3px oklch(75% 0.18 60 / 0.08)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "var(--km-glass-border)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div>
              <label
                htmlFor="feedback-comment"
                className="block font-body text-sm font-medium mb-2"
                style={{ color: "var(--km-text-muted)" }}
              >
                Your Thoughts
              </label>
              <textarea
                id="feedback-comment"
                data-ocid="feedback.comment.textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What did this work make you feel? What stood out?"
                required
                rows={4}
                className="w-full font-body text-sm px-4 py-3 rounded-lg outline-none transition-all duration-200 resize-none"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--km-glass-border)",
                  color: "var(--km-text)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "oklch(75% 0.18 60 / 0.5)";
                  e.target.style.boxShadow =
                    "0 0 0 3px oklch(75% 0.18 60 / 0.08)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "var(--km-glass-border)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {error && (
              <p
                data-ocid="feedback.error_state"
                className="font-body text-sm"
                style={{ color: "oklch(65% 0.22 25)" }}
              >
                {error}
              </p>
            )}

            {success && (
              <p
                data-ocid="feedback.success_state"
                className="font-body text-sm"
                style={{ color: "oklch(75% 0.18 145)" }}
              >
                ✓ Thanks for sharing your thoughts!
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                data-ocid="feedback.submit_button"
                disabled={submitting || !name.trim() || !comment.trim()}
                className="km-btn-primary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                {submitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
                {submitting ? "Submitting…" : "Leave Feedback"}
              </button>
            </div>
          </form>
        </div>

        {/* Feedback List */}
        <div className="reveal reveal-delay-2">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare size={18} style={{ color: "var(--km-amber)" }} />
            <h3
              className="font-display font-bold text-lg tracking-tight"
              style={{ color: "var(--km-text)" }}
            >
              What people are saying
            </h3>
            {!loadingFeedback && feedback.length > 0 && (
              <span
                className="ml-auto font-body text-xs px-2.5 py-1 rounded-full"
                style={{
                  background: "oklch(75% 0.18 60 / 0.12)",
                  color: "var(--km-amber)",
                }}
              >
                {feedback.length}{" "}
                {feedback.length === 1 ? "response" : "responses"}
              </span>
            )}
          </div>

          {loadingFeedback ? (
            <div data-ocid="feedback.loading_state" className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="glass-card p-6 animate-pulse">
                  <div
                    className="h-3 w-1/4 rounded mb-3"
                    style={{ background: "var(--km-glass-hover)" }}
                  />
                  <div
                    className="h-3 w-full rounded mb-2"
                    style={{ background: "var(--km-glass-hover)" }}
                  />
                  <div
                    className="h-3 w-3/4 rounded"
                    style={{ background: "var(--km-glass-hover)" }}
                  />
                </div>
              ))}
            </div>
          ) : feedback.length === 0 ? (
            <div
              data-ocid="feedback.empty_state"
              className="glass-card p-12 text-center"
            >
              <MessageSquare
                size={32}
                className="mx-auto mb-3 opacity-20"
                style={{ color: "var(--km-amber)" }}
              />
              <p
                className="font-body text-sm"
                style={{ color: "var(--km-text-muted)" }}
              >
                No feedback yet. Be the first to share your thoughts.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {feedback.map((entry, idx) => (
                <div
                  key={`${entry.name}-${String(entry.timestamp)}`}
                  data-ocid={`feedback.item.${idx + 1}`}
                  className="glass-card p-6"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-display font-bold text-sm"
                        style={{
                          background: "oklch(75% 0.18 60 / 0.15)",
                          color: "var(--km-amber)",
                          border: "1px solid oklch(75% 0.18 60 / 0.25)",
                        }}
                      >
                        {entry.name.charAt(0).toUpperCase()}
                      </div>
                      <span
                        className="font-display font-bold text-sm"
                        style={{ color: "var(--km-text)" }}
                      >
                        {entry.name}
                      </span>
                    </div>
                    <span
                      className="font-body text-xs flex-shrink-0 mt-1"
                      style={{ color: "var(--km-text-muted)" }}
                    >
                      {formatTime(entry.timestamp)}
                    </span>
                  </div>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "rgba(240,237,232,0.7)" }}
                  >
                    {entry.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
