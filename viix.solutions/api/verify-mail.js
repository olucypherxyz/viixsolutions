const {timingSafeEqual}=require('node:crypto');
module.exports=async function(req,res){
  res.setHeader('Cache-Control','no-store');
  const key=process.env.VIIX_VERIFY_RELAY;
  const given=Buffer.from(req.headers.authorization||'');
  const wanted=Buffer.from('Bearer '+key);
  if(!key||req.method!=='POST'||given.length!==wanted.length||!timingSafeEqual(given,wanted))return res.status(403).end();
  const {email,code,staff,product,token}=req.body||{};
  const demo=['Schools','Manufacturing','Both'].includes(product)&&/^[a-f0-9]{64}$/.test(token);
  if(typeof email!=='string'||!/^\S+@[^\s@]+$/.test(email)||!demo&&!/^\d{8}$/.test(code))return res.status(400).end();
  const from=process.env.CONTACT_FROM_EMAIL;
  if(!from||!process.env.RESEND_API_KEY)return res.status(503).end();
  const service=staff?'VIIX administration':'VIIX demonstrations';
  const link=product==='Both'?'Schools: https://demo-schools.viix.solutions/\nManufacturing: https://demo-manufacture.viix.solutions/':'https://demo-'+(product==='Schools'?'schools':'manufacture')+'.viix.solutions/';
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{
    Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'
  },body:JSON.stringify({from,to:[email],...(demo?{subject:'Explore VIIX '+(product==='Both'?'Schools and Manufacturing':product),text:'Open your VIIX demonstration:\n\n'+link+'\n\nUse this email address to request a verification code. Enter the code, accept the demonstration terms and choose any role. Never share your code. Ignore this email if you did not expect it.'}:{subject:service+' sign-in code',text:'Your '+service+' code is '+code+'. It expires in ten minutes. Enter it only on the VIIX page where you requested it. Never share it. If you did not request this, ignore this email.'})})});
  res.status(r.ok?204:502).end();
};
