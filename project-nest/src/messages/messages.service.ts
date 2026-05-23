import { Injectable } from '@nestjs/common';

@Injectable()
export class MessagesService {
  
        async getMessage() : Promise<string>{
            console.log("MEssage envoyé")
            return "poulet"
        }

        async getid(id : string){
            console.log(' Id de utilisateur est ' , id)
            return ` l' id est ${id}`
        }

}

