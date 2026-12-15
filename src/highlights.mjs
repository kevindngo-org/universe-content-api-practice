import { readFileSync } from "node:fs";

const DATA_URL = new URL("../data/keynote-highlights.json", import.meta.url);

export const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function loadHighlights(url = DATA_URL) {
    const { event, highlights } = JSON.parse(readFileSync(url, "utf8"));
    return {
        event,
        highlights: highlights.map((item) => ({ id: slugify(item.title), ...item })),
    };
}

const normalize = (text) => text.trim().toLowerCase();

export function filterByTopic(highlights, topic) {
    const query = normalize(topic ?? "");
    if (!query) return highlights;
    return highlights.filter((item) => normalize(item.topic) === query || slugify(item.topic) === query);
}

export function listTopics(highlights) {
    const topics = new Map();
    for (const { topic } of highlights) {
        const entry = topics.get(topic) ?? { name: topic, slug: slugify(topic), count: 0 };
        entry.count += 1;
        topics.set(topic, entry);
    }
    return [...topics.values()];
}
