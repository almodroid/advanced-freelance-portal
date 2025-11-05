import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagesService } from './messages.service';

@WebSocketGateway({
  cors: {
    origin: process.env.WEB_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class MessagesGateway {
  @WebSocketServer()
  server: Server;

  constructor(private messagesService: MessagesService) {}

  @SubscribeMessage('join-project')
  handleJoinProject(@MessageBody() projectId: string, @ConnectedSocket() client: Socket) {
    client.join(`project:${projectId}`);
    return { event: 'joined-project', data: projectId };
  }

  @SubscribeMessage('leave-project')
  handleLeaveProject(@MessageBody() projectId: string, @ConnectedSocket() client: Socket) {
    client.leave(`project:${projectId}`);
    return { event: 'left-project', data: projectId };
  }

  @SubscribeMessage('send-message')
  async handleMessage(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    const message = await this.messagesService.create(data.senderId, {
      content: data.content,
      projectId: data.projectId,
      type: data.type || 'TEXT',
    });

    this.server.to(`project:${data.projectId}`).emit('new-message', message);

    return { event: 'message-sent', data: message };
  }

  @SubscribeMessage('typing')
  handleTyping(@MessageBody() data: any) {
    this.server.to(`project:${data.projectId}`).emit('user-typing', {
      userId: data.userId,
      userName: data.userName,
    });
  }
}
