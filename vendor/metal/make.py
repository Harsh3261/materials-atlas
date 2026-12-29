"""Renders the metal surfaces used by the Atlas look. Every surface is procedural: no photos."""
import numpy as np, os, sys
from scipy.ndimage import gaussian_filter as G
from PIL import Image
W,H=960,170; O=os.path.dirname(os.path.abspath(__file__))+'/'; os.makedirs(O,exist_ok=True)
def nz(seed,s,w=W,h=H):
    r=np.random.default_rng(seed); p=int(3*max(s if isinstance(s,tuple) else (s,s)))+4; p=min(p,260)
    a=G(r.standard_normal((h+2*p,w+2*p)),s)[p:-p,p:-p]; return (a-a.mean())/a.std()
X,Y=np.meshgrid(np.linspace(0,1,W),np.linspace(0,1,H))
sm=lambda e0,e1,x:(lambda t:t*t*(3-2*t))(np.clip((x-e0)/(e1-e0),0,1))
def brushed(seed,amp=1.):           # lengthwise brushing: long fine streaks
    return amp*(.55*nz(seed,(.45,90))+.35*nz(seed+1,(.8,28))+.25*nz(seed+2,(.4,9)))
def bands(*b):                      # brushed metal throws its highlight across the grain
    x=X+.10*(Y-.5); return sum(a*np.exp(-((x-c)/w)**2) for c,w,a in b)
def ramp(t,stops):
    t=np.clip(t,0,1); xs=[s[0] for s in stops]; cs=np.array([[int(s[1][i:i+2],16) for i in(1,3,5)] for s in stops],float)
    return np.stack([np.interp(t,xs,cs[:,k]) for k in range(3)],-1)
def mix(a,b,m): return a*(1-m[...,None])+b*m[...,None]
# Grading. Polished metal runs from near black to near white; a flat mid-tone reads as painted card. Each surface is set to a target
# middle brightness (linear light), given more contrast and colour, and its brightest parts are rolled off so white text still reads.
# Highlights lose colour as they brighten, as they do on real metal; without that they look like paint.
#        middle, contrast, colour, ceiling
GRADE={'carbon':(.072,1.55,.98,.34),'turned':(.100,1.50,1.0,.32),'alloy':(.042,1.30,.92,.19),'temperbrown':(.068,1.50,.95,.32),'castiron':(.046,1.40,1.0,.22),
 'caststeel':(.080,1.40,1.05,.30),'stainless':(.100,1.55,1.0,.32),'ph':(.080,1.55,1.05,.36),'aluminium':(.108,1.50,1.05,.34),'castalu':(.085,1.40,1.05,.28),
 'copper':(.085,1.60,.88,.32),'plate':(.044,1.50,1.20,.24),'forged':(.046,1.45,1.0,.26),'honed':(.075,1.55,1.05,.36),'zinc':(.080,1.50,.95,.30),
 'cherry':(.044,1.25,.94,.22),'casehard':(.066,1.45,1.05,.30),'wire':(.085,1.35,.88,.36),'nameplate':(.062,1.60,.98,.40)}
GLOW=('alloy','forged','cherry')   # hot metal gives off its own colour, so it keeps it
def grade(n,img):
    if n not in GRADE: return img
    mid,con,sat,top=GRADE[n]; c=np.clip(img,0,255)/255.; c=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
    L=c@np.array([.2126,.7152,.0722]); l=np.log(L+.002); T=np.exp((l-np.median(l))*con+np.log(mid))
    T=np.where(T>top*.55,top*.55+top*.45*np.tanh((T-top*.55)/(top*.45)),T)
    c=c*(T/(L+1e-4))[...,None]; g=T[...,None]; hi=np.clip((g/top-.35)/.65,0,1); c=np.clip(g+(c-g)*sat*(1-(.05 if n in GLOW else .42)*hi),0,1)
    if n=='carbon': c[...,1]=np.clip(c[...,1]*1.09,0,1)   # keeps the shaded side steel blue, never indigo
    return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)*255
def save(n,img,q=84):
    img=grade(n,img)
    Image.fromarray(np.clip(img+np.random.default_rng(9).normal(0,.7,(H,W,1)),0,255).astype('uint8')).save(O+n+'.webp',quality=q,method=6)
S={}
# Carbon steel: tempered blue, bright straw-brown just before the blue at the far end
t=.40+.055*brushed(1)+bands((.30,.16,.26),(.74,.10,.16)); blue=ramp(t,[(0,'#08131d'),(.4,'#17344b'),(.75,'#2f5f83'),(1,'#7fb0cf')])
S['carbon']=mix(blue,ramp(t,[(0,'#160d07'),(.4,'#4a2c19'),(.8,'#93603b'),(1,'#d3a27c')]),sm(.90,1.02,X+.03*nz(4,(30,40))*.4))
# Free-machining: bright turned bar, fine tool marks round the bar
t=.36+.05*nz(11,(60,.7))+.03*nz(12,(30,2.2))+bands((.26,.15,.24),(.70,.13,.2)); S['turned']=ramp(t,[(0,'#0e0f10'),(.4,'#3c3e40'),(.75,'#707477'),(1,'#c6cacc')])
# Alloy: bar end at hardening heat, scale still on the cool end
h=sm(.30,1.05,X+.035*nz(21,(18,30))); sc=nz(22,2.2)*.5+nz(23,7)*.5
cool=ramp(.36+.10*sc,[(0,'#0b0807'),(.5,'#2a1d18'),(1,'#5a4237')]); hot=ramp(.45+.10*nz(24,(6,24))-.10*np.abs(Y-.42)*2,[(0,'#5e1a07'),(.45,'#a83d0f'),(.75,'#cf5a18'),(1,'#f0924a')])
S['alloy']=mix(cool,hot,h*(.88+.12*np.clip(.5+sc*.4,0,1)))
# GB/T alloy: bronze-brown temper colour
t=.40+.055*brushed(31)+bands((.34,.17,.25),(.80,.09,.15)); S['temperbrown']=ramp(t,[(0,'#120a07'),(.4,'#4b2519'),(.75,'#85492f'),(1,'#d39a78')])
# Cast iron: sand-cast skin
g=.5*nz(41,.9)+.6*nz(42,2.4)+.4*nz(43,9); d=np.gradient(G(g,.6),axis=0)+np.gradient(G(g,.6),axis=1); d/=d.std()
S['castiron']=ramp(.34+.085*d+.05*nz(44,40)+.10*bands((.3,.3,1)),[(0,'#0b0a0a'),(.4,'#302e2d'),(.75,'#5b5755'),(1,'#96908c')])
g=.7*nz(45,.7)+.5*nz(46,1.8); d=np.gradient(G(g,.5),axis=0)+np.gradient(G(g,.5),axis=1); d/=d.std()
S['caststeel']=ramp(.40+.075*d+.05*nz(47,50)+.12*bands((.4,.3,1)),[(0,'#100e0c'),(.4,'#433b34'),(.75,'#756a60'),(1,'#b5a89c')])
# Stainless: satin finish, cool
t=.37+.05*brushed(51)+bands((.24,.13,.30),(.66,.17,.22),(.93,.06,.12)); S['stainless']=ramp(t,[(0,'#0c1415'),(.4,'#33484a'),(.75,'#6a8788'),(1,'#d6e6e4')])
# PH stainless: satin with the smoky tint that ageing leaves
S['ph']=mix(ramp(t,[(0,'#0a1217'),(.4,'#24414f'),(.75,'#4d7a8c'),(1,'#bfdbe4')]),ramp(t,[(0,'#130e0a'),(.4,'#4d3a2c'),(.75,'#8b6d55'),(1,'#dcc3ab')]),sm(.45,1.0,X+.05*nz(53,(20,60)))*.85)
# Aluminium: extruded, die lines, silver-blue
t=.38+.045*(.8*nz(61,(.7,300))+.4*nz(62,(.4,120)))+bands((.30,.2,.26),(.78,.12,.2)); S['aluminium']=ramp(t,[(0,'#141a20'),(.4,'#3f4d5a'),(.75,'#768898'),(1,'#e3ebf2')])
g=.6*nz(63,.8)+.5*nz(64,2.6); d=np.gradient(G(g,.5),axis=0)+np.gradient(G(g,.5),axis=1); d/=d.std()
S['castalu']=ramp(.34+.07*d+.05*nz(65,40)+.12*bands((.35,.3,1)),[(0,'#13171b'),(.4,'#434c54'),(.75,'#747f88'),(1,'#c3ccd3')])
# Copper alloy: polished
t=.37+.04*brushed(71)+bands((.28,.12,.34),(.62,.10,.14),(.86,.08,.2)); S['copper']=ramp(t,[(0,'#1d0a04'),(.38,'#6e2e14'),(.7,'#ad5a30'),(1,'#ffcfa8')])
# Plate: blue-grey mill scale, a few places where it has lifted
m=.6*nz(81,(5,14))+.5*nz(82,(1.6,4))+.35*nz(83,(20,60)); base=ramp(.40+.075*m,[(0,'#0a0e13'),(.4,'#25313c'),(.75,'#465867'),(1,'#7f93a2')])
S['plate']=mix(base,ramp(.45+.1*nz(84,1.2),[(0,'#2c130a'),(.5,'#6a341c'),(1,'#a65f38')]),np.clip((nz(85,(5,16))+.3*nz(86,(2,5))-2.0)*.8,0,.5))
# Forgings: hot-forged scale over red heat
m=.55*nz(91,(9,26))+.35*nz(92,(3,8))+.22*nz(93,1.3)
S['forged']=mix(ramp(.38+.085*m+.10*bands((.35,.25,1)),[(0,'#0f0706'),(.4,'#3d1c14'),(.75,'#7d3b26'),(1,'#bd6c49')]),ramp(.42+.09*m,[(0,'#3a0f06'),(.5,'#8a2f12'),(1,'#d5662c')]),sm(.62,1.15,X+.05*nz(94,(16,40)))*.75)
# Tube: honed bore, crossed at about 30 degrees to the bore's circumference
def cross(seed,a):
    r=np.random.default_rng(seed); u=np.arange(W)[None,:]*np.sin(a)+np.arange(H)[:,None]*np.cos(a); L=G(r.standard_normal(4000),.75)+.6*G(r.standard_normal(4000),3)*2; L/=L.std(); return np.interp(u+1200,np.arange(4000),L)
c=np.maximum(cross(101,np.deg2rad(58)),cross(102,np.deg2rad(-58))); c=(c-c.mean())/c.std()
t=.36+.075*c+bands((.30,.17,.24),(.72,.14,.2)); S['honed']=ramp(t,[(0,'#090f10'),(.4,'#243639'),(.75,'#526a6d'),(1,'#b4c8c8')])
# Fasteners: yellow-chromate zinc, held to bronze, faint green and rose shift
t=.42+.025*nz(111,(1.2,8))+.045*brushed(112)+bands((.28,.13,.25),(.7,.12,.2)); b=ramp(t-.03,[(0,'#150d08'),(.4,'#533725'),(.75,'#8f6346'),(1,'#e0b998')]); sh=nz(113,(40,90))
b[...,1]+=np.clip(sh,0,2)*1.5; b[...,0]+=np.clip(-sh,0,2)*5; S['zinc']=b
# Tool steel: cherry red at hardening heat
h=1-np.clip(((X-.70)/.62)**2+((Y-.5)/1.5)**2,0,1); m=nz(121,(7,22))
S['cherry']=ramp(.10+.62*h+.05*m+.03*nz(122,1.5),[(0,'#0f0505'),(.35,'#3e0c0d'),(.65,'#7d1917'),(1,'#c23a22')])
# Case-hardening steel: colour case hardening, blue and brown mottle
a=nz(131,(15,40))+.40*nz(132,(6,15)); b=nz(133,(16,44))+.35*nz(134,(6,16)); L=.35+.045*nz(135,(4,14))+.02*brushed(136)+.10*bands((.35,.3,1))
bl=ramp(L,[(0,'#07131c'),(.4,'#1d4258'),(.8,'#4d86a0'),(1,'#a5d0dc')]); br=ramp(L,[(0,'#1a0d06'),(.4,'#5c361d'),(.8,'#a06c43'),(1,'#dcb48c')]); gr=ramp(L,[(0,'#10110f'),(.4,'#3f4642'),(.8,'#7b847c'),(1,'#c5cdc4')])
S['casehard']=mix(mix(bl,br,sm(-.7,1.0,a)),gr,sm(.2,1.7,b)*.7)
for n,i in S.items(): save(n,i)
# Nameplate: polished steel heated at one end, so the oxide colours run across it
W2,H2=1200,330; W,H=W2,H2; X,Y=np.meshgrid(np.linspace(0,1,W),np.linspace(0,1,H))
def nzb(s,sg): return nz(s,sg,W,H)
st=.5*nzb(201,(.45,140))+.35*nzb(202,(.9,40))+.25*nzb(203,(.4,10)); t=.36+.05*st+bands((.20,.13,.20),(.47,.09,.13),(.80,.12,.17))
steel=ramp(t,[(0,'#080a0b'),(.4,'#2a3033'),(.75,'#5d686c'),(1,'#c3cdd0')]); teal=ramp(t,[(0,'#041112'),(.4,'#0f4147'),(.75,'#2c7a7f'),(1,'#9fd6d2')]); bluec=ramp(t,[(0,'#06111b'),(.4,'#16405d'),(.75,'#33749b'),(1,'#a3d0ea')])
bron=ramp(t,[(0,'#150b05'),(.4,'#5a341c'),(.75,'#a06639'),(1,'#edbf95')]); ember=ramp(t+.04,[(0,'#1c0803'),(.4,'#7f2d10'),(.75,'#c4551f'),(1,'#ffbd86')]); red=ramp(t,[(0,'#160505'),(.4,'#521210'),(.75,'#8f2a1c'),(1,'#e0835c')])
x=X+.10*(Y-.5)+.006*nzb(204,(70,90)); im=steel
for a,b,c,k in [(.10,.42,teal,.72),(.26,.52,bluec,.80),(.46,.70,bron,.95),(.66,.92,ember,.92),(.90,1.10,red,.9)]: im=mix(im,c,sm(a,b,x)*k)
im=im*(.80+.10*np.cos((Y-.32)*3.0))[...,None]
save('nameplate',im,80)
n=np.random.default_rng(5).standard_normal((120,120)); g=np.zeros((120,120,2),'uint8'); g[...,0]=np.where(n>0,255,0); g[...,1]=np.clip(np.abs(n)*4.5,0,14).astype('uint8'); Image.fromarray(g,'LA').save(O+'grain.png',optimize=True)
print(sum(os.path.getsize(O+f) for f in os.listdir(O))//1024,'KB',len(os.listdir(O)))

# Welding wire: copper-coated wire wound on a spool
W,H=960,170; X,Y=np.meshgrid(np.linspace(0,1,W),np.linspace(0,1,H)); d=np.arange(W)[None,:]+.10*np.arange(H)[:,None]+1.2*nz(141,(40,60)); p=(d%11)/11
t=.10+.62*np.sin(np.pi*p)**.8+.05*nz(142,(30,1.5))+bands((.30,.16,.16),(.74,.12,.12))-.10*(np.floor(d/11)%7==3)
save('wire',ramp(t*.82,[(0,'#120704'),(.4,'#5a2613'),(.75,'#a8593a'),(1,'#f3bb98')]))
