const monev=require('./reminder');
const{contactKpn,contactWkpn,contactSekretaris,contactPanitera}=require('../data/contact');
const cron=require('node-cron');

const send_notification=async(hour,client,jabatan)=>{
    let number;
    if(jabatan=='kpn'){
         number=await contactKpn();
    }else if(jabatan=='wkpn'){
         number=await contactWkpn();
    }else if(jabatan=='panitera'){
         number=await contactPanitera();
    }else if(jabatan=='sekretaris'){
         number=await contactSekretaris();
    }else{
         number=await contactKpn();
    }
   
    
    if(number ){
        
        cron.schedule(`* ${hour} * * *`, () => {
        console.log("Send Notification")

        let message=monev(jabatan);
        // message.then(response => {
        //     console.log(response!='null' && response!='' && response!=null);
        //     // client.sendMessage(number, response);
        //     // client.sendMessage("6285142703480@c.us", response);
        //     // console.log(response)
        // })
        // // console.log(message);
        // return;
   
    
        message.then(response => {
            if(response=='null' || response=='' || response==null){
                console.log('message not found');
                return;
            }
            console.log(response);
            client.sendMessage(number, response);
            // client.sendMessage("6285142703480@c.us", response);
            // console.log(response)
        })
      });
    }else {
        console.log('number not found or message not found');
    }

}
send_notification('08','6285142703480@c.us','kpn').then((result)=>{
    console.log(result);
});

module.exports=send_notification;