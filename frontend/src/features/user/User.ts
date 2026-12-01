export class User{
    private _login: string;
    private _userName: string;
    private _email: string;

    constructor(login: string, _userName: string, email: string) {
        this._login = login;
        this._userName = _userName;
        this._email = email;
    }

    get login(): string {
        return this._login;
    }

    get userName(): string {
        return this._userName;
    }

    get email(): string {
        return this._email;
    }


    set userName(value: string) {
        this._userName = value;
    }

    set email(value: string) {
        this._email = value;
    }
}