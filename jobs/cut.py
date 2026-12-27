"""Puts the footage in a phone on a 1080 x 1920 page with captions. Usage: cut.py client|business <folder>"""
import sys,json,subprocess,os
from PIL import Image,ImageDraw,ImageFont
WHO,D=sys.argv[1:3];d=json.load(open(f'{D}/{WHO}.json'));W,H=1080,1920;PW,PH=780,1560;PX,PY=(W-PW)//2,306;R=62
def font(z,w):
    p=f'{D}/dm.ttf';f=ImageFont.truetype(p,z)
    try: f.set_variation_by_axes([14,w])
    except Exception:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f
bg=Image.new('RGB',(W,H),'#0a0a0f');ov=Image.new('RGBA',(W,H),(0,0,0,0));m=Image.new('L',(W*2,H*2),255);ImageDraw.Draw(m).rounded_rectangle((PX*2,PY*2,(PX+PW)*2,(PY+PH)*2),R*2,fill=0);m=m.resize((W,H),Image.LANCZOS)
face=Image.new('RGBA',(W,H),'#0a0a0f');q=ImageDraw.Draw(face);q.rounded_rectangle((PX-12,PY-12,PX+PW+12,PY+PH+12),R+12,outline='#3a3a44',width=4);face.putalpha(m);face.save(f'{D}/frame.png')
C=d['caps'];ins=[];fl=[];prev='[base]'
for i,(t,a,s) in enumerate(C):
    e=C[i+1][0] if i+1<len(C) else d['end'];im=Image.new('RGBA',(W,290),(0,0,0,0));q=ImageDraw.Draw(im);z=68
    while q.textlength(a,font=font(z,800))>W-110: z-=2
    q.text((W/2,112),a,font=font(z,800),fill='white',anchor='mm');zz=38
    while q.textlength(s,font=font(zz,500))>W-110: zz-=1
    q.text((W/2,192),s,font=font(zz,500),fill='#b9b9c4',anchor='mm');f=f'{D}/{WHO}_c{i}.png';im.save(f)
    ins+=['-loop','1','-t',f'{e-t:.3f}','-framerate','30','-i',f];n=i+2
    fl.append(f"[{n}:v]format=rgba,fade=in:st=0:d=0.25:alpha=1,fade=out:st={max(0.3,e-t-.2):.3f}:d=0.2:alpha=1,setpts=PTS+{t:.3f}/TB[c{i}];{prev}[c{i}]overlay=0:10:eof_action=pass[v{i}]");prev=f'[v{i}]'
fc=f"[0:v]fps=30,scale={PW}:{PH}:flags=lanczos,pad={W}:{H}:{PX}:{PY}:color=0x0a0a0f[p];[p][1:v]overlay=0:0[base];"+';'.join(fl)
r=subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{D}/{WHO}.txt','-i',f'{D}/frame.png',*ins,'-filter_complex',fc,'-map',prev,'-t',f"{d['end']:.3f}",'-r','30','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',f'{D}/{WHO}.tmp.mp4'])
if r.returncode: raise SystemExit(1)
os.replace(f'{D}/{WHO}.tmp.mp4',f'{D}/mukoto-{WHO}-demo.mp4');print('done',WHO,os.path.getsize(f'{D}/mukoto-{WHO}-demo.mp4')//1024,'KB',d['end'])
