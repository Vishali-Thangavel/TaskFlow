import {useEffect,useState} from 'react';import {message} from '../services/api';
export function useLoad(loader,deps){const [state,set]=useState({loading:true});useEffect(()=>{let active=true;set({loading:true});loader().then(data=>{if(active)set({data,loading:false});}).catch(e=>{if(active)set({error:message(e),loading:false});});return()=>{active=false;};},deps);return state;}
