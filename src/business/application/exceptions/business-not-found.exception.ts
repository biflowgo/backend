export class BusinessNotFoundException extends Error {
    code: number;

    constructor(message: string) {
        super(message);
        this.code = 404;
        this.name = 'BusinessNotFoundException';
    }
}