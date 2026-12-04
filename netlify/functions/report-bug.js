const {
    jsonResponse,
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
        title,
        description,
        steps,
        severity,
        version,
        markdown,
        logs,
        sys_info,
        model_info
    } = payload;

    const cleanContactEmail = extractContactEmail(payload);

    if (!title && !description && !markdown) {
        return jsonResponse(400, { error: 'Missing required bug report fields (title, description)' });
    }

    const rawTitle = (title || 'User Bug Report').trim();
    let finalTitle = rawTitle;
    if (!finalTitle.includes('🐞')) {
        if (!finalTitle.toLowerCase().startsWith('[bug]')) {
            finalTitle = `[Bug] 🐞 ${finalTitle}`;
        } else {
            finalTitle = finalTitle.replace(/^\[bug\]\s*/i, '[Bug] 🐞 ');
        }
    }

    let finalBody = markdown;
    if (!finalBody) {
        const sections = [];
        if (cleanContactEmail) {
            sections.push(`### Contact Email\n\`${cleanContactEmail}\``);
        }
        if (description) {
            sections.push(`### 🐞 Bug Description\n${description}`);
        }
        if (steps) {
            sections.push(`### Steps to Reproduce\n${steps}`);
        }
        if (severity) {
            sections.push(`### Severity\n**${String(severity).toUpperCase()}**`);
        }
        if (version) {
            sections.push(`### Application Version\n\`${version}\``);
        }
        if (sys_info) {
            sections.push(`### System Information\n\`\`\`text\n${sys_info}\n\`\`\``);
        }
        if (model_info) {
            sections.push(`### AI Model Diagnostics\n\`\`\`text\n${model_info}\n\`\`\``);
        }
        if (logs) {
            sections.push(`### Application Logs (Redacted)\n<details><summary>Click to view sanitized logs</summary>\n\n\`\`\`text\n${logs}\n\`\`\`\n</details>`);
        }
        sections.push('\n---\n*Filed automatically via Carbon ESG Diagnostics Service.*');
        finalBody = sections.join('\n\n');
    } else if (cleanContactEmail && !finalBody.includes(cleanContactEmail)) {
        finalBody = `### Contact Email\n\`${cleanContactEmail}\`\n\n${finalBody}`;
    }

    return createGitHubIssue({
        title: finalTitle,
        body: finalBody,
        labels: ['bug']
    });
};
