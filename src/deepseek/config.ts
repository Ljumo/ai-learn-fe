import config from '../config'

export default {
    api_key: config.api_key,
    endpoint: 'https://api.deepseek.com/chat/completions',
    headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.api_key}`
    },
    payload: {
        model: 'deepseek-chat',
        messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: "你好 Deepseek" }
        ],
        stream: false,
    }
}