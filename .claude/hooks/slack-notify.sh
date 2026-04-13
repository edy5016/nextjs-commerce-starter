#!/usr/bin/env bash
# Claude Code Hook - Slack 알림 전송 스크립트
# Notification(권한 요청) 및 Stop(작업 완료) 이벤트를 Slack으로 전송

# Webhook URL 없으면 조용히 종료
if [ -z "$SLACK_WEBHOOK_URL" ]; then
  exit 0
fi

# stdin에서 JSON을 읽어 Python으로 파싱 후 Slack 페이로드 생성
PAYLOAD=$(python -c "
import sys, json
from datetime import datetime

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(1)

event = data.get('hook_event_name', 'Unknown')
cwd = data.get('cwd', '')
session_id = data.get('session_id', '')[:8]
now = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

# 프로젝트명 추출 (경로의 마지막 폴더명)
project = cwd.replace('\\\\', '/').rstrip('/').split('/')[-1] if cwd else 'Unknown'

status_text = ''

if event == 'Notification':
    ntype = data.get('notification_type', '')
    message = data.get('message', '')
    title = data.get('title', '')

    if ntype == 'permission_prompt':
        emoji, header = ':lock:', '권한 요청'
        status_text = '승인 대기 중'
    elif ntype == 'idle_prompt':
        emoji, header = ':hourglass_flowing_sand:', '입력 대기'
        status_text = '입력 대기 중'
    else:
        emoji, header = ':bell:', title or '알림'
        status_text = '진행 중'

    # 메시지가 너무 길면 잘라내기
    if len(message) > 200:
        message = message[:200] + '...'

    slack_text = f'{emoji} *[{project}] {header}*\n>{message}'

elif event == 'Stop':
    slack_text = f':white_check_mark: *[{project}] 작업 완료*'
    status_text = '작업 종료'

else:
    sys.exit(0)

# 1. 상태 및 일시 추가
slack_text += f'\n\n• *상태*: {status_text}\n• *일시*: {now}'

# 2. 기존 로직 그대로 세션 아이디 추가
if session_id:
    slack_text += f'\n• *세션*: {session_id}'

print(json.dumps({'text': slack_text}))
")

# 페이로드가 있으면 Slack으로 전송
if [ -n "$PAYLOAD" ]; then
  curl -s -X POST \
    -H "Content-Type: application/json" \
    -d "$PAYLOAD" \
    "$SLACK_WEBHOOK_URL" > /dev/null 2>&1
fi

exit 0