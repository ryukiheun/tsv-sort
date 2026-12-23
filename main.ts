import f from"fs"
let n=f.readdirSync("/input")[0],r=(f.readFileSync("/input/"+n)+"").split`\n`,k=x=>x.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop(),r.sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b)
f.writeFileSync("/output/"+n.slice(0,-2)+"out",r.join`\n`+"\n")
