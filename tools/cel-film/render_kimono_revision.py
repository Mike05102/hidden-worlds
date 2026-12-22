from pathlib import Path
import subprocess as s,sys
dest=Path(sys.argv[1]);base=Path(sys.argv[2]); model=Path(sys.argv[3]);brush=Path(sys.argv[4])
font='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
vf=(
"[0:v]split=5[a0][a1][a2][a3][a4];"
"[a0]trim=start_frame=0:end_frame=40,settb=1/24,setpts=N[s0];"
"[1:v]fps=24,split=2[moda][modb];"
"[moda]trim=start_frame=66:end_frame=106,scale=480:-2,crop=480:720:0:0,setsar=1,eq=contrast=1.025:saturation=1.035:brightness=.015,settb=1/24,setpts=N[model1];"
"[2:v]fps=24,trim=start_frame=48:end_frame=88,scale=800:720:force_original_aspect_ratio=increase,crop=800:720:(iw-800)*.44:0,setsar=1,settb=1/24,setpts=N[brush];"
f"[brush][model1]hstack=inputs=2,drawtext=fontfile={font}:text='TRADITION':x=35:y=38:fontsize=51:fontcolor=white:shadowcolor=black@.85:shadowx=3:shadowy=3,settb=1/24,setpts=N[s1];"
"[a1]trim=start_frame=80:end_frame=520,settb=1/24,setpts=N[s2];"
"[a2]trim=start_frame=520:end_frame=560,settb=1/24,setpts=N,crop=426:720:0:0[l];"
"[a3]trim=start_frame=520:end_frame=560,settb=1/24,setpts=N,crop=426:720:854:0[r];"
"[a4]trim=start_frame=520:end_frame=560,settb=1/24,setpts=N,crop=1280:204:0:258[title];"
"[modb]trim=start_frame=228:end_frame=268,scale=428:-2,crop=428:720:0:0,setsar=1,eq=contrast=1.025:saturation=1.035:brightness=.015,settb=1/24,setpts=N[m];"
"[l][m][r]hstack=inputs=3[s3raw];[s3raw][title]overlay=0:258[s3];"
"[s0][s1][s2][s3]concat=n=4:v=1:a=0,settb=1/24,setpts=N[v]")
args=['ffmpeg','-v','error','-y','-i',str(base),'-i',str(model),'-i',str(brush),'-filter_complex_threads','1','-filter_complex',vf,'-map','[v]','-map','0:a:0','-frames:v','560','-r','24','-fps_mode','cfr','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-maxrate','2800k','-bufsize','5600k','-threads','3','-c:a','copy','-movflags','+faststart',str(dest/'world-people-rock.mp4')]
s.run(args,check=True)
# Independently chosen frame: actual art and a separate time in the model source.
vf='[0:v]scale=800:720:force_original_aspect_ratio=increase,crop=800:720:(iw-800)*.44:0,setsar=1[a];[1:v]scale=480:-2,crop=480:720:0:0,setsar=1,eq=contrast=1.025:saturation=1.035:brightness=.015[b];[a][b]hstack=inputs=2[v]'
s.run(['ffmpeg','-v','error','-y','-ss','19','-i',str(brush),'-ss','12','-i',str(model),'-filter_complex_threads','1','-filter_complex',vf,'-map','[v]','-frames:v','1','-c:v','libwebp','-quality','90',str(dest/'world-people-rock-poster.webp')],check=True)
