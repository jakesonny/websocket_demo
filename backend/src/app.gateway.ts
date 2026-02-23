import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import type { Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: ['http://localhost:5173', 'http://localhost:3000'] },
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private chatSocketIds = new Set<string>();

  handleConnection(client: Socket) {
    console.log('클라이언트 연결됨:', client.id);
  }

  handleDisconnect(client: Socket & { nickname?: string }) {
    if (this.chatSocketIds.has(client.id)) {
      this.chatSocketIds.delete(client.id);
      this.server.emit('user-count', this.chatSocketIds.size);
    }
    if (client.nickname) {
      this.server.emit('user-left', client.nickname);
    }
    console.log('클라이언트 연결 끊김:', client.id);
  }

  @SubscribeMessage('enter-chat')
  handleEnterChat(client: Socket) {
    this.chatSocketIds.add(client.id);
    this.server.emit('user-count', this.chatSocketIds.size);
  }

  @SubscribeMessage('leave-chat')
  handleLeaveChat(client: Socket) {
    this.chatSocketIds.delete(client.id);
    this.server.emit('user-count', this.chatSocketIds.size);
  }

  @SubscribeMessage('echo')
  handleEcho(client: Socket, message: string) {
    client.emit('echo-response', message);
  }

  @SubscribeMessage('chat-message')
  handleChatMessage(client: Socket, data: { nickname: string; message: string }) {
    this.server.emit('chat-message', data);
  }

  @SubscribeMessage('user-joined')
  handleUserJoined(client: Socket & { nickname?: string }, nickname: string) {
    client.nickname = nickname;
    client.broadcast.emit('user-joined', nickname);
  }
}
