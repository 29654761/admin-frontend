import * as CryptoJS from 'crypto-js'


const key = "rztaKGfcNEYK7XAh";
const iv  = "YZhiBCDH4Gn6SBxk";
const opts={
    iv:CryptoJS.enc.Utf8.parse(iv),
    mode:CryptoJS.mode.CBC,
    padding:CryptoJS.pad.Pkcs7
}


export function encrypt(data:Buffer):Buffer{
    const msg=CryptoJS.enc.Hex.parse(data.toString("hex"))
    const key1=CryptoJS.enc.Utf8.parse(key)
    const s =CryptoJS.AES.encrypt(msg,key1,opts).toString(CryptoJS.format.Hex)
    return Buffer.from(s,'hex')
}

export function decrypt(data:Buffer):Buffer{
    const key1=CryptoJS.enc.Utf8.parse(key)
    var r=CryptoJS.AES.decrypt(data.toString('base64'),key1,opts)
    return Buffer.from(r.toString(CryptoJS.enc.Hex),'hex');
}
