declare module 'str-utils' {
    type StrFunc = (value:string)=>string
    export const strReverse:StrFunc;
    export const strRandomize:StrFunc;
    export const strToUpper:StrFunc;
    export const strToLower:StrFunc;
    export const strInvertCase:StrFunc;

    // export const ...
    // export function ...
}
