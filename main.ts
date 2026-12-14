f=require('fs')
e=process.env
i=e.MAKEFUN_INPUT_DIR
n=f.readdirSync(i)[0]
f.writeFileSync(e.MAKEFUN_OUTPUT_DIR+'/'+n.replace(/in$/,'out'),(''+f.readFileSync(i+'/'+n)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))