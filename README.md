# 웹소켓 데모 프로젝트

NestJS + Socket.io + React + TypeScript를 사용한 웹소켓 학습용 예시 프로젝트입니다.

## 기술 스택

| 구분 | 기술 |
|------|------|
| 백엔드 | NestJS, TypeScript, Socket.io |
| 프론트엔드 | React, TypeScript, Vite, Socket.io Client |

## 프로젝트 구조

```
웹소켓 데모/
├── backend/                 # NestJS 백엔드
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── app.gateway.ts   # WebSocket Gateway
│   └── package.json
├── frontend/                # React + Vite 프론트엔드
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx     # 메인 (데모 선택)
│   │   │   ├── Echo.tsx     # Echo 데모
│   │   │   └── Chat.tsx     # 채팅 데모
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## 실행 방법

### 1. 백엔드 실행

```bash
cd backend
npm install
npm run start:dev
```

백엔드 서버: `http://localhost:3001`

### 2. 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

프론트엔드: `http://localhost:5173`

브라우저에서 `http://localhost:5173` 접속 후 Echo 또는 채팅 데모를 선택하세요.

## 데모 구성

### Echo 데모
- 메시지를 입력해 전송하면 서버가 그대로 돌려줍니다.
- **학습 포인트:** `emit` / `on` 이벤트 기반 1:1 통신

### 채팅 데모
- 여러 브라우저 탭을 열어 실시간으로 메시지를 주고받습니다.
- **학습 포인트:** `io.emit`으로 모든 클라이언트에게 브로드캐스트, 입장/퇴장 알림

## 웹소켓 개념 정리

### Socket.io 연결
- 클라이언트: `io('http://localhost:3001')` 로 서버에 연결
- 서버: `@WebSocketGateway()` 데코레이터로 Gateway 정의, `handleConnection`에서 연결 수락

### emit / on
- `emit(event, data)`: 이벤트와 데이터 전송
- `on(event, callback)`: 해당 이벤트 수신 시 콜백 실행

### NestJS Gateway
- `@SubscribeMessage('event')`: 클라이언트 이벤트 수신
- `client.emit()`: 해당 클라이언트에게만 전송
- `this.server.emit()`: 연결된 모든 클라이언트에게 전송
- `client.broadcast.emit()`: 보낸 사람을 제외한 다른 클라이언트에게 전송
