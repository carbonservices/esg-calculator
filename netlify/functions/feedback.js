const {
    parsePostRequest,
    extractContactEmail,
    createGitHubIssue
} = require('./lib/github-issues');

exports.handler = async function (event) {
    const parsed = parsePostRequest(event);
    if (parsed.response) {
        return parsed.response;
    }

    const payload = parsed.payload;
    const {
        rating = 5,
        category,
        comments,
        version,
        markdown,
        sys_info
    } = payload;

    const cleanContactEmail = extractContactEmail(payload);
    const numRating = Math.max(1, Math.min(5, parseInt(rating, 10) || 5));
    const catName = (category || 'General Experience').trim();
    const finalTitle = `[Feedback] ⭐ ${numRating}/5 - ${catName}`;

    let finalBody = markdown;
    if (!finalBody) {
        const stars = '★'.repeat(numRating) + '☆'.repeat(5 - numRating);
        const sections = [
            `### Rating: ${stars} (${numRating}/5)`,
            `**Category:** ${catName}`
        ];
        if (cleanContactEmail) {
            sections.push(`### Contact Email\n\`${cleanContactEmail}\``);
        }
        sections.push(`### User Comments\n${(comments || '').trim() || '_No comments provided._'}`);
        if (version) {
            sections.push(`### Application Version\n\`${version}\``);
        }
        if (sys_info) {
            sections.push(`### Anonymous Diagnostics\n\`\`\`text\n${sys_info}\n\`\`\``);
        }
        sections.push('\n---\n*Submitted via Carbon ESG in-app feedback collector.*');
        finalBody = sections.join('\n\n');
    } else if (cleanContactEmail && !finalBody.includes(cleanContactEmail)) {
        finalBody = `### Contact Email\n\`${cleanContactEmail}\`\n\n${finalBody}`;
    }

    const labels = catName.toLowerCase() === 'feature request' ? ['enhancement'] : [];

    return createGitHubIssue({
        title: finalTitle,
        body: finalBody,
        labels
    });
};
