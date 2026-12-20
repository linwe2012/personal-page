import React from 'react';
import Tooltip from '@material-ui/core/Tooltip'
import Link from '@material-ui/core/Link';

export type SimpleIconProps = Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
  title?: string
  color?: string
  size?: string | number
}

type IconComponentType = React.ComponentType<SimpleIconProps & React.RefAttributes<SVGSVGElement>>

// Preserved from @icons-pack/react-simple-icons v3 (removed in v4+ upstream)
export const Mathworks: IconComponentType = React.forwardRef<SVGSVGElement, SimpleIconProps>(
  ({ color = 'currentColor', size = 24, title = 'Mathworks', ...others }, ref) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill={color} viewBox="0 0 24 24" ref={ref} {...others}>
      <title>{title}</title>
      <path d="M4.323 16.248C3.13 15.354 1.64 14.31 0 13.118l5.814-2.236 2.385 1.789c-1.789 2.087-2.981 2.832-3.876 3.578zm15.95-6.26c-.447-1.193-.745-2.385-1.193-3.578-.447-1.342-.894-2.534-1.64-3.578-.298-.447-.894-1.491-1.64-1.491-.149 0-.298.149-.447.149-.447.149-1.043 1.043-1.193 1.64-.447.745-1.342 1.938-1.938 2.683-.149.298-.447.596-.596.745-.447.298-.894.745-1.491 1.043-.149 0-.298.149-.447.149-.447 0-.745.298-1.043.447-.447.447-.894 1.043-1.342 1.491 0 .149-.149.298-.298.447l2.236 1.64c1.64-1.938 3.578-3.876 4.919-7.602 0 0-.447 4.025-4.025 8.348-2.236 2.534-4.025 3.876-4.323 4.174 0 0 .596-.149 1.193.149 1.193.447 1.789 2.087 2.236 3.279.298.894.745 1.64 1.043 2.534 1.193-.298 1.938-.745 2.683-1.491s1.491-1.64 2.236-2.385c1.342-1.64 2.981-3.727 5.068-2.683.298.149.745.447.894.596.447.298.745.596 1.193 1.043.745.596 1.043 1.043 1.64 1.342-1.491-2.981-2.534-5.963-3.727-9.093z" />
    </svg>
  )
)
interface IntroEntryProps {
    title: string
    text?: string
    centerTitle?: boolean
    bottom?: boolean
  }
 export const IntroEntry : React.FC<IntroEntryProps> = (props) =>{
    const style : React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      justifyItems: 'center',
      justifyContent: 'center'
  
    }
    const titleStyle : React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      color: '#00000044',
      letterSpacing: '0.2em',
      textAlign: props.centerTitle ? 'center' : undefined,
      fontSize: '70%',
      marginBottom: props.bottom ? '10px' : undefined,
    }
  
    return (
        <div style={style}>
            <p style={titleStyle}>{props.title}</p>
            <p>{props.text ? props.text : props.children}</p>
        </div>
    )
  }
  
  class Vector2 {
    x: number = 0
    y: number = 0
  
    constructor(_x:number, _y:number) {
      this.x = _x;
      this.y = _y;
    }
  
    add(rhs:Vector2) {
      this.x += rhs.x;
      this.y += rhs.y;
      return this;
    }
  
    multiplyScalar(rhs:number) {
      this.x *= rhs;
      this.y *= rhs;
      return this;
    }
  
    sub(rhs: Vector2) {
      this.x -= rhs.x;
      this.y -= rhs.y;
      return this
    }
  
    clone() {
      return new Vector2(this.x, this.y);
    }
  
    svgfmt() {
      return `${this.x},${this.y}`
    }
  }
  
  interface ConcanicalPolygonPathParams {
    startAngle?: number // in degress
    startX?: number
    startY?: number
  }
  
  export const createConcanicalPolygonPath = (n : number, size : number, radius : number, params?: ConcanicalPolygonPathParams) =>{
    //n = 4
    //size = 100
    //radius = 0
    const deg2rad = (n:number) =>{
      return n / 180 * Math.PI
    }
    const startAngle = deg2rad( params?.startAngle || 0 )
    const startX = params?.startX  || 0
    const startY = params?.startY  || 0
    const center = new Vector2(size/2 + startX, size/2 + startY)
    const r = size / 2
    
    const halfAngleDeg = 90 - 180 / n;
    //const arcAngleDeg = 180 - 2 * halfAngleDeg;
    const halfAngle = deg2rad(halfAngleDeg)
    //const arcAngle = deg2rad(arcAngleDeg)
  
    const cut = radius / Math.tan(halfAngle);
    const len = 2 * r * Math.cos(halfAngle)
    const cut_percentage = cut / len;
    //console.log(`cut: ${cut_percentage*100}%`)
    
  
    const vertices = new Array<Vector2>()
    let path = ""
    for(let i = 0; i < n; ++i) {
      const angle = startAngle-2 * Math.PI / n  * i
      const pos = new Vector2(r * Math.cos(angle), r * Math.sin(angle))
      const vertex = pos.add(center)
      vertices.push(vertex)
    }
  
    //const lastArcStop = null
    
    for(let i = 0; i < n; ++i) {
      const A = vertices[(i + 0) % n]
      const B = vertices[(i + 1) % n]
      //const C = vertices[(i + 2) % n]
  
      const AB = A.clone().add(B.clone().sub(A).multiplyScalar(cut_percentage))
      const BC = A.clone().add(B.clone().sub(A).multiplyScalar(1-cut_percentage))
      //const BC = B.clone().add(C.clone().sub(B).multiplyScalar(cut_percentage))
      if (i === 0) {
        const Q = vertices[(n-1)];
        const QA = Q.clone().add(A.clone().sub(Q).multiplyScalar(1-cut_percentage))
        path += `M ${QA.svgfmt()} `
      }
      
      //path += `L ${B.svgfmt()} `
      path += `A ${radius} ${radius} 0 0 0 ${AB.x} ${AB.y} `
      path += `L ${BC.svgfmt()} `
    }
    return path
  }

  interface IntroIconProps  extends SimpleIconProps {
    icon?: IconComponentType,
    tooltip?: string,
    link?: string,
    // autoSize?: boolean
    // onClick?: ((event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void)
  }
  
  export const IntroIcon : React.FC<IntroIconProps> = (props) =>{
    const { icon: IconComponent, tooltip, link, ...propIcon } = props
    let icon = IconComponent ? <IconComponent {...propIcon} ></IconComponent> : <div> {tooltip} </div>
    if(link) {
      icon = (<Link href={link}>
        {icon}
      </Link>)
    }
  
    if(tooltip) {
      icon =  (
      <Tooltip title={tooltip} aria-label={tooltip}>
        {icon}
      </Tooltip>)
    }
    return (icon)
  }