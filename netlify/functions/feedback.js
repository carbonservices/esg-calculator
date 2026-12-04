const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

exports.handler = async function (event, context) {
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 204,
            headers: CORS_HEADERS,
            body: ''
        };
    }

    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Method Not Allowed' })
        };
    }

    let payload;
    try {
        payload = JSON.parse(event.body || '{}');
    } catch (e) {
        return {
            statusCode: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Invalid JSON payload' })
        };
    }

    const {
        rating = 5,
        category,
        comments,
        version,
        markdown,
        sys_info,
        contact_email,
        email
    } = payload;

    const rawContactEmail = typeof contact_email === 'string'
        ? contact_email.trim()
        : (typeof email === 'string' ? email.trim() : '');
    const cleanContactEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawContactEmail)
        ? rawContactEmail
        : '';

    const token = process.env.GITHUB_TOKEN || process.env.GITHUB_BOT_TOKEN;
    if (!token) {
        return {
            statusCode: 503,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                error: 'GitHub issue filing token is not configured on this server.',
                canFallbackToBrowser: true
            })
        };
    }

    const owner = process.env.GITHUB_REPO_OWNER || 'carbonservices';
    const repo = process.env.GITHUB_REPO_NAME || 'carbon-engine';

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
        sections.push(`\n---\n*Submitted via Carbon ESG in-app feedback collector.*`);
        finalBody = sections.join('\n\n');
    } else if (cleanContactEmail && !finalBody.includes(cleanContactEmail)) {
        finalBody = `### Contact Email\n\`${cleanContactEmail}\`\n\n${finalBody}`;
    }

    const labels = ['feedback', 'rating', `${numRating}-star`];

    try {
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues`, {
            method: 'POST',
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'X-GitHub-Api-Version': '2022-11-28',
                'User-Agent': 'CarbonESG-Diagnostics-Proxy'
            },
            body: JSON.stringify({
                title: finalTitle,
                body: finalBody,
                labels
            })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            return {
                statusCode: response.status,
                headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    error: data.message || `GitHub API error (HTTP ${response.status})`,
                    details: data
                })
            };
        }

        return {
            statusCode: 201,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                success: true,
                issue_number: data.number,
                issue_url: data.html_url
            })
        };
    } catch (err) {
        return {
            statusCode: 502,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                error: `Failed to contact GitHub API: ${err.message}`
            })
        };
    }
};

