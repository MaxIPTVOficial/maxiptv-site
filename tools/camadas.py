# Separa os desenhos de arte/ em camadas, para o navegador mover só o que mexe (luz, barco, foguete, trem). Rodar na raiz do site.
import re
def le(n): return open(f'arte/{n}.svg').read()
def sv(n,defs,c): open(f'arte/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs>{defs}</defs>{c}</svg>'); print(n,len(c))
def partes(s): i=s.index('</defs>'); return s[s.index('<defs>')+6:i], s[i+7:-6]
def corta(c,a,b=None): i=c.index(a); j=c.index(b,i) if b else len(c); return c[:i]+c[j:], c[i:j]
d,c=partes(le('ilha'))
c,barco=corta(c,'<g transform="translate(520 742)">')
c,farol=corta(c,'<path d="M800 900C840')
c,luz=corta(c,'<path d="M1108 238L','<rect y="630"')
sv('ilha-fundo',d,c); sv('ilha-farol',d,farol)
# as pontas da luz acabam dentro do desenho, senão aparece um corte reto quando ela gira
luz=luz.replace('L-60 40V330z','L0 52V324z').replace('L1700 90V380z','L1600 114V354z'); assert 'L0 52' in luz and 'L1600 114' in luz
e,di=luz.split('/>')[:2]; sv('ilha-luz-e',d,e+'/>'); sv('ilha-luz-d',d,di+'/>')
sv('ilha-barco',d,barco)
d,c=partes(le('saturno')); c,f=corta(c,'<g transform="translate(250 450) rotate(14)">'); sv('saturno-fundo',d,c); sv('saturno-foguete',d,f)
d,c=partes(le('trem')); c,f=corta(c,'<g transform="translate(-60 0)">','<rect y="642" width="1600" height="258"'); sv('trem-fundo',d,c)
# o trem sai do quadro pelos dois lados: folha mais larga (x de -100 a 1700)
open('arte/trem-comboio.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="900" viewBox="-100 0 1800 900"><defs>{d}</defs>{f}</svg>')
