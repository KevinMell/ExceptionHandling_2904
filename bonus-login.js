const readline = require('readline');

class LoginError_2904 extends Error {
    constructor(message) {
        super(message);
        this.name = "LoginError_2904";
    }
}

class ValidationError_2904 extends LoginError_2904 {
    constructor(message) {
        super(message);
        this.name = "ValidationError_2904";
    }
}

class AuthError_2904 extends LoginError_2904 {
    constructor(message) {
        super(message);
        this.name = "AuthError_2904";
    }
}

class SystemError_2904 extends LoginError_2904 {
    constructor(message) {
        super(message || "Terjadi kesalahan sistem yang tidak terduga");
        this.name = "SystemError_2904";
    }
}

class AuthService_2904 {
    static validateInput_2904(username, password) {
        if (!username || !password) {
            throw new ValidationError_2904("Username dan password tidak boleh kosong");
        }
        if (typeof username !== 'string' || typeof password !== 'string') {
             throw new ValidationError_2904("Input harus berupa string");
        }
        if (username.length < 4) {
            throw new ValidationError_2904("Username terlalu pendek (min 4 karakter)");
        }
        if (password.length < 6) {
            throw new ValidationError_2904("Password terlalu pendek (min 6 karakter)");
        }
    }

    static async login_2904(username, password) {
        try {
            this.validateInput_2904(username, password);

            return await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (username === "admin" && password === "admin123") {
                        resolve("Login berhasil -> selamat datang admin");
                    } else if (username === "admin") {
                        reject(new AuthError_2904("Password salah"));
                    } else {
                        reject(new AuthError_2904("Username tidak terdaftar"));
                    }
                }, 500);
            });

        } catch (error) {
            if (error instanceof ValidationError_2904 || error instanceof AuthError_2904) {
                throw error;
            } else {
                throw new SystemError_2904(error.message);
            }
        } finally {
            
            console.log("[System] Proses login selesai (finally block executed)");
        }
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function promptLogin() {
    console.log("\n--- SISTEM LOGIN 2904 ---");
    rl.question("Username: ", (username) => {
        rl.question("Password: ", async (password) => {
            
            try {
                const message = await AuthService_2904.login_2904(username, password);
                console.log("\n SUKSES: " + message);
                rl.close(); 
            } catch (error) {
                console.log("\n ERROR TERJADI:");
                
                if (error instanceof ValidationError_2904) {
                    console.error(`[Validasi]: ${error.message}`);
                } else if (error instanceof AuthError_2904) {
                    console.error(`[Otentikasi]: ${error.message}`);
                } else if (error instanceof SystemError_2904) {
                    console.error(`[Sistem]: ${error.message}`);
                } else {
                    console.error(`[Unknown]: ${error.message}`);
                }

                console.log("\nSilakan coba lagi...");
                promptLogin();
            }
        });
    });
}
promptLogin();