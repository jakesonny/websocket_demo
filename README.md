# WebSocket Demo

NestJS + Socket.io + React + TypeScript를 사용한 웹소켓 학습용 예시 프로젝트입니다.

## Features

- **Echo Demo**: 메시지를 보내면 서버가 그대로 돌려주는 기본 통신 데모
- **Chat Demo**: 여러 클라이언트가 실시간으로 메시지를 주고받는 채팅 데모
- **실시간 접속자 수**: 채팅 데모에서 현재 접속 중인 사용자 수 표시

## Tech Stack

| 구분 | 기술 |
|------|------|
| Backend | NestJS, TypeScript, Socket.io |
| Frontend | React, TypeScript, Vite, Socket.io Client |

## Project Structure

```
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

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation & Run

**1. Backend**

```bash
cd backend
npm install
npm run start:dev
```

→ `http://localhost:3001`

**2. Frontend**

```bash
cd frontend
npm install
npm run dev
```

→ `http://localhost:5173`

브라우저에서 `http://localhost:5173` 접속 후 Echo 또는 채팅 데모를 선택하세요.

## Demo

### Echo
메시지를 입력해 전송하면 서버가 그대로 돌려줍니다. `emit` / `on` 이벤트 기반 1:1 통신 학습용.

### Chat
여러 브라우저 탭을 열어 실시간 메시지를 주고받습니다. 입장/퇴장 알림 및 현재 접속자 수 표시.

## WebSocket Concepts

- **Socket.io 연결**: `io(url)` 로 서버 연결, `@WebSocketGateway()` 로 서버 수락
- **emit / on**: `emit(event, data)` 전송, `on(event, callback)` 수신
- **NestJS Gateway**: `@SubscribeMessage()` 이벤트 수신, `client.emit()` / `server.emit()` / `client.broadcast.emit()` 전송
