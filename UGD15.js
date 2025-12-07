class SeatNotAvailableError_2904 extends Error {
    constructor(seat, reason) {
        super(reason || `${seat}`);
        this.name = "SeatNotAvailableError_2904";
        this.seat = seat;
    }
}

class PaymentFailedError_2904 extends Error {
    constructor(reason) {
        super(reason);
        this.name = "PaymentFailedError_2904";
    }
}

class BookingService_2904 {
    static validateAge_2904(age, movieRating) {
        if (age < 17 && movieRating === "R") {
            throw new SeatNotAvailableError_2904(null, `Umur ${age} tahun tidak boleh nonton film R`);
        }
    }

    static checkSeatAvailability_2904(seatNumber) {
        return new Promise((resolve, reject) => {
            const bookedSeats = ["A1", "A2", "A3", "A4", "A5"];
            setTimeout(() => {
                if (bookedSeats.includes(seatNumber)) {
                    reject(new SeatNotAvailableError_2904(seatNumber));
                } else {
                    resolve(true);
                }
            }, 500);
        });
    }

    static async processPayment_2904(amount) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (amount < 50000) {
                    reject(new PaymentFailedError_2904(`Saldo tidak mencukupi (min. Rp50.000)`));
                } else {
                    resolve(true);
                }
            }, 500);
        });
    }

    static async bookTicket_2904(name, age, seat, movieRating, amount) {
        try {
            this.validateAge_2904(age, movieRating);

            await this.checkSeatAvailability_2904(seat);

            await this.processPayment_2904(amount);

            return {
                name: name,
                seat: seat,
                movieRating: movieRating,
                status: 'Tiket berhasil dipesan'
            };

        } catch (error) {
            throw error; 
        } finally {
            console.log("Cleanup booking session");
        }
    }
}

async function testBooking_2904() {
    const tests = [
        { name: "Budi", age: 15, seat: "A3", rating: "R" },
        { name: "Andi", age: 20, seat: "A1", rating: "SU" },
        { name: "Cici", age: 25, seat: "B7", rating: "SU", amount: 30000 },
        { name: "Dedi", age: 22, seat: "C5", rating: "SU", amount: 75000 }
    ];

    for (const test of tests) {
        try {
            const result = await BookingService_2904.bookTicket_2904(
                test.name, 
                test.age, 
                test.seat, 
                test.rating, 
                test.amount || 0 
            );
            console.log("Berhasil:", result);
            
        } catch (error) {
            if (error instanceof SeatNotAvailableError_2904) {
                console.log(`Kursi/Umur tidak tersedia: ${error.message}`);
            } else if (error instanceof PaymentFailedError_2904) {
                console.log(`Pembayaran gagal: ${error.message}`);
            } else {
                console.log(`Error tidak dikenal: ${error.message}`);
            }
        }
    }
}
testBooking_2904();