#!/usr/bin/env node
// 用法：node scripts/notify-telegram.mjs "<消息>"
// 读环境变量 TELEGRAM_BOT_TOKEN 和 TELEGRAM_CHAT_ID，调用 Bot API sendMessage。不打印 token。
const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
const text = process.argv.slice(2).join(' ').trim();

function scrub(s) {
  return token ? String(s).split(token).join('***') : String(s);
}

if (!text) {
  console.error('用法：node scripts/notify-telegram.mjs "<消息>"');
  process.exit(2);
}
if (!token || !chatId) {
  console.error('没有配置 Telegram：请设置环境变量 TELEGRAM_BOT_TOKEN 和 TELEGRAM_CHAT_ID。消息未发送。');
  process.exit(3);
}

try {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4000), disable_web_page_preview: true }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    console.error(`Telegram 发送失败：HTTP ${res.status} ${scrub(data.description ?? '')}`);
    process.exit(1);
  }
  console.log('已发送到 Telegram');
} catch (err) {
  console.error(`Telegram 发送失败：${scrub(err.message)}`);
  process.exit(1);
}
