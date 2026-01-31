require('dotenv').config();
const { Client,LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const cron=require('node-cron');
const data=require('./action/reminder');
const {contactKpn,contactWkpn,contactSekretaris,contactPanitera}=require('./data/contact');
const sendNotification=require('./action/send_notification');



const client = new Client({
    puppeteer: {
        headless: false,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    },
    authStrategy:new LocalAuth()
});


client.on('ready', () => {
    console.log('Client is ready!');
});

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});

client.on('message', msg => {
    console.log(msg.body);
    if (msg.body === '!ping') {
        msg.reply('pong');
    }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

async function jalankanAntrian() {
    await sendNotification('*', client, 'kpn');
    await delay(2000); // Tunggu 2 detik
    await sendNotification('10', client, 'wkpn');
    await delay(2000);
    await sendNotification('11', client, 'panitera');
    await delay(2000);
    await sendNotification('12', client, 'panitera');
}

jalankanAntrian();




client.initialize();
