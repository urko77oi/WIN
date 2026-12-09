/* Envía un formulario al endpoint configurado (PUBLIC_FORM_ENDPOINT) o, si no hay,
   prepara un correo con el mensaje ya escrito. Devuelve {ok, via}. Guarda una copia local. */
window.WDW_ENVIAR=async function(datos,endpoint,correo){
  try{const h=JSON.parse(localStorage.getItem('wdw-envios')||'[]');h.push(Object.assign({fecha:new Date().toISOString()},datos));localStorage.setItem('wdw-envios',JSON.stringify(h.slice(-20)))}catch(e){}
  if(endpoint){
    try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(datos)});
      if(r.ok)return{ok:true,via:'web'}}catch(e){}
  }
  const cuerpo=Object.entries(datos).map(([k,v])=>k+': '+(typeof v==='object'?JSON.stringify(v):v)).join('\n');
  const url='mailto:'+correo+'?subject='+encodeURIComponent(datos.asunto||'Nueva solicitud')+'&body='+encodeURIComponent(cuerpo);
  try{location.href=url}catch(e){}
  return{ok:false,via:'correo',url:url};
};
