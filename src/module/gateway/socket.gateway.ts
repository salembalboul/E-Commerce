import { OnGatewayConnection, OnGatewayDisconnect, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Types } from "mongoose";
import { Server } from "socket.io";


@WebSocketGateway(80, { namespace: '/socket',
    cors:{
        origin:"*" }
 })

//implements OnGatewayConnection,OnGatewayDisconnect

export class SocketGateway {
       constructor(){}
 
    @WebSocketServer()
    private io:Server

    handelProductQuantityChange(productId: Types.ObjectId | string, quantity: number) {
        this.io.emit("handelProductQuantityChange",{productId,quantity})
    }
    
}
