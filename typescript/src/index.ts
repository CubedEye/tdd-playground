export default function addNumbers(...args: number[]) {
    return Array.from(args).reduce((total, number) => total + number, 0);
}
