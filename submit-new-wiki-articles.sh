#!/bin/bash

# IndexNow 提交脚本 - 提交新创建的百科文章

HOST="yongjichang.com"
KEY="30d99b2fcc4c41d49a3904f88b315cba"
KEY_LOCATION="https://${HOST}/${KEY}.txt"

# 新创建的百科文章 URL 列表
URLS=(
  "https://${HOST}/wiki-shadowsocks-history.html"
  "https://${HOST}/wiki-airport-runaway-warning.html"
  "https://${HOST}/wiki-streaming-unlock-guide.html"
  "https://${HOST}/wiki-speed-test-methods.html"
  "https://${HOST}/wiki-gfw-technical-analysis.html"
  "https://${HOST}/wiki-airport-security-guide.html"
)

API_ENDPOINT="https://api.indexnow.org/indexnow"

# 构建 JSON payload
JSON_PAYLOAD=$(cat <<EOFjson
{
  "host": "${HOST}",
  "key": "${KEY}",
  "keyLocation": "${KEY_LOCATION}",
  "urlList": [
$(printf '    "%s"' "${URLS[0]}")
$(for url in "${URLS[@]:1}"; do printf ',\n    "%s"' "$url"; done)
  ]
}
EOFjson
)

echo "📤 正在提交 6 篇新百科文章到 IndexNow..."
echo ""
echo "提交的 URL:"
for url in "${URLS[@]}"; do
  echo "  ✓ $url"
done
echo ""

# 发送请求
RESPONSE=$(curl -s -w "\n%{http_code}" -X POST \
  -H "Content-Type: application/json; charset=utf-8" \
  -d "$JSON_PAYLOAD" \
  "$API_ENDPOINT")

HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

echo "HTTP 状态码: $HTTP_CODE"
echo ""

case $HTTP_CODE in
  200)
    echo "✅ 提交成功！搜索引擎已收到通知"
    echo "Bing/Yandex 通常会在 24-48 小时内爬取这些页面"
    ;;
  202)
    echo "✅ 提交成功！请求已接受"
    ;;
  400)
    echo "❌ 请求格式错误"
    echo "$BODY"
    ;;
  403)
    echo "❌ 密钥验证失败"
    echo "请检查 IndexNow key 是否正确"
    ;;
  422)
    echo "❌ URL 格式错误"
    echo "$BODY"
    ;;
  429)
    echo "⚠️  请求过于频繁，请稍后再试"
    ;;
  *)
    echo "⚠️  未知响应: $HTTP_CODE"
    echo "$BODY"
    ;;
esac

echo ""
echo "💡 提示："
echo "1. 确保网站已部署这些新页面"
echo "2. IndexNow 支持 Bing 和 Yandex 搜索引擎"
echo "3. 可以在 Bing Webmaster Tools 查看收录状态"
