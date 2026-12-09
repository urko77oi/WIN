import os,re,sys
root=sys.argv[1]
pages={'/':'index.html'}
for f in os.listdir(root):
    if f.endswith('.html'): pages['/'+f[:-5]]=f
for d in [x for x in os.listdir(root) if os.path.isdir(os.path.join(root,x)) and x not in ('plantillas','js','_astro','assets')]:
    for f in os.listdir(os.path.join(root,d)):
        if f.endswith('.html'): pages['/'+d+'/'+f[:-5]]=d+'/'+f
def fix(text,pre):
    def rep(m):
        a,path=m.group(1),m.group(2)
        base,sep,rest=re.match(r'([^?#]*)([?#]?)(.*)',path).groups()
        base=pages.get(base,base.lstrip('/'))
        return a+pre+base+sep+rest
    text=re.sub(r'''((?:href|src|data-src)=["'])(/(?!/)[^"']*)''',rep,text)
    return text.replace("'/plantillas/","'"+pre+"plantillas/")
for dp,_,fs in os.walk(root):
    rel_d=os.path.relpath(dp,root)
    if rel_d.startswith('plantillas') or rel_d.startswith('js'): continue
    for f in fs:
        p=os.path.join(dp,f); rel=os.path.relpath(p,root)
        s=open(p,encoding='utf-8',errors='surrogateescape').read() if f.endswith(('.html','.js','.css')) else None
        if s is None: continue
        if '_astro' in rel:
            n=s.replace('"/plantillas/','"plantillas/').replace("'/plantillas/","'plantillas/").replace('`/plantillas/','`plantillas/')
        elif f.endswith('.html'):
            n=fix(s,'../'*rel.count('/'))
        else: continue
        if n!=s: open(p,'w',encoding='utf-8',errors='surrogateescape').write(n)
