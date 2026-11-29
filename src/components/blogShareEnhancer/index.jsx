import { useEffect } from "react";

const svgMarkup = {
    share: '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',
    copy: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
};

const createButton = (action, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.shareAction = action;
    button.setAttribute("aria-label", action === "share" ? "Share this article" : "Copy article link");

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "2");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = svgMarkup[action];

    const text = document.createElement("span");
    text.textContent = label;
    button.append(icon, text);
    return button;
};

const copyLink = async (url) => {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        return;
    }

    const input = document.createElement("textarea");
    input.value = url;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    if (!copied) throw new Error("Clipboard copy was not available.");
};

const createShareActions = (title) => {
    const toolbar = document.createElement("div");
    toolbar.className = "shareRow blogShareActions";
    toolbar.dataset.blogShareActions = "true";
    toolbar.setAttribute("aria-label", "Share this article");

    const buttons = document.createElement("div");
    buttons.className = "blogShareButtons";
    const shareButton = createButton("share", "Share");
    const copyButton = createButton("copy", "Copy link");
    buttons.append(shareButton, copyButton);

    const status = document.createElement("div");
    status.className = "sc-fujAuS blogShareStatus";
    status.dataset.shareStatus = "true";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.hidden = true;
    toolbar.append(buttons, status);

    const showStatus = (message) => {
        status.textContent = message;
        status.hidden = false;
        window.setTimeout(() => {
            if (!status.isConnected) return;
            status.hidden = true;
            status.textContent = "";
        }, 2600);
    };

    const handleClick = async (event) => {
        const button = event.target.closest("button[data-share-action]");
        if (!button) return;

        const url = window.location.href;
        if (button.dataset.shareAction === "share" && navigator.share) {
            try {
                await navigator.share({ title, text: `Read ${title}`, url });
                showStatus("Article shared");
                return;
            } catch (error) {
                if (error?.name === "AbortError") return;
            }
        }

        try {
            await copyLink(url);
            showStatus(button.dataset.shareAction === "share" ? "Link copied to share" : "Link copied");
        } catch {
            showStatus("Could not copy the link in this browser");
        }
    };

    toolbar.addEventListener("click", handleClick);
    return toolbar;
};

const BlogShareEnhancer = ({ slug }) => {
    useEffect(() => {
        const article = document.querySelector("main article[aria-label]");
        const heroFigure = article?.querySelector("figure.blogHeroImage");
        const heroSection = heroFigure?.closest("section")
            ?? article?.querySelector(".topicWrapper > section:first-child")
            ?? article?.querySelector("section");

        if (!article || !heroSection || heroSection.querySelector("[data-blog-share-actions]")) return;

        const existingShare = heroSection.querySelector(".shareWrap, .shareRow");
        const title = article.getAttribute("aria-label") || document.title;
        const toolbar = createShareActions(title);

        if (existingShare) {
            existingShare.replaceWith(toolbar);
            return;
        }

        const anchor = heroSection.querySelector(".lead, h1");
        if (anchor) {
            anchor.insertAdjacentElement("afterend", toolbar);
        } else {
            heroSection.prepend(toolbar);
        }
    }, [slug]);

    return null;
};

export default BlogShareEnhancer;
