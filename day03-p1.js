console.log(eval(fs.readFileSync(arguments[0],'utf8').trim(m=Math.max).split`\n`.map(l=>l[i=l.indexOf(m(...l.slice(0,-1)))]+m(...l.slice(i+1))).join`+`))
