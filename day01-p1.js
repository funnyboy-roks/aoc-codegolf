console.log(eval(fs.readFileSync(arguments[0],'utf8').trim(a=50).split`\n`.map(n=>!(a=(a+(n[0]<'M'?-1:1)*n.substr(1)+100)%100)).join`+`))
