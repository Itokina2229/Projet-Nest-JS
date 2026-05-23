import { Controller, Get, Param } from '@nestjs/common';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
    constructor (private readonly messageservice: MessagesService ) {}
       
@Get()
async getMessage(){
    const data= await this.messageservice.getMessage();

    return data;
}

@Get(':id')
async getid(@Param ('id') id :string){
    const data = await this.messageservice.getid(id);
    return data
}

}
