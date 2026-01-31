const ambilData=require('../data/reminder');

// const flatten = (arr) => arr.reduce((acc, val) => acc.concat(val), []);
const namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

function formatRecurrence(monthsJson, daysJson) {
    // Parse string JSON jika masih berupa string, jika sudah objek langsung pakai
    const months = typeof monthsJson === 'string' ? JSON.parse(monthsJson) : monthsJson;
    const days = typeof daysJson === 'string' ? JSON.parse(daysJson) : daysJson;

    if (!months.length || !days.length) return "Tanggal tidak diatur";

    // Ubah angka bulan jadi nama (dikurangi 1 karena array mulai dari 0)
    const teksBulan = months.map(m => namaBulan[m - 1]).join(', ');
    const teksTanggal = days.join(', ');

    return `Setiap tanggal ${teksTanggal} di bulan ${teksBulan}`;
}

function formatTanggalBiasa($tanggal){
const tglRaw = new Date($tanggal);

const tanggalRapi = tglRaw.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});
return tanggalRapi
}

const data=async(jabatan)=>{
    const data=await ambilData(jabatan);
    

    const message=data.map((item)=>{
        return `${item.title} ${item.specific_date?formatTanggalBiasa(item.specific_date):formatRecurrence(item.recurrence_months, item.recurrence_days)}`;
    })

if(message.length==0){
    return null;
}else{
    return message.join('\n');
}
    // const flattenMessage=message.join('\n');

    // // const result=flatten(data);
    // return flattenMessage;
}

// data('kpn').then((result)=>{
//     console.log(result);
// })
module.exports=data;