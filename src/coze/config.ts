import config from '../config'

export default {
    api_key: config.api_key,
    endpoint: 'https://api.coze.cn/open_api/v2/chat',
    headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.secret_token}`
    },
    payload: { bot_id: config.bot_id, user: 'yvo', query: '你好', chat_history: [], stream: false, custom_variables: { prompt: "你是一个AI助手" } }
}