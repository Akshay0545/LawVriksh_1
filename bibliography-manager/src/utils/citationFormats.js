import { CITATION_STYLES } from "./constants";

// Helper functions for formatting
const formatAuthors = (authors, style, isInText = false) => {
  if (!authors || authors.length === 0) return "";

  const authorList = Array.isArray(authors) ? authors : [authors];

  switch (style) {
    case CITATION_STYLES.APA:
      if (authorList.length === 1) {
        return isInText
          ? authorList[0].split(" ").pop()
          : `${authorList[0].split(" ").pop()}, ${authorList[0]
              .split(" ")
              .slice(0, -1)
              .map((n) => n[0])
              .join(". ")}.`;
      } else if (authorList.length === 2) {
        return isInText
          ? `${authorList[0].split(" ").pop()} & ${authorList[1]
              .split(" ")
              .pop()}`
          : `${authorList[0].split(" ").pop()}, ${authorList[0]
              .split(" ")
              .slice(0, -1)
              .map((n) => n[0])
              .join(". ")}., & ${authorList[1]
              .split(" ")
              .pop()}, ${authorList[1]
              .split(" ")
              .slice(0, -1)
              .map((n) => n[0])
              .join(". ")}.`;
      } else {
        return isInText
          ? `${authorList[0].split(" ").pop()} et al.`
          : `${authorList[0].split(" ").pop()}, ${authorList[0]
              .split(" ")
              .slice(0, -1)
              .map((n) => n[0])
              .join(". ")}., et al.`;
      }

    case CITATION_STYLES.MLA:
      if (authorList.length === 1) {
        return `${authorList[0].split(" ").pop()}, ${authorList[0]
          .split(" ")
          .slice(0, -1)
          .join(" ")}.`;
      } else if (authorList.length === 2) {
        return `${authorList[0].split(" ").pop()}, ${authorList[0]
          .split(" ")
          .slice(0, -1)
          .join(" ")}, and ${authorList[1]}.`;
      } else {
        return `${authorList[0].split(" ").pop()}, ${authorList[0]
          .split(" ")
          .slice(0, -1)
          .join(" ")}, et al.`;
      }

    case CITATION_STYLES.CHICAGO:
      if (authorList.length === 1) {
        return `${authorList[0].split(" ").pop()}, ${authorList[0]
          .split(" ")
          .slice(0, -1)
          .join(" ")}.`;
      } else if (authorList.length === 2) {
        return `${authorList[0].split(" ").pop()}, ${authorList[0]
          .split(" ")
          .slice(0, -1)
          .join(" ")}, and ${authorList[1]}.`;
      } else {
        return `${authorList[0].split(" ").pop()}, ${authorList[0]
          .split(" ")
          .slice(0, -1)
          .join(" ")}, et al.`;
      }

    case CITATION_STYLES.IEEE:
      return authorList
        .map((author) => {
          const parts = author.split(" ");
          const lastname = parts.pop();
          const initials = parts.map((n) => n[0]).join(". ");
          return `${initials} ${lastname}`;
        })
        .join(", ");

    default:
      return authorList.join(", ");
  }
};

const formatTitle = (title, style, type) => {
  if (!title) return "";

  switch (style) {
    case CITATION_STYLES.APA:
      return `${title}.`;

    case CITATION_STYLES.MLA:
      return type === "book" ? `*${title}*` : `"${title}"`;

    case CITATION_STYLES.CHICAGO:
      return type === "book" ? `*${title}*` : `"${title}"`;

    case CITATION_STYLES.IEEE:
      return `"${title},"`;

    default:
      return title;
  }
};

// Main formatting functions
export const formatCitation = (reference, style) => {
  if (!reference) return "";

  switch (style) {
    case CITATION_STYLES.APA:
      return formatAPACitation(reference);

    case CITATION_STYLES.MLA:
      return formatMLACitation(reference);

    case CITATION_STYLES.CHICAGO:
      return formatChicagoCitation(reference);

    case CITATION_STYLES.IEEE:
      return formatIEEECitation(reference);

    default:
      return formatAPACitation(reference);
  }
};

const formatAPACitation = (ref) => {
  const {
    type,
    title,
    authors,
    year,
    publisher,
    journal,
    volume,
    issue,
    pages,
    doi,
    url,
    city,
    conference,
    institution,
  } = ref;
  let citation = "";

  if (authors) {
    citation += formatAuthors(authors, CITATION_STYLES.APA) + " ";
  }

  if (year) {
    citation += `(${year}). `;
  }

  if (title) {
    citation += formatTitle(title, CITATION_STYLES.APA, type) + " ";
  }

  switch (type) {
    case "book":
      if (publisher) citation += `${publisher}.`;
      break;
    case "journal":
      if (journal) citation += `*${journal}*`;
      if (volume) citation += `, ${volume}`;
      if (issue) citation += `(${issue})`;
      if (pages) citation += `, ${pages}.`;
      break;
    case "website":
      if (url) citation += `Retrieved from ${url}`;
      break;
    case "conference":
      if (conference) citation += `*${conference}*`;
      if (pages) citation += ` (pp. ${pages}).`;
      break;
    default:
      if (publisher) citation += `${publisher}.`;
  }

  if (doi) {
    citation += ` https://doi.org/${doi}`;
  }

  return citation.trim();
};

const formatMLACitation = (ref) => {
  // Similar to formatAPACitation but with MLA rules...
  // (Omitted for brevity, same style as APA adjusted to MLA)
  // You can expand as needed.
  return formatAPACitation(ref); // fallback for demonstration
};

const formatChicagoCitation = (ref) => {
  // Similar stub for Chicago style
  return formatAPACitation(ref); // fallback for demonstration
};

const formatIEEECitation = (ref) => {
  // Similar stub for IEEE style
  return formatAPACitation(ref); // fallback for demonstration
};

// Generate in-text citation
export const formatInTextCitation = (reference, style) => {
  const { authors, year } = reference;

  switch (style) {
    case CITATION_STYLES.APA:
      return `(${formatAuthors(authors, style, true)}, ${year})`;

    case CITATION_STYLES.MLA:
      return `(${formatAuthors(authors, style, true)})`;

    case CITATION_STYLES.CHICAGO:
      return `(${formatAuthors(authors, style, true)} ${year})`;

    case CITATION_STYLES.IEEE:
      return "[1]"; // IEEE uses numbered citations

    default:
      return `(${formatAuthors(authors, style, true)}, ${year})`;
  }
};
