export class ToDoObject{
    constructor(id, name, explanation){
        this.id=id;
        this.name=name;
        this.explanation=explanation;
        this.isCompleted=false;
        this.createdAt=Date.now();
    }


getTimeAgo(){
    const diff=Date.now()-this.createdAt;
    if (diff>=86400000){
        return `${Math.floor(diff/86400000)} gün önce oluşturuldu.`

    } else {
        if (diff>3600000){
            return `${Math.floor(diff/3600000)} saat önce oluşturuldu.`
        }else{
                if (diff>60000){
                    return `${Math.floor(diff/60000)} dakika önce oluşturuldu.`
                    
                }
                else{
                    return `${Math.floor(diff/1000)} saniye önce oluşturuldu.`
                }
            
        }

    }

}
toggleComplete(){
    this.isCompleted = !this.isCompleted;
}

}