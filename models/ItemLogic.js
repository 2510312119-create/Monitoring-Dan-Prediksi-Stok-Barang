class BaseInventory {
    constructor(name, demand, orderCost, holdingCost) {
        this.name = name;
        this.demand = demand;
        this.orderCost = orderCost;
        this.holdingCost = holdingCost;
    }
}

class EOQCalculator extends BaseInventory {
    constructor(name, demand, orderCost, holdingCost) {
        super(name, demand, orderCost, holdingCost);
    }
    calculate() {
        if (this.holdingCost <= 0) return 0;
        const result = Math.sqrt((2 * this.demand * this.orderCost) / this.holdingCost);
        return Math.round(result);
    }
}
module.exports = EOQCalculator;