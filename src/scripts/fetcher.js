import axios from 'axios';

const API_KEY = "INFORMATION_REDACTED";
const MODEL = "INFORMATION_REDACTED";
const URL = "INFORMATION_REDACTED";

export async function responseFetcher(userMessage) {
    var modMsg = 'The following message is a terms of service. \
                    From a scale of 0%-100%, judge if the message follows the conventional form of terms of service. \
                    Here are some key points to check: Does it specify user rules and responsibilities? \
                    Does it include legal and financial information about such as intellectual property and limitation of liability? \
                    Does it include terms on privacy, data protection, and termination? \
                    Also, identify and categorize green flags (safe contracts), yellow flags (obscure contracts), and \
                    red flags (critical contracts) within the terms of service. \
                    It is possible to not have any red flags identified, but try to include green flags and yellow flags. \
                    Also, do not include any markdown commands. Use hyphens instead of bullet points and do not boldface anything. \
                    Make sure to write the response concisely. \
                    Strictly write your response as the following template: \
                    This text is (your judged similarity percentage)% similar to a conventional Terms of Service (ToS) contract. \
                    Here is a specific breakdown: \
                    Red Flags ... \
                    Yellow Flags ... \
                    Green Flags ... \
                    Template ends here. Here is the provided ToS text: '

    modMsg += userMessage;

    try {
        const body = {
            "contents": [{ "parts": [{ "text": modMsg }] }]
        };

        const res = await axios.post(URL, body, {
            headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': API_KEY,
            }
        });

        const data = res.data;

        if (Array.isArray(data.candidates) && data.candidates.length > 0) {
            const candidate = data.candidates[0];
            if (candidate.content && candidate.content.parts && Array.isArray(candidate.content.parts)) {
                const responseText = candidate.content.parts.map(p => p.text).join('\n');
                // console.log('\n--- Gemini response ---\n');
                // console.log(responseText);
                return responseText;
            } else {
                throw new Error('Unexpected content format');
            }
        } else {
            throw new Error('Unexpected API response');
        }

    } catch (err) {
        // console.error('Request error:', err.message || err);
        throw err;
    }
}