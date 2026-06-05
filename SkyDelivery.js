/**
 * HỆ THỐNG ĐIỀU PHỐI DRONE - SKYDELIVERY (LEGACY CODE)
 * Vấn đề: Đối tượng rời rạc, không có cấu trúc quản lý tập trung.
 */

// Định nghĩa đối tượng rời rạc
// let drone1 = { id: "D01", battery: 100, status: "available" };
// let drone2 = { id: "D02", battery: 15, status: "charging" };
// let drone3 = { id: "D03", battery: 80, status: "delivering" };

class Drone {
    constructor(id, battery, status) {
        this.id = id;
        this.battery = battery;
        this.status = status;
    }
}
class DroneFleet {
    constructor() {
        this.fleet = [];
    }
    addDrone(drone) {
        this.fleet.push(drone);
        console.log(`Đã thêm Drone ${drone.id} vào hệ thống`);
    }
    dispatchOrder() {
        const availableDrone = this.fleet.find(
            drone => drone.status === "available" && drone.battery > 20
        );

        if (availableDrone) {
            availableDrone.status = "delivering";
            console.log(`Đã điều phối cho Drone ${availableDrone.id}`);
        } else {
            console.log("Không có Drone nào sẵn sàng!");
        }
    }
    showFleet() {
        console.log(this.fleet);
    }
}
let skyDelivery = new DroneFleet();
let drone1 = new Drone("D01", 100, "available");
let drone2 = new Drone("D02", 15, "charging");
let drone3 = new Drone("D03", 80, "delivering");
skyDelivery.addDrone(drone1);
skyDelivery.addDrone(drone2);
skyDelivery.addDrone(drone3);
skyDelivery.dispatchOrder();
skyDelivery.showFleet()