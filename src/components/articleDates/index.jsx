import { useLayoutEffect } from "react";
import blogNavigation from "../../data/blogNavigation.js";
import styles from "./styles.module.css";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

const formatDate = (date) => {
    if (!date) return "Date not recorded";
    const parsedDate = new Date(`${date}T00:00:00Z`);
    return Number.isNaN(parsedDate.getTime()) ? date : dateFormatter.format(parsedDate);
};

const createDateItem = (label, date, dateTime) => {
    const item = document.createElement("span");
    item.className = styles.dateItem;

    const text = document.createElement("span");
    const heading = document.createElement("strong");
    heading.textContent = label;
    const time = document.createElement("time");
    time.textContent = date;
    if (dateTime) time.dateTime = dateTime;

    text.append(heading, time);
    item.append(text);
    return item;
};

const ArticleDates = ({ slug }) => {
    const article = blogNavigation.find((post) => post.slug === slug);

    useLayoutEffect(() => {
        const hero = document.querySelector(".topicWrapper .heroInner");
        if (!hero) return undefined;

        const dates = document.createElement("div");
        dates.className = styles.dates;
        dates.setAttribute("aria-label", "Article dates");
        const lead = hero.querySelector(".lead");
        if (lead) lead.after(dates);
        else hero.append(dates);

        const createdDate = article?.publishedDate && article.publishedDate !== "Date not recorded"
            ? article.publishedDate
            : formatDate(article?.publishedAt);
        const updatedDate = formatDate(article?.updatedAt || article?.publishedAt);
        dates.append(
            createDateItem("Published", createdDate, article?.publishedAt),
            createDateItem("Updated", updatedDate, article?.updatedAt || article?.publishedAt),
        );

        return () => dates.remove();
    }, [article, slug]);

    return null;
};

export default ArticleDates;
