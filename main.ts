const fs=require('fs'),{MAKEFUN_INPUT_DIR:input='/input',MAKEFUN_OUTPUT_DIR:output='/output'}=process.env,[file]=fs.readdirSync(input)
fs.writeFileSync(output+'/'+file.slice(0,-2)+'out',(fs.readFileSync(input+'/'+file)+'').replace(/([^\n\r])([^\n\r])|\n$/gu,'$2$1')+'\n')
