const db=require('../db/satya-db');
const numberFormatter=require('../repo/number_formatter');

const getContact=async(jabatan)=>{
    const [rows]=await db.query('SELECT * FROM pejabat WHERE jabatan=?',jabatan);
    return rows;
}

const contactKpn=async ()=>{
    const data=await getContact('kpn');
   const noHpRaw=data?.[0]?.no_hp;
   if(!noHpRaw){
       return null;
   }
    const number=await numberFormatter(noHpRaw);
    return number;
}
const contactWkpn=async ()=>{
    const data=await getContact('wkpn');
   const noHpRaw=data?.[0]?.no_hp;
   if(!noHpRaw){
       return null;
   }
    const number=await numberFormatter(noHpRaw);
    return number;
}
const contactSekretaris=async ()=>{
    const data=await getContact('sekretaris');
   const noHpRaw=data?.[0]?.no_hp;
   if(!noHpRaw){
       return null;
   }
    const number=await numberFormatter(noHpRaw);
    return number;
}
const contactPanitera=async ()=>{
    const data=await getContact('panitera');
    const noHpRaw=data?.[0]?.no_hp;
   if(!noHpRaw){
       return null;
   }
    const number=await numberFormatter(noHpRaw);
    return number;
}



module.exports={contactKpn,contactWkpn,contactSekretaris,contactPanitera};