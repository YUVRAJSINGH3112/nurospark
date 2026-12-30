// Continuous filaments and out-of-focus lights behind the 3D focal plane.
export function Field(){
  return <svg className="mind-field" aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="none">
    <defs>
      <linearGradient id="fine"><stop stopColor="#b19aed" stopOpacity=".05"/><stop offset=".32" stopColor="#a381ec" stopOpacity=".4"/><stop offset=".54" stopColor="#fff" stopOpacity=".98"/><stop offset=".76" stopColor="#f2efff"/><stop offset="1" stopColor="#9971ee" stopOpacity=".54"/></linearGradient>
      <linearGradient id="edge"><stop stopColor="white" stopOpacity=".05"/><stop offset=".5" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity=".24"/></linearGradient>
      <radialGradient id="light"><stop stopColor="white"/><stop offset=".22" stopColor="white" stopOpacity=".85"/><stop offset="1" stopColor="#f3f0ff" stopOpacity="0"/></radialGradient>
    </defs>
    <g fill="none" strokeWidth=".78">
      {Array.from({length:39},(_,i)=><path key={i} stroke={i%4?"url(#fine)":"url(#edge)"} opacity={.34+.23*Math.sin(i*.33)}
        d={`M-30 ${661+i*4.7} C 271 ${940-i*5.6} 510 ${877-i*2} 843 ${655+i*1.8} S 1218 ${389+i*10} 1490 ${570-i*7}`}/>)}
      {Array.from({length:21},(_,i)=><path key={i} stroke="url(#edge)" opacity=".47"
        d={`M310 ${970+i*4} C 680 ${720-i*8} 824 ${668+i*5} 1085 ${700+i*1.5} S 1297 ${700-i*10} 1500 ${527-i*6}`}/>)}
      {Array.from({length:16},(_,i)=><path key={i} stroke="url(#edge)" opacity=".37" d={`M 740 ${590+i*5} Q 1203 ${215+i*9} 1510 ${134-i*4}`}/>)}
    </g>
    {Array.from({length:127},(_,i)=>{
      const x=710+Math.sin(i*711)*476+342, y=492+Math.cos(i*119)*336;
      return <circle key={i} r={i%9===0?17:1+(i%6)*.64} opacity={i%5===0?.82:.48} cx={Math.round(x)} cy={Math.round(y)} fill={i%9===0?"url(#light)":i%4===1?"#a986ed":"white"}/>
    })}
  </svg>
}