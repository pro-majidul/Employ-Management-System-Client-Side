/* eslint-disable react/prop-types */
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiAlertTriangle, FiX } from "react-icons/fi";
import Button from "./Button";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Dialog used across the dashboard.
 * Bottom sheet on phones, centred card on larger screens.
 * Esc / backdrop close it, Tab stays inside, focus returns to the trigger afterwards.
 */
const Modal = ({ open, onClose, title, description, children, footer, size = "md" }) => {
    const panelRef = useRef(null);
    const titleId = useId();
    const descId = useId();

    // Latest onClose without re-running the open/close effect on every render
    // (otherwise focus would jump back to the first field while typing)
    const onCloseRef = useRef(onClose);
    useEffect(() => { onCloseRef.current = onClose; });

    useEffect(() => {
        if (!open) return;
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // Focus the first field (or the panel itself)
        const t = setTimeout(() => {
            const panel = panelRef.current;
            if (!panel) return;
            const first = panel.querySelector("input, select, textarea") || panel.querySelector(FOCUSABLE);
            (first || panel).focus();
        }, 50);

        const onKey = (e) => {
            if (e.key === "Escape") { e.stopPropagation(); onCloseRef.current(); return; }
            if (e.key !== "Tab" || !panelRef.current) return;
            const items = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
            if (!items.length) return;
            const first = items[0], last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        };
        document.addEventListener("keydown", onKey);

        return () => {
            clearTimeout(t);
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
            if (previousFocus && previousFocus.focus) previousFocus.focus();
        };
    }, [open]);

    const widths = { sm: "sm:max-w-sm", md: "sm:max-w-md", lg: "sm:max-w-lg" };

    return createPortal(
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
                    <motion.div
                        className="absolute inset-0 bg-ink-900/50 backdrop-blur-[2px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => onCloseRef.current()}
                    />
                    <motion.div
                        ref={panelRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={titleId}
                        aria-describedby={description ? descId : undefined}
                        tabIndex={-1}
                        initial={{ opacity: 0, y: 32, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-pop outline-none dark:bg-ink-900 dark:ring-1 dark:ring-line-dark sm:rounded-2xl ${widths[size]}`}
                    >
                        <div className="flex items-start justify-between gap-4 px-6 pt-6">
                            <div>
                                <h2 id={titleId} className="text-xl font-bold">{title}</h2>
                                {description && <p id={descId} className="mt-1.5 text-ink-500 dark:text-ink-300">{description}</p>}
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close"
                                className="-mr-2 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800 dark:hover:text-ink-100"
                            >
                                <FiX className="h-5 w-5" />
                            </button>
                        </div>
                        {children && <div className="px-6 pt-5">{children}</div>}
                        {footer && (
                            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-line px-6 py-4 dark:border-line-dark sm:flex-row sm:justify-end">
                                {footer}
                            </div>
                        )}
                        {!footer && <div className="h-6" />}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
};

/** Asks before an action that is hard to undo. `tone="danger"` for destructive actions. */
export const ConfirmDialog = ({ open, onClose, onConfirm, title, message, confirmLabel, tone = "danger", loading = false }) => (
    <Modal
        open={open}
        onClose={loading ? () => {} : onClose}
        title={title}
        size="sm"
        footer={
            <>
                <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
                <Button variant={tone === "danger" ? "danger" : "primary"} onClick={onConfirm} loading={loading}>
                    {confirmLabel}
                </Button>
            </>
        }
    >
        <div className="flex gap-3">
            {tone === "danger" && (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-danger-50 text-danger-600 dark:bg-red-900/40 dark:text-red-300">
                    <FiAlertTriangle className="h-4 w-4" aria-hidden="true" />
                </span>
            )}
            <p className="leading-relaxed text-ink-600 dark:text-ink-200">{message}</p>
        </div>
    </Modal>
);

export default Modal;
