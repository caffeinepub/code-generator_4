import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Project {
    id: bigint;
    css: string;
    html: string;
    name: string;
    createdAt: Time;
    createdBy: Principal;
    javascript: string;
}
export type Time = bigint;
export interface backendInterface {
    deleteProject(id: bigint): Promise<void>;
    getProject(id: bigint): Promise<Project>;
    listMyProjects(): Promise<Array<Project>>;
    saveProject(name: string, html: string, css: string, javascript: string): Promise<bigint>;
}
