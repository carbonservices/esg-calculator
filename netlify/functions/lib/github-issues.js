const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const MAX_TITLE_CHARS = 250;
const MAX_BODY_CHARS = 64000;

function jsonResponse(statusCode, body) {
    return {
        statusCode,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    };
}

function parsePostRequest(event) {
    if (event.httpMethod === 'OPTIONS') {
        return {
            response: {
                statusCode: 204,
                headers: CORS_HEADERS,
                body: ''
            }
        };
    }

    if (event.httpMethod !== 'POST') {
        return { response: jsonResponse(405, { error: 'Method Not Allowed' }) };
    }

    try {
        return { payload: JSON.parse(event.body || '{}') };
    } catch (e) {
        return { response: jsonResponse(400, { error: 'Invalid JSON payload' }) };
    }
}

function extractContactEmail({ contact_email, email }) {
    const raw = typeof contact_email === 'string'
        ? contact_email.trim()
        : (typeof email === 'string' ? email.trim() : '');
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) ? raw : '';
}

function clampIssueTitle(title) {
    const clean = String(title || '').trim();
    if (clean.length <= MAX_TITLE_CHARS) {
        return clean;
    }
    return clean.slice(0, MAX_TITLE_CHARS - 3).trimEnd() + '...';
}

function clampIssueBody(body) {
    const text = String(body || '');
    if (text.length <= MAX_BODY_CHARS) {
        return text;
    }
    const suffix = '\n\n...[Truncated due to size limit]';
    return text.slice(0, MAX_BODY_CHARS - suffix.length) + suffix;
}

async function postIssueRequest({ owner, repo, token, title, body, labels }) {
    const issuePayload = { title, body };
    if (Array.isArray(labels) && labels.length > 0) {
        issuePayload.labels = labels;
    }

    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues`, {
        method: 'POST',
        headers: {
            'Accept': 'application/vnd.github+json',
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'CarbonESG-Diagnostics-Proxy'
        },
        body: JSON.stringify(issuePayload)
    });

    const data = await response.json().catch(() => ({}));
    return { response, data };
}

async function createGitHubIssue({ title, body, labels = [] }) {
    const token = process.env.GITHUB_TOKEN || process.env.GITHUB_BOT_TOKEN;
    if (!token) {
        return jsonResponse(503, {
            error: 'GitHub issue filing token is not configured on this server.',
            canFallbackToBrowser: true
        });
    }

    const owner = process.env.GITHUB_REPO_OWNER || 'carbonservices';
    const repo = process.env.GITHUB_REPO_NAME || 'carbon-engine';
    const safeTitle = clampIssueTitle(title);
    const safeBody = clampIssueBody(body);

    try {
        let { response, data } = await postIssueRequest({
            owner,
            repo,
            token,
            title: safeTitle,
            body: safeBody,
            labels
        });

        if (response.status === 422 && Array.isArray(labels) && labels.length > 0) {
            console.warn('GitHub returned 422 with labels; retrying without labels:', JSON.stringify(data));
            ({ response, data } = await postIssueRequest({
                owner,
                repo,
                token,
                title: safeTitle,
                body: safeBody,
                labels: []
            }));
        }

        if (!response.ok) {
            console.error(`GitHub API error (HTTP ${response.status}):`, JSON.stringify(data));
            return jsonResponse(response.status, {
                error: data.message || `GitHub API error (HTTP ${response.status})`,
                details: data
            });
        }

        return jsonResponse(201, {
            success: true,
            issue_number: data.number,
            issue_url: data.html_url
        });
    } catch (err) {
        console.error('Failed to contact GitHub API:', err);
        return jsonResponse(502, {
            error: `Failed to contact GitHub API: ${err.message}`
        });
    }
}

module.exports = {
    jsonResponse,
    parsePostRequest,
    extractContactEmail,
    createGitHubIssue
};
