class InvalidSeatFormatError_2904 extends Error {
    constructor(seat) {
        super(`Format kursi ${seat} tidak valid. Gunakan huruf+nomer (contoh: A12)`);
        this.name = "InvalidSeatFormatError_2904";
        this.seat = seat;
    }
}

class RowNotExistError_2904 extends Error {
    constructor(row) {
        super(`Baris ${row} tidak ada di layout bioskop`);
        this.name = "RowNotExistError_2904";
        this.row = row;
    }
}

class SeatManager_2904 {
    static parseSeat_2904(seat) {
        const regex = /^[A-J]\d+$/; 
        if (!regex.test(seat)) {
            throw new InvalidSeatFormatError_2904(seat);
        }
        return {
            row: seat.charAt(0),
            number: seat.substring(1)
        };
    }

    static async loadLayout_2904(row) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (row > 'J') { 
                    reject(new RowNotExistError_2904(row));
                } else {
                    resolve(true);
                }
            }, 100);
        });
    }

    static async reserveSeat_2904(seat) {
        try {
            const parsed = this.parseSeat_2904(seat);

            await this.loadLayout_2904(parsed.row);
            console.log(`Kursi ${seat} berhasil di-reserve`);

        } catch (error) {
            console.log(`Gagal reserve: ${error.message}`);
            throw error;
        } finally {
            console.log("Release seat lock");
        }
    }
}

async function testManager_2904() {
    const testCases = [
        "A12",  
        "K5",   
        "Z99",  
        "B10",  
        "A1"   
    ];

    for (const seat of testCases) {
        try {
            await SeatManager_2904.reserveSeat_2904(seat);
        } catch (error) {
            if (error instanceof InvalidSeatFormatError_2904) {
                console.log(`Format salah: ${error.seat}`);
            } else if (error instanceof RowNotExistError_2904) {
                console.log(`Baris tidak ada: ${error.row}`);
            }
        }
    }
}

testManager_2904();