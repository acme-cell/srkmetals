import {NextResponse} from 'next/server';
export const runtime='nodejs';
const clean=(s,n=200)=>String(s||'').trim().slice(0,n);
export async function POST(request){
 let data;try{data=await request.json()}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}
 if(!data||typeof data!=='object')return NextResponse.json({error:'Invalid submission'},{status:400});
 if(data.website)return NextResponse.json({sent:true});
 const name=clean(data.name,100),company=clean(data.company,100),email=clean(data.email,150),phone=clean(data.phone,40),subject=clean(data.subject,150)||'Product enquiry',message=clean(data.message,5000);
 if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||message.length<10)return NextResponse.json({error:'Please provide a valid name, email and requirements.'},{status:422});
 const body=[`Name: ${name}`,`Company: ${company}`,`Email: ${email}`,`Phone: ${phone}`,`Subject: ${subject}`,'',message].join('\n');
 const mailto=`mailto:${process.env.ENQUIRY_EMAIL||'sales@srkmetals.com'}?subject=${encodeURIComponent('SRK Metals Enquiry: '+subject)}&body=${encodeURIComponent(body)}`;
 if(!process.env.RESEND_API_KEY)return NextResponse.json({sent:false,mailto});
 try{const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.ENQUIRY_FROM||'SRK Metals Website <onboarding@resend.dev>',to:[process.env.ENQUIRY_EMAIL||'sales@srkmetals.com'],reply_to:email,subject:`Website Enquiry: ${subject}`,text:body})});if(!r.ok){console.error('Email delivery failed',r.status);return NextResponse.json({error:'Email delivery failed; contact sales@srkmetals.com.'},{status:502})}return NextResponse.json({sent:true});}
 catch{ return NextResponse.json({error:'Email delivery unavailable; contact sales@srkmetals.com.'},{status:502})}
}
