let pool=require('../db/satya-db');


async function ambilData(jabatan) {
    const hari_0 = new Date(); // Hari ini
const hari_1 = new Date(); hari_1.setDate(hari_0.getDate() + 1); // Besok
const hari_2 = new Date(); hari_2.setDate(hari_0.getDate() + 2); // Lusa

const data = {
    h0: { bln: hari_0.getMonth() + 1, tgl: hari_0.getDate() },
    h1: { bln: hari_1.getMonth() + 1, tgl: hari_1.getDate() },
    h2: { bln: hari_2.getMonth() + 1, tgl: hari_2.getDate() }
};
const sql = `
     SELECT *, 
CASE 
    -- HARI H
    WHEN specific_date = DATE_ADD(CURDATE(), INTERVAL 1 DAY) 
         OR (FIND_IN_SET(?, REPLACE(REPLACE(recurrence_months, '[', ''), ']', '')) 
             AND FIND_IN_SET(?, REPLACE(REPLACE(recurrence_days, '[', ''), ']', ''))) THEN 'HARI_H'
    -- H-1
    WHEN specific_date = DATE_ADD(CURDATE(), INTERVAL 2 DAY) 
         OR (FIND_IN_SET(?, REPLACE(REPLACE(recurrence_months, '[', ''), ']', '')) 
             AND FIND_IN_SET(?, REPLACE(REPLACE(recurrence_days, '[', ''), ']', ''))) THEN 'H_MIN_1'
    -- H-2 (Sesuaikan jika ingin H-3)
    WHEN specific_date = DATE_ADD(CURDATE(), INTERVAL 3 DAY) 
         OR (FIND_IN_SET(?, REPLACE(REPLACE(recurrence_months, '[', ''), ']', '')) 
             AND FIND_IN_SET(?, REPLACE(REPLACE(recurrence_days, '[', ''), ']', ''))) THEN 'H_MIN_2'
END as status_waktu
FROM reminders 
WHERE is_active = '1' 
AND kewenangan = ?
AND (
    specific_date IN (DATE_ADD(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY))
    OR 
    -- Logika Recurrence (Cek bulan dan hari sekaligus)
    (FIND_IN_SET(?, REPLACE(REPLACE(recurrence_months, '[', ''), ']', '')) AND FIND_IN_SET(?, REPLACE(REPLACE(recurrence_days, '[', ''), ']', '')))
    OR
    (FIND_IN_SET(?, REPLACE(REPLACE(recurrence_months, '[', ''), ']', '')) AND FIND_IN_SET(?, REPLACE(REPLACE(recurrence_days, '[', ''), ']', '')))
    OR
    (FIND_IN_SET(?, REPLACE(REPLACE(recurrence_months, '[', ''), ']', '')) AND FIND_IN_SET(?, REPLACE(REPLACE(recurrence_days, '[', ''), ']', '')))
)
    `;

    const params = [
    data.h0.bln, data.h0.tgl, // Untuk CASE HARI_H
    data.h1.bln, data.h1.tgl, // Untuk CASE H_MIN_1
    data.h2.bln, data.h2.tgl, // Untuk CASE H_MIN_2
    jabatan,
    data.h0.bln, data.h0.tgl, // Untuk WHERE H-0
    data.h1.bln, data.h1.tgl, // Untuk WHERE H-1
    data.h2.bln, data.h2.tgl  // Untuk WHERE H-2
];
    // Gunakan createPool (versi promise)
   try {
        // Sekarang Anda BISA menggunakan await tanpa error
        const [rows] = await pool.query(sql, params);
        // console.log(rows);

        return rows;
    } catch (err) {
        console.error("Ada error nih:", err);
    } 
}

ambilData('kpn').then((rows) => {
    console.log(rows);
});

module.exports=ambilData;