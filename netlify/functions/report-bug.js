const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

async function sendNotificationEmail({ subject, text }) {
    const toEmail = process.env.NOTIFICATION_EMAIL || 'carbon.esgreports@gmail.com';
    if (process.env.RESEND_API_KEY) {
        try {
            await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    from: process.env.RESEND_FROM || 'Carbon ESG Notifications <onboarding@resend.dev>',
                    to: [toEmail],
                    subject,
                    text
                })
            });
        } catch (e) {
            console.error('Email dispatch error:', e);
        }
    }
}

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

    if (!title && !description && !markdown) {
        return {
            statusCode: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Missing required bug report fields (title, description)' })
        };
    }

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

    let rawTitle = (title || 'User Bug Report').trim();
    // Use ladybird emoji 🐞 for bug reports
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
        if (description) {
            sections.push(`### 🐞 Bug Description\n${description}`);
        }
        if (steps) {
            sections.push(`### Steps to Reproduce\n${steps}`);
        }
        if (severity) {
            sections.push(`### Severity\n**${severity.toUpperCase()}**`);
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
        sections.push(`\n---\n*Filed automatically via Carbon ESG Diagnostics Service.*`);
        finalBody = sections.join('\n\n');
    }

    const labels = ['bug', 'user-report', '🐞'];
    if (severity && typeof severity === 'string') {
        const cleanSev = severity.trim().toLowerCase();
        if (['low', 'medium', 'high', 'critical'].includes(cleanSev)) {
            labels.push(`severity: ${cleanSev}`);
        }
    }

    // Optional direct email notification if RESEND_API_KEY is configured
    await sendNotificationEmail({ subject: finalTitle, text: finalBody });

    try {
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues`, {
            method: 'POST',
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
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

