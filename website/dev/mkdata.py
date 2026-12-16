"""Rebuild public/assets/data.js (window.D) from data/processed/supplement_sales_clean.csv."""
from pathlib import Path
SITE = Path(__file__).resolve().parent.parent
REPO = SITE.parent
import pandas as pd, numpy as np, json
df=pd.read_csv(str(REPO/'data'/'processed'/'supplement_sales_clean.csv'),parse_dates=['Date'])
g=df['Gross Revenue'].sum(); n=df['Net Revenue'].sum(); u=int(df['Units Sold'].sum())
wk=df.groupby('Date')['Gross Revenue'].sum().reset_index()
wk['Y']=wk.Date.dt.year; wk['M']=wk.Date.dt.month-1
wk['W']=((wk.Date.dt.dayofyear-1)//7).clip(upper=52)
season=(wk.groupby('M')['Gross Revenue'].mean()/wk['Gross Revenue'].mean()-1)*100
ya=wk.groupby('Y')['Gross Revenue'].agg(['mean','count'])
yr=[]; prev=None
for y,r in ya.iterrows():
    rr=None if prev is None else (r['mean']/prev-1)*100
    yr.append(dict(y=int(y),avg=round(r['mean']/1000,1),wks=int(r['count']),rr=None if rr is None else round(rr,1))); prev=r['mean']
caps={c:round((df['Gross Revenue']*(df['Discount Rate']-c/100).clip(lower=0)).sum()/1e6,3) for c in range(26)}
wkc=df.groupby([df.Date.dt.year,'Product'])['Gross Revenue'].sum().unstack(0)
cnt=wk.groupby('Y').size()
prod=df.groupby(['Product','Category'])['Gross Revenue'].sum().sort_values(ascending=False).reset_index()
P=[]
for _,r in prod.iterrows():
    a=wkc.loc[r['Product'],2020]/cnt[2020]; b=wkc.loc[r['Product'],2024]/cnt[2024]
    P.append([r['Product'],r['Category'],round(r['Gross Revenue']/1e6,2),round(((b/a)**.25-1)*100,1)])
cp={f'{a}|{b}':round(v/1e6,2) for (a,b),v in df.groupby(['Country','Platform'])['Gross Revenue'].sum().items()}
D=dict(
 weekly=[round(x/1000,1) for x in wk['Gross Revenue']],
 wk=dict(y=[int(y-2020) for y in wk.Y],m=[int(m) for m in wk.M],w=[int(w) for w in wk.W]),
 season=[round(x,1) for x in season], yearly=yr,
 kpi=dict(gross=round(g/1e6,2),net=round(n/1e6,2),units=u,disc=round(df['Discount Amount'].sum()/g*100,1),ret=round(df['Units Returned'].sum()/u*100,2),avgw=round(g/274/1000,1),given=round(df['Discount Amount'].sum()/1e6,2)),
 dband={k:[round(v,1),round(df[df['Discount Band']==k]['Discount Amount'].sum()/1e6,2)] for k,v in df.groupby('Discount Band')['Units Sold'].mean().items()},
 pband={k:round(v,1) for k,v in df.groupby('Price Band')['Units Sold'].mean().items()},
 caps=caps, products=P, cp=cp,
 plat={k:[round(v/g*100,1),round(v/1e6,2)] for k,v in df.groupby('Platform')['Gross Revenue'].sum().items()},
 ctry={k:[round(v/g*100,1),round(v/1e6,2)] for k,v in df.groupby('Country')['Gross Revenue'].sum().items()})
open(SITE/'public'/'assets'/'data.js','w').write('window.D='+json.dumps(D,separators=(',',':'))+';')
