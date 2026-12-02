/* eslint-disable react/prop-types */
import { useState } from "react";

const initialsOf = (name = "") =>
    name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase() || "?";

// imgbb's regional domain (i.ibb.co.com) is unreachable in some networks;
// the same files are served from the main domain.
const normalize = (src) => (typeof src === "string" ? src.replace("://i.ibb.co.com/", "://i.ibb.co/") : src);

/** Round profile picture. Falls back to initials when there is no image or it fails to load. */
const Avatar = ({ src, name, className = "h-10 w-10 text-sm", imgClassName = "", alt = "" }) => {
    const [failed, setFailed] = useState(false);
    const url = normalize(src);

    if (!url || failed) {
        return (
            <span
                aria-hidden={alt ? undefined : "true"}
                aria-label={alt || undefined}
                className={`flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700 dark:bg-brand-900/60 dark:text-brand-200 ${className}`}
            >
                {initialsOf(name)}
            </span>
        );
    }

    return (
        <img
            src={url}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`shrink-0 rounded-full object-cover ${className} ${imgClassName}`}
        />
    );
};

export default Avatar;
