import Dexie, { type Table } from 'dexie';
export type Risk='Conservador'|'Moderado'|'Arrojado';
export type Goal={id:string;nome:string;valorAlvo:number;prazo:string;valorAtual:number};
export type Profile={id:'main';nome:string;idade:number;rendaMensal:number;gastosFixos:number;reservaEmergencia:number;perfilRisco:Risk;categorias:string[];metas:Goal[]};
export type Transaction={id:string;tipo:'gasto'|'entrada';valor:number;categoria:string;descricao:string;data:string;impulso:boolean;criadoEm:string};
export const defaultCategories=['Alimentação','Transporte','Moradia','Lazer','Saúde','Educação','Compras','Assinaturas','Outros'];
export const uid=()=>crypto.randomUUID();
class HajimeDB extends Dexie { profile!:Table<Profile,string>; transactions!:Table<Transaction,string>; helperMessages!:Table<{id:string;role:'user'|'assistant';content:string;criadoEm:string},string>; constructor(){super('hajime');this.version(1).stores({profile:'id',transactions:'id,data,tipo,categoria',helperMessages:'id,criadoEm'});} }
export const db=new HajimeDB();
