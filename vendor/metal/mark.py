# Materials Atlas mark: a machined steel unit cell, lit from the top left, with copper face-centre atoms.
T=(512,150);UR=(826,331);LR=(826,693);B=(512,874);LL=(198,693);UL=(198,331);C=(512,512)
P=lambda *pts:' '.join('%d,%d'%p for p in pts)
def defs(p='mk'):
    return f'''<defs>
<linearGradient id="{p}T" gradientUnits="userSpaceOnUse" x1="300" y1="200" x2="700" y2="480"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#DCE2E8"/><stop offset="1" stop-color="#A9B4BF"/></linearGradient>
<linearGradient id="{p}L" gradientUnits="userSpaceOnUse" x1="230" y1="360" x2="470" y2="860"><stop offset="0" stop-color="#93A0AD"/><stop offset="1" stop-color="#3B4550"/></linearGradient>
<linearGradient id="{p}R" gradientUnits="userSpaceOnUse" x1="800" y1="360" x2="540" y2="860"><stop offset="0" stop-color="#547A99"/><stop offset=".55" stop-color="#27394B"/><stop offset="1" stop-color="#111922"/></linearGradient>
<radialGradient id="{p}Cu" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#FFEBDA"/><stop offset=".3" stop-color="#F3A677"/><stop offset=".68" stop-color="#C05E2B"/><stop offset="1" stop-color="#63240C"/></radialGradient>
<radialGradient id="{p}St" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#C9D1D9"/><stop offset="1" stop-color="#5E6975"/></radialGradient>
<linearGradient id="{p}Sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF" stop-opacity=".0"/><stop offset=".5" stop-color="#FFF" stop-opacity=".55"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></linearGradient>
<filter id="{p}B" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="{p}b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>'''
def body(p='mk',ground=True):
    o=[]
    if ground:o.append(f'<ellipse cx="512" cy="892" rx="300" ry="50" fill="#000" opacity=".6" filter="url(#{p}B)"/>')
    o.append(f'<polygon points="{P(T,UR,C,UL)}" fill="url(#{p}T)"/>')
    o.append(f'<polygon points="{P(UL,C,B,LL)}" fill="url(#{p}L)"/>')
    o.append(f'<polygon points="{P(C,UR,LR,B)}" fill="url(#{p}R)"/>')
    # sheen across the top face, and a soft one down the left face
    o.append(f'<polygon points="{P((430,197),(512,150),(826,331),(744,378))}" fill="url(#{p}Sh)" opacity=".5"/>')
    o.append(f'<polygon points="{P((198,331),(270,372),(270,734),(198,693))}" fill="#FFF" opacity=".10"/>')
    # near edges catch the light; silhouette keeps the cube off a dark ground
    o.append(f'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="{P(T,UR,LR,B,LL,UL)}" stroke="#E9EEF3" stroke-opacity=".5" stroke-width="7"/><path d="M512,512 L198,331 M512,512 L826,331" stroke="#FFFFFF" stroke-opacity=".95" stroke-width="10"/><path d="M512,512 L512,874" stroke="#DDE6EE" stroke-opacity=".8" stroke-width="9"/></g>')
    # face-centre atoms: copper balls half set into each face, with a contact shadow
    for (cx,cy),(sx,sy) in (((512,322),(16,26)),((352,598),(22,22)),((672,598),(18,24))):
        o.append(f'<ellipse cx="{cx+sx}" cy="{cy+sy}" rx="80" ry="72" fill="#000" opacity=".55" filter="url(#{p}b)"/>')
        o.append(f'<circle cx="{cx}" cy="{cy}" r="80" fill="url(#{p}Cu)"/>')
        o.append(f'<ellipse cx="{cx-27}" cy="{cy-31}" rx="22" ry="13" fill="#FFF" opacity=".85" transform="rotate(-32 {cx-27} {cy-31})"/>')
    for (cx,cy) in (T,UR,LR,B,LL,UL,C):
        o.append(f'<circle cx="{cx}" cy="{cy}" r="34" fill="url(#{p}St)" stroke="#0A0C0F" stroke-opacity=".5" stroke-width="5"/>')
        o.append(f'<circle cx="{cx-11}" cy="{cy-12}" r="8" fill="#FFF" opacity=".9"/>')
    return '\n'.join(o)
def inline(p='mk'):
    return (f'<svg viewBox="80 60 864 900" focusable="false">'+defs(p)+body(p)+'</svg>').replace('\n','')
def icon():
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <!-- Materials Atlas icon: a machined steel unit cell with copper face-centre atoms (FCC). Made by /vendor/metal note: see MUSE-NOTE v152. -->
  <defs><radialGradient id="bg" cx=".3" cy=".12" r="1.1"><stop offset="0" stop-color="#39424D"/><stop offset=".6" stop-color="#12151A"/><stop offset="1" stop-color="#07090B"/></radialGradient></defs>
  <rect x="0" y="0" width="1024" height="1024" rx="228" fill="url(#bg)"/>
  <g transform="translate(512 520) scale(.84) translate(-512 -512)">
{defs('i')}
{body('i')}
  </g>
</svg>
'''
if __name__=='__main__':
    open('inline.svg','w').write(inline()); open('icon.svg','w').write(icon())
    open('prev.html','w').write('<body style="margin:0;background:#14100e;font:16px sans-serif;color:#ccc"><div style="display:flex;gap:30px;align-items:center;padding:30px"><div style="width:520px">'+icon().replace('width="1024" height="1024"','width="520" height="520"')+'</div><div>'+''.join(f'<div style="margin:14px 0;display:flex;align-items:center;gap:14px;padding:18px;background:linear-gradient(90deg,#3d4a55,#2c5571,#8a4424)"><span style="display:block;width:{n}px;height:{n}px;padding:{int(n*.08)}px;border-radius:{int(n*.24)}px;background:radial-gradient(120% 120% at 30% 12%,#241D19 0,#0C0A09 62%);box-shadow:inset 0 2px 5px rgba(0,0,0,.95),0 1px 0 rgba(255,250,245,.34)">'+inline('m%d'%n).replace('<svg ','<svg style="display:block;width:100%;height:100%" ')+f'</span>{n}px</div>' for n in (96,68,54,40))+'</div></div>')
