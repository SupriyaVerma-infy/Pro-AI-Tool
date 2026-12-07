 export function checkHeading(str) {
    return /^\s*\*\*(.*?)\*\s*$/.test(str.trim());
}

export function removeHeadingStars(str) {
    return str.replace(/^\s*\*+|\*+$/gm, '').trim();
}