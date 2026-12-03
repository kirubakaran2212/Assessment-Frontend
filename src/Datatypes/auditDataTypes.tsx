import type { JSX } from "react"


export interface CategoryCardProps {
  icon: JSX.Element
  title: string
  modules: string
  adoption: string
  users: string
  borderColor: string      
  bgColor: string         
}


export interface SummaryCardProps {
  label: string;
  value: string;
  sub: string;
  border: string;
  bg: string;
  valueColor: string; 
}


export interface MetricProps {
  label: string
  value: string
  change: string
  onlineCount?: string
  icon: string       
  color: string
  barColor: string
}