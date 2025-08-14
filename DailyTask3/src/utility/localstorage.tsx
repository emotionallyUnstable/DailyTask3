export function setItem (ket: string, value: unknown) {
    try {
        window.localStorage.setItem(ket, JSON.stringify(value));
    } catch(error) {
        console.log(error);
    }
}

export function getItem(key:string) {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : undefined;
    } catch(error) {
        console.log(error);
    }
}