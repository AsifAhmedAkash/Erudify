// Run: node tools/bundle.js  -> dist/single-file.html (css + all scripts inlined, for quick sharing or previews)
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');let h=fs.readFileSync(path.join(root,'index.html'),'utf8');
h=h.replace(/<link rel="stylesheet" href="([^"]+)">/,(m,f)=>'<style>\n'+fs.readFileSync(path.join(root,f),'utf8')+'</style>');
h=h.replace(/<script src="([^"]+)"><\/script>/g,(m,f)=>'<script>\n'+fs.readFileSync(path.join(root,f),'utf8')+'\n</script>');
fs.mkdirSync(path.join(root,'dist'),{recursive:true});fs.writeFileSync(path.join(root,'dist','single-file.html'),h);console.log('dist/single-file.html written');
