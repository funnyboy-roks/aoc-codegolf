console.log(eval(fs.readFileSync(arguments[0],'utf8').split`,`.flatMap(x=>Array.from(([l,h]=x.split`-`,{length:h-l+1}),(_,i)=>(i=(i+ +l)+'',n=i.length/2,(i.substr(0,n)==i.substr(n))*i))).join`+`))
