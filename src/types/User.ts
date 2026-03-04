import type { Story } from './Story.ts'

export type User = {
    uuid: string;
    handle: string;
    avatar: string,
    story?: Story[]
}