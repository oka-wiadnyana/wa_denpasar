const numberFormatter=async (number)=>{
// target from ex 081111111 to 628111111@c.us

    let formatted = number.replace(/\D/g, "");
    if (formatted.startsWith("0")) {
      formatted = "62" + formatted.substr(1);
    }
    if (!formatted.endsWith("@c.us")) {
      formatted += "@c.us";
    }
    return formatted
}

module.exports=numberFormatter;